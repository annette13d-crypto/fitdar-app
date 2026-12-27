// Direct sign-in for Garmin, Strava and WHOOP.
//
// The app opens /start/<provider>, the person approves on the provider's own
// page, /callback/<provider> hands the one-time code back to the app, and the
// app swaps it for tokens through /token. Only the swap needs the client
// secret, which is why it happens here and not in the app. Strava and WHOOP
// tokens live in the phone's keychain and nothing is stored here.
//
// Garmin is different: it answers no questions, it sends each new workout to
// /push/garmin/<GARMIN_PUSH_KEY>. So its link belongs to the Fitdar account and is
// kept in garmin_links, and the app reads the data through /garmin/data.
//
// Secrets (Supabase > Edge Functions > Secrets):
//   STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, WHOOP_CLIENT_ID, WHOOP_CLIENT_SECRET,
//   GARMIN_CLIENT_ID, GARMIN_CLIENT_SECRET, GARMIN_PUSH_KEY (any long random text)

import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

type Provider = {
  authorize: string;
  token: string;
  scope: string;
  refreshExtra?: Record<string, string>;
};

const PROVIDERS: Record<string, Provider> = {
  garmin: {
    authorize: 'https://connect.garmin.com/oauth2Confirm',
    token: 'https://connectapi.garmin.com/di-oauth2-service/oauth/token',
    scope: '',
  },
  strava: {
    authorize: 'https://www.strava.com/oauth/mobile/authorize',
    token: 'https://www.strava.com/oauth/token',
    scope: 'read,activity:read',
  },
  whoop: {
    authorize: 'https://api.prod.whoop.com/oauth/oauth2/auth',
    token: 'https://api.prod.whoop.com/oauth/oauth2/token',
    scope: 'offline read:workout read:recovery read:sleep',
    refreshExtra: { scope: 'offline' },
  },
};

const APP_RETURN = 'fitdar://wearables/';
const STATE = /^[A-Za-z0-9]{8,64}$/;
const CHALLENGE = /^[A-Za-z0-9_-]{43}$/;

const credentials = (id: string) => ({
  clientId: Deno.env.get(`${id.toUpperCase()}_CLIENT_ID`)?.trim() ?? '',
  clientSecret: Deno.env.get(`${id.toUpperCase()}_CLIENT_SECRET`)?.trim() ?? '',
});
const configured = (id: string) => {
  const c = credentials(id);
  return Boolean(c.clientId && c.clientSecret && (id !== 'garmin' || pushKey()));
};
const pushKey = () => Deno.env.get('GARMIN_PUSH_KEY')?.trim() ?? '';
const callbackUrl = (id: string) =>
  `${Deno.env.get('SUPABASE_URL')}/functions/v1/wearables/callback/${id}`;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
const redirect = (to: string) =>
  new Response(null, { status: 302, headers: { Location: to, 'Cache-Control': 'no-store' } });

/* ---------- Garmin ---------- */

const GARMIN_API = 'https://apis.garmin.com/wellness-api/rest/user';

function database() {
  const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as Record<string, string>;
  const key = keys.default ?? Object.values(keys)[0] ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  return createClient(Deno.env.get('SUPABASE_URL')!, key, { auth: { persistSession: false } });
}
type Database = ReturnType<typeof database>;

function must<T>({ data, error }: { data: T; error: { message: string } | null }): T {
  if (error) throw new Error(error.message);
  return data;
}

/** Sixty in ten minutes from one address, counted in the database. If the count itself fails, people can still connect. */
async function tooMany(req: Request): Promise<boolean> {
  // Cloudflare writes this header itself, so it cannot be made up.
  const from = req.headers.get('cf-connecting-ip');
  if (!from) return false;
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`fitdar${from}`)));
  const key = `wearables:${Array.from(hash.slice(0, 16), (b) => b.toString(16).padStart(2, '0')).join('')}`;
  const { data, error } = await database().rpc('within_limit', { p_key: key, p_max: 60, p_window: '10 minutes' });
  if (error) console.error('Could not count the requests', error.message);
  return data === false;
}

type GarminTokens = { access_token: string; refresh_token: string; expires_at: string };

/** null when Garmin no longer accepts the code or refresh token. */
async function garminTokens(form: Record<string, string>): Promise<GarminTokens | null> {
  const { clientId, clientSecret } = credentials('garmin');
  const res = await fetch(PROVIDERS.garmin.token, {
    method: 'POST',
    body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, ...form }),
  });
  if (res.status >= 400 && res.status < 500) {
    await res.body?.cancel();
    return null;
  }
  if (!res.ok) throw new Error(`Garmin token request returned ${res.status}`);
  const data = await res.json();
  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    // Garmin asks to treat tokens as expired ten minutes early.
    expires_at: new Date(Date.now() + (data.expires_in - 600) * 1000).toISOString(),
  };
}

const garminUser = (path: string, token: string, method = 'GET') =>
  fetch(`${GARMIN_API}/${path}`, { method, headers: { Authorization: `Bearer ${token}` } });

async function garmin(req: Request, action: string): Promise<Response> {
  if (!configured('garmin')) return json({ error: 'not_configured' }, 503);
  const db = database();
  const jwt = req.headers.get('Authorization')?.replace(/^Bearer /, '') ?? '';
  const { data } = await db.auth.getUser(jwt);
  if (!data.user) return json({ error: 'signed_out' }, 401);
  const user = data.user.id;
  if (req.method === 'POST' && action === 'connect') return garminConnect(req, db, user);
  if (req.method === 'POST' && action === 'disconnect') return garminDisconnect(db, user);
  if (req.method === 'GET' && action === 'data') return garminData(db, user);
  return json({ error: 'not_found' }, 404);
}

async function garminConnect(req: Request, db: Database, user: string): Promise<Response> {
  const body = await req.json().catch(() => null);
  if (typeof body?.code !== 'string' || typeof body?.verifier !== 'string') return json({ error: 'bad_request' }, 400);
  const tokens = await garminTokens({
    grant_type: 'authorization_code',
    code: body.code,
    code_verifier: body.verifier,
    redirect_uri: callbackUrl('garmin'),
  });
  if (!tokens) return json({ error: 'provider_rejected' }, 401);

  const [who, allowed] = await Promise.all([
    garminUser('id', tokens.access_token),
    garminUser('permissions', tokens.access_token),
  ]);
  if (!who.ok || !allowed.ok) throw new Error(`Garmin user returned ${who.status}, permissions ${allowed.status}`);
  const { userId } = await who.json();
  // Depending on the version, Garmin sends the list itself or wraps it.
  const answer = await allowed.json();
  const permissions: string[] = Array.isArray(answer) ? answer : (answer.permissions ?? []);
  if (!permissions.includes('ACTIVITY_EXPORT')) {
    const gone = await garminUser('registration', tokens.access_token, 'DELETE');
    if (!gone.ok) console.error(`Garmin registration delete returned ${gone.status}`);
    return json({ error: 'no_permission' }, 403);
  }

  // One Garmin account feeds one Fitdar account; the newest link wins.
  must(await db.from('garmin_links').delete().eq('garmin_id', userId).neq('user_id', user));
  must(await db.from('garmin_links').delete().eq('user_id', user).neq('garmin_id', userId));
  must(await db.from('garmin_links').upsert({ user_id: user, garmin_id: userId, ...tokens }));
  return json({ ok: true });
}

async function garminDisconnect(db: Database, user: string): Promise<Response> {
  const link = must(await db.from('garmin_links').select().eq('user_id', user).maybeSingle());
  if (!link) return json({ ok: true });
  // Garmin must be told, or it keeps showing Fitdar as connected and keeps sending.
  const token =
    Date.parse(link.expires_at) > Date.now()
      ? link.access_token
      : (await garminTokens({ grant_type: 'refresh_token', refresh_token: link.refresh_token }))?.access_token;
  if (token) {
    const res = await garminUser('registration', token, 'DELETE');
    if (!res.ok && res.status !== 401 && res.status !== 403) {
      throw new Error(`Garmin registration delete returned ${res.status}`);
    }
  }
  must(await db.from('garmin_links').delete().eq('user_id', user));
  return json({ ok: true });
}

async function garminData(db: Database, user: string): Promise<Response> {
  const link = must(await db.from('garmin_links').select('garmin_id').eq('user_id', user).maybeSingle());
  if (!link) return json({ linked: false, workouts: [], days: [] });
  const since = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
  const [workouts, days] = await Promise.all([
    db.from('garmin_workouts').select('type, start_at, minutes, km, heart_rate').eq('garmin_id', link.garmin_id)
      .gte('start_at', since(28)).order('start_at', { ascending: false }).limit(200),
    db.from('garmin_days').select('day, sleep_minutes, resting_heart_rate').eq('garmin_id', link.garmin_id)
      .gte('day', since(3).slice(0, 10)).order('day', { ascending: false }),
  ]);
  return json({ linked: true, workouts: must(workouts), days: must(days) });
}

type GarminItem = Record<string, unknown> & { userId: string };
const whole = (value: unknown) => (typeof value === 'number' && value > 0 ? Math.round(value) : null);

/** Garmin sends again when the answer is not 200, so a failure to save must not look like success. */
async function garminPush(req: Request, key: string): Promise<Response> {
  if (!pushKey() || key !== pushKey()) return json({ error: 'not_found' }, 404);
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return json({ error: 'bad_request' }, 400);
  const list = (name: string): GarminItem[] =>
    Array.isArray(body[name]) ? (body[name] as GarminItem[]).filter((x) => typeof x?.userId === 'string') : [];
  const db = database();

  const left = [
    ...list('deregistrations'),
    ...list('userPermissionsChange').filter(
      (x) => Array.isArray(x.permissions) && !x.permissions.includes('ACTIVITY_EXPORT'),
    ),
  ].map((x) => x.userId);
  if (left.length) must(await db.from('garmin_links').delete().in('garmin_id', left));

  const activities = list('activities');
  const sleeps = list('sleeps');
  const dailies = list('dailies');
  const ids = [...new Set([...activities, ...sleeps, ...dailies].map((x) => x.userId))];
  if (!ids.length) return json({ ok: true });
  const links = must(await db.from('garmin_links').select('garmin_id').in('garmin_id', ids)) ?? [];
  const known = new Set(links.map((l) => l.garmin_id));

  // Keyed by row: one push can hold the same item twice, which a single upsert refuses.
  const workouts = new Map<string, Record<string, unknown>>();
  for (const a of activities) {
    if (!known.has(a.userId) || typeof a.startTimeInSeconds !== 'number') continue;
    const id = String(a.activityId ?? a.summaryId);
    workouts.set(`${a.userId} ${id}`, {
      garmin_id: a.userId,
      id,
      type: String(a.activityType ?? 'other').toLowerCase(),
      start_at: new Date(a.startTimeInSeconds * 1000).toISOString(),
      minutes: Math.round(Number(a.durationInSeconds ?? 0) / 60),
      km: typeof a.distanceInMeters === 'number' && a.distanceInMeters > 0 ? a.distanceInMeters / 1000 : null,
      heart_rate: whole(a.averageHeartRateInBeatsPerMinute),
    });
  }
  const nights = new Map<string, Record<string, unknown>>();
  for (const s of sleeps) {
    if (!known.has(s.userId) || typeof s.calendarDate !== 'string') continue;
    const stages = ['deepSleepDurationInSeconds', 'lightSleepDurationInSeconds', 'remSleepInSeconds'];
    const asleep = stages.reduce((sum, stage) => sum + (Number(s[stage]) || 0), 0) || Number(s.durationInSeconds ?? 0);
    nights.set(`${s.userId} ${s.calendarDate}`, {
      garmin_id: s.userId, day: s.calendarDate, sleep_minutes: whole(asleep / 60),
    });
  }
  const days = new Map<string, Record<string, unknown>>();
  for (const d of dailies) {
    const heart = whole(d.restingHeartRateInBeatsPerMinute);
    if (!known.has(d.userId) || typeof d.calendarDate !== 'string' || !heart) continue;
    days.set(`${d.userId} ${d.calendarDate}`, { garmin_id: d.userId, day: d.calendarDate, resting_heart_rate: heart });
  }
  if (workouts.size) must(await db.from('garmin_workouts').upsert([...workouts.values()]));
  if (nights.size) must(await db.from('garmin_days').upsert([...nights.values()]));
  if (days.size) must(await db.from('garmin_days').upsert([...days.values()]));
  return json({ ok: true });
}

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  const [action = '', id = '', ...rest] = url.pathname.replace(/^.*?\/wearables\/?/, '').split('/');

  if (req.method === 'GET' && action === 'status') {
    return json(Object.fromEntries(Object.keys(PROVIDERS).map((p) => [p, configured(p)])));
  }

  if (req.method === 'GET' && action === 'start') {
    const provider = Object.hasOwn(PROVIDERS, id) ? PROVIDERS[id] : undefined;
    const state = url.searchParams.get('state') ?? '';
    if (!provider || !STATE.test(state)) return json({ error: 'bad_request' }, 400);
    if (!configured(id)) return json({ error: 'not_configured' }, 503);
    const query = new URLSearchParams({
      client_id: credentials(id).clientId,
      redirect_uri: callbackUrl(id),
      response_type: 'code',
      state,
    });
    if (provider.scope) query.set('scope', provider.scope);
    if (id === 'garmin') {
      const challenge = url.searchParams.get('challenge') ?? '';
      if (!CHALLENGE.test(challenge)) return json({ error: 'bad_request' }, 400);
      query.set('code_challenge', challenge);
      query.set('code_challenge_method', 'S256');
    }
    const to = new URL(provider.authorize);
    to.search = query.toString();
    return redirect(to.toString());
  }

  if (req.method === 'GET' && action === 'callback') {
    if (!Object.hasOwn(PROVIDERS, id)) return json({ error: 'bad_request' }, 400);
    const back = new URLSearchParams();
    for (const key of ['code', 'state', 'scope', 'error']) {
      const value = url.searchParams.get(key);
      if (value) back.set(key, value);
    }
    return redirect(`${APP_RETURN}${id}?${back}`);
  }

  if (req.method === 'POST' && action === 'push' && id === 'garmin') return garminPush(req, rest[0] ?? '');
  if (action === 'garmin') return garmin(req, id);

  if (req.method === 'POST' && (action === 'token' || action === 'revoke')) {
    const body = await req.json().catch(() => null);
    const name = typeof body?.provider === 'string' ? body.provider : '';
    const provider = Object.hasOwn(PROVIDERS, name) ? PROVIDERS[name] : undefined;
    if (!provider || name === 'garmin') return json({ error: 'bad_request' }, 400);
    if (!configured(name)) return json({ error: 'not_configured' }, 503);
    if (await tooMany(req)) return json({ error: 'too_many' }, 429);
    const { clientId, clientSecret } = credentials(name);

    if (action === 'revoke') {
      // WHOOP is revoked by the app itself with the member's own token.
      if (name !== 'strava' || typeof body.token !== 'string') return json({ error: 'bad_request' }, 400);
      const res = await fetch('https://www.strava.com/oauth/revoke', {
        method: 'POST',
        headers: { Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}` },
        body: new URLSearchParams({ token: body.token }),
      });
      return json({ ok: res.ok }, res.ok ? 200 : 502);
    }

    const form = new URLSearchParams({ client_id: clientId, client_secret: clientSecret });
    if (typeof body.code === 'string') {
      form.set('grant_type', 'authorization_code');
      form.set('code', body.code);
      form.set('redirect_uri', callbackUrl(name));
    } else if (typeof body.refresh_token === 'string') {
      form.set('grant_type', 'refresh_token');
      form.set('refresh_token', body.refresh_token);
      for (const [k, v] of Object.entries(provider.refreshExtra ?? {})) form.set(k, v);
    } else {
      return json({ error: 'bad_request' }, 400);
    }
    const res = await fetch(provider.token, { method: 'POST', body: form });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.access_token) {
      console.error(`${name} token request failed: ${res.status}`);
      // 4xx from the provider means the code or refresh token is no longer good.
      return json({ error: 'provider_rejected' }, res.status >= 400 && res.status < 500 ? 401 : 502);
    }
    return json({
      access_token: data.access_token,
      refresh_token: data.refresh_token ?? null,
      expires_at: data.expires_at ?? Math.floor(Date.now() / 1000) + (data.expires_in ?? 3600),
    });
  }

  return json({ error: 'not_found' }, 404);
});
