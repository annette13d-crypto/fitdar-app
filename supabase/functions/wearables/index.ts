// Direct sign-in for Strava and WHOOP.
//
// The app opens /start/<provider>, the person approves on the provider's own
// page, /callback/<provider> hands the one-time code back to the app, and the
// app swaps it for tokens through /token. Only the swap needs the client
// secret, which is why it happens here and not in the app. Nothing is stored:
// tokens live in the phone's keychain.
//
// Secrets (Supabase > Edge Functions > Secrets):
//   STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, WHOOP_CLIENT_ID, WHOOP_CLIENT_SECRET

type Provider = {
  authorize: string;
  token: string;
  scope: string;
  refreshExtra?: Record<string, string>;
};

const PROVIDERS: Record<string, Provider> = {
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

const credentials = (id: string) => ({
  clientId: Deno.env.get(`${id.toUpperCase()}_CLIENT_ID`)?.trim() ?? '',
  clientSecret: Deno.env.get(`${id.toUpperCase()}_CLIENT_SECRET`)?.trim() ?? '',
});
const configured = (id: string) => {
  const c = credentials(id);
  return Boolean(c.clientId && c.clientSecret);
};
const callbackUrl = (id: string) =>
  `${Deno.env.get('SUPABASE_URL')}/functions/v1/wearables/callback/${id}`;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
const redirect = (to: string) =>
  new Response(null, { status: 302, headers: { Location: to, 'Cache-Control': 'no-store' } });

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  const [action = '', id = ''] = url.pathname.replace(/^.*?\/wearables\/?/, '').split('/');

  if (req.method === 'GET' && action === 'status') {
    return json(Object.fromEntries(Object.keys(PROVIDERS).map((p) => [p, configured(p)])));
  }

  if (req.method === 'GET' && action === 'start') {
    const provider = Object.hasOwn(PROVIDERS, id) ? PROVIDERS[id] : undefined;
    const state = url.searchParams.get('state') ?? '';
    if (!provider || !STATE.test(state)) return json({ error: 'bad_request' }, 400);
    if (!configured(id)) return json({ error: 'not_configured' }, 503);
    const to = new URL(provider.authorize);
    to.search = new URLSearchParams({
      client_id: credentials(id).clientId,
      redirect_uri: callbackUrl(id),
      response_type: 'code',
      scope: provider.scope,
      state,
    }).toString();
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

  if (req.method === 'POST' && (action === 'token' || action === 'revoke')) {
    const body = await req.json().catch(() => null);
    const name = typeof body?.provider === 'string' ? body.provider : '';
    const provider = Object.hasOwn(PROVIDERS, name) ? PROVIDERS[name] : undefined;
    if (!provider) return json({ error: 'bad_request' }, 400);
    if (!configured(name)) return json({ error: 'not_configured' }, 503);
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
