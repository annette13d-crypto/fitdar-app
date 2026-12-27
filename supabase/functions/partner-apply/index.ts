// Partner sign-up from the website, and the word to our own phones when a partner sends something for approval.
//
//   { action: 'upload', draft, ext }        an address to send one photo or paper to, in the private bucket "applications"
//   { action: 'submit', draft, lang, data } saves the submission; again with the same draft completes it
//   { action: 'sent' }                      from the app, signed in: the partner's page was sent for approval
//
// Nothing can be read back. Uses the same Apple key as "notify": APNS_KEY and APNS_KEY_ID.

import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

const SITE = 'https://fitdar-il.vercel.app';
const TEAM_ID = 'XLYSZ463S7';
const TOPIC = 'com.fitdar.app';
const APNS = 'https://api.push.apple.com/3/device/';
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const LANGS = ['he', 'ar', 'ru', 'en'];
const KINDS = ['pt', 'group', 'gym', 'studio', 'center'];
const DECLARATIONS = ['true', 'allowed', 'licensed', 'insured', 'safety', 'minors', 'photos'];
const MAX_BODY = 120_000;

const headers = {
  'Access-Control-Allow-Origin': SITE,
  'Access-Control-Allow-Headers': 'content-type, apikey, authorization',
  'Access-Control-Allow-Methods': 'POST',
  'Cache-Control': 'no-store',
  Vary: 'Origin',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...headers, 'Content-Type': 'application/json' } });

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');

async function applePass(): Promise<string | null> {
  const pem = Deno.env.get('APNS_KEY')?.replace(/-----[^-]+-----|\\n|\s/g, '');
  const kid = Deno.env.get('APNS_KEY_ID')?.trim();
  if (!pem || !kid) return null;
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const part = (value: unknown) => base64url(new TextEncoder().encode(JSON.stringify(value)));
  const text = `${part({ alg: 'ES256', kid })}.${part({ iss: TEAM_ID, iat: Math.floor(Date.now() / 1000) })}`;
  const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(text));
  return `${text}.${base64url(new Uint8Array(signature))}`;
}

const NEWS: Record<string, [string, string]> = {
  he: ['בקשת הצטרפות חדשה', 'מחכה לבדיקה בלוח הניהול'],
  ar: ['طلب انضمام جديد', 'ينتظر الفحص في لوحة الإدارة'],
  ru: ['Новая заявка партнёра', 'Ждёт проверки в панели управления'],
  en: ['New partner submission', 'Waiting for review in the dashboard'],
};

// deno-lint-ignore no-explicit-any
async function tellStaff(db: any, name: string, id: string) {
  try {
    const staff = await db.from('profiles').select('id').not('staff_role', 'is', null).eq('active', true);
    const phones = await db.from('push_devices').select('token, lang').eq('platform', 'ios').in('user_id', (staff.data ?? []).map((p: { id: string }) => p.id));
    const pass = phones.data?.length ? await applePass() : null;
    if (!pass) return;
    await Promise.all(phones.data.map(async ({ token, lang }: { token: string; lang: string }) => {
      const [title, body] = NEWS[lang] ?? NEWS.he;
      const res = await fetch(APNS + token, {
        method: 'POST',
        headers: { authorization: `bearer ${pass}`, 'apns-topic': TOPIC, 'apns-push-type': 'alert', 'apns-collapse-id': id },
        body: JSON.stringify({ aps: { alert: { title: `${title}: ${name}`, body }, sound: 'default' } }),
      });
      if (!res.ok) console.error(`Apple refused a notification: ${res.status} ${await res.text()}`);
      else await res.body?.cancel();
    }));
  } catch (error) {
    // The submission is saved either way, and waits in the dashboard.
    console.error('Our phones were not told', error);
  }
}

const short = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** Every file named anywhere in the submission must be in its own folder. */
function filesAreOwn(value: unknown, draft: string, key = ''): boolean {
  if (Array.isArray(value)) return value.every((v) => filesAreOwn(v, draft, key));
  if (value && typeof value === 'object') return Object.entries(value).every(([k, v]) => filesAreOwn(v, draft, k));
  if (!['file', 'photo', 'photos', 'cert'].includes(key) || value === null || value === undefined || value === '') return true;
  return typeof value === 'string' && new RegExp(`^${draft}/[0-9a-f-]{36}\\.(jpg|pdf)$`).test(value);
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers });
  if (req.method !== 'POST') return json({ error: 'not_found' }, 404);
  const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as Record<string, string>;
  const secret = keys.default ?? Object.values(keys)[0] ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const db = createClient(Deno.env.get('SUPABASE_URL')!, secret, { auth: { persistSession: false } });

  const text = await req.text();
  if (text.length > MAX_BODY) return json({ error: 'too_long' }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ error: 'bad_request' }, 400); }

  const who = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown';
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`fitdar${who}`)))].slice(0, 16)
    .map((b) => b.toString(16).padStart(2, '0')).join('');
  const within = async (what: string, max: number) =>
    (await db.rpc('within_limit', { p_key: `apply-${what}:${hash}`, p_max: max, p_window: '1 hour' })).data === true;

  if (body?.action === 'sent') {
    const { data: auth } = await db.auth.getUser(req.headers.get('Authorization')?.replace(/^Bearer /, '') ?? '');
    if (!auth.user) return json({ error: 'signed_out' }, 401);
    const { data: business } = await db.from('businesses').select('id, name').eq('owner_id', auth.user.id)
      .gt('submitted_at', new Date(Date.now() - 600_000).toISOString()).limit(1).maybeSingle();
    if (business && (await within('sent', 5))) await tellStaff(db, business.name, business.id);
    return json({ ok: true });
  }

  const draft = body?.draft;
  if (typeof draft !== 'string' || !UUID.test(draft)) return json({ error: 'bad_request' }, 400);

  if (body.action === 'upload') {
    if (body.ext !== 'jpg' && body.ext !== 'pdf') return json({ error: 'bad_request' }, 400);
    if (!(await within('upload', 120))) return json({ error: 'too_many' }, 429);
    const path = `${draft}/${crypto.randomUUID()}.${body.ext}`;
    const { data, error } = await db.storage.from('applications').createSignedUploadUrl(path);
    if (error) {
      console.error(error);
      return json({ error: 'not_saved' }, 500);
    }
    return json({ path, url: data.signedUrl });
  }

  if (body.action === 'submit') {
    if (!(await within('submit', 10))) return json({ error: 'too_many' }, 429);
    const d = body.data;
    const row = {
      draft,
      lang: body.lang,
      kind: d?.kind,
      name: short(d?.name, 120) || short(d?.owner?.name, 120),
      contact: short(d?.owner?.name, 120),
      phone: short(d?.phone, 20),
      email: short(d?.email, 200).toLowerCase(),
      city: short(d?.city, 80),
      data: d,
      updated_at: new Date().toISOString(),
    };
    if (!LANGS.includes(row.lang) || !KINDS.includes(row.kind) || !row.name || !row.contact || !row.city
      || !/^05\d{8}$/.test(row.phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(row.email)
      || !Array.isArray(d.niches) || !d.niches.length || !Array.isArray(d.services) || !d.services.length
      || !DECLARATIONS.every((id) => d.declarations?.items?.includes(id)) || !d.declarations.terms || short(d.declarations.name, 120).length < 2
      || !filesAreOwn(d, draft)) {
      return json({ error: 'missing_details' }, 400);
    }
    // The time of the signature is ours, not the browser's.
    d.declarations.at = row.updated_at;

    const before = await db.from('partner_applications').select('id, no, status').eq('draft', draft).maybeSingle();
    if (before.error) return json({ error: 'not_saved' }, 500);
    if (before.data && !['new', 'contacted', 'missing'].includes(before.data.status)) return json({ error: 'closed', no: before.data.no }, 409);
    const saved = before.data
      ? await db.from('partner_applications').update({ ...row, status: 'new' }).eq('id', before.data.id).select('id, no').single()
      : await db.from('partner_applications').insert(row).select('id, no').single();
    if (saved.error) {
      console.error(saved.error);
      return json({ error: 'not_saved' }, 500);
    }
    await tellStaff(db, row.name, saved.data.id);
    const old = await db.rpc('stale_application_files');
    if (old.data?.length) await db.storage.from('applications').remove(old.data);
    return json({ ok: true, no: saved.data.no });
  }
  return json({ error: 'bad_request' }, 400);
});
