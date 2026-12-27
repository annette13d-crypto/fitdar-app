// Sends news or a deal from Fitdar: saves it for the list in the app and notifies
// every phone whose owner switched news and deals on. Only our owner and admins may send.
//
// Goes straight to Apple, free of charge. Secrets (Supabase > Edge Functions > Secrets):
//   APNS_KEY      the text of the .p8 key from developer.apple.com > Keys (Apple Push Notifications)
//   APNS_KEY_ID   its 10-character ID
// Without them the message still appears in the app, and the answer says push: false.
// Android phones need the same for Firebase, which is not built yet.

import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

const TEAM_ID = 'XLYSZ463S7';
const TOPIC = 'com.fitdar.app';
const APNS = 'https://api.push.apple.com/3/device/';
const LANGS = ['he', 'ar', 'ru', 'en'];
const PAGE = 1000;
const AT_ONCE = 50;

type Texts = Record<string, string>;
type Device = { token: string; lang: string };

/** Sent from the founders' dashboard. */
const cors = {
  'Access-Control-Allow-Origin': 'https://fitdar-admin.vercel.app',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');

/** Apple accepts one signed pass for up to an hour, so one per message is enough. */
async function applePass(): Promise<string | null> {
  const pem = Deno.env.get('APNS_KEY')?.replace(/-----[^-]+-----|\\n|\s/g, '');
  const kid = Deno.env.get('APNS_KEY_ID')?.trim();
  if (!pem || !kid) return null;
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const algorithm = { name: 'ECDSA', namedCurve: 'P-256' };
  const key = await crypto.subtle.importKey('pkcs8', der, algorithm, false, ['sign']);
  const part = (value: unknown) => base64url(new TextEncoder().encode(JSON.stringify(value)));
  const text = `${part({ alg: 'ES256', kid })}.${part({ iss: TEAM_ID, iat: Math.floor(Date.now() / 1000) })}`;
  const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(text));
  return `${text}.${base64url(new Uint8Array(signature))}`;
}

/**
 * Whether Apple accepts our key, asked with a made-up phone so nobody gets anything.
 * Apple checks the key first, so a complaint about the phone means the key is good.
 */
async function appleReady(): Promise<boolean> {
  const pass = await applePass();
  if (!pass) return false;
  const res = await fetch(APNS + '0'.repeat(64), {
    method: 'POST',
    headers: { authorization: `bearer ${pass}`, 'apns-topic': TOPIC, 'apns-push-type': 'alert' },
    body: JSON.stringify({ aps: { alert: 'Fitdar' } }),
  });
  const reason = (await res.json().catch(() => null))?.reason;
  if (reason !== 'BadDeviceToken') console.error(`Apple did not accept the key: ${res.status} ${reason}`);
  return reason === 'BadDeviceToken';
}
let ready: Promise<boolean> | undefined;

/** Keeps the known languages that have text. */
function texts(value: unknown, max: number): Texts {
  const given = (value ?? {}) as Record<string, unknown>;
  return Object.fromEntries(
    LANGS.map((l) => [l, typeof given[l] === 'string' ? (given[l] as string).trim().slice(0, max) : '']).filter(([, t]) => t),
  );
}

Deno.serve(async (req: Request) => {
  if (req.method === 'GET') {
    // One question to Apple per running copy, however often this is opened.
    ready ??= appleReady().catch((error) => {
      console.error('The Apple key could not be read', error);
      return false;
    });
    return json({ apple: await ready });
  }
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return json({ error: 'not_found' }, 404);
  const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as Record<string, string>;
  const secret = keys.default ?? Object.values(keys)[0] ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const db = createClient(Deno.env.get('SUPABASE_URL')!, secret, { auth: { persistSession: false } });

  const { data: auth } = await db.auth.getUser(req.headers.get('Authorization')?.replace(/^Bearer /, '') ?? '');
  if (!auth.user) return json({ error: 'signed_out' }, 401);
  const { data: sender } = await db.from('profiles').select('staff_role, active').eq('id', auth.user.id).maybeSingle();
  if (!sender?.active || !['owner', 'admin'].includes(sender.staff_role)) return json({ error: 'not_allowed' }, 403);
  // Thirty messages an hour is far more than we send, and stops a stolen sign-in from flooding every phone.
  const { data: within } = await db.rpc('within_limit', { p_key: `notify:${auth.user.id}`, p_max: 30, p_window: '1 hour' });
  if (within === false) return json({ error: 'too_many' }, 429);

  const body = await req.json().catch(() => null);
  const title = texts(body?.title, 80);
  const text = texts(body?.body, 400);
  const complete = Object.keys(title).filter((l) => text[l]);
  if (!complete.length || complete.length !== Object.keys(title).length || complete.length !== Object.keys(text).length) {
    return json({ error: 'missing_text' }, 400);
  }

  const saved = await db.from('announcements').insert({ title, body: text, created_by: auth.user.id }).select('id').single();
  if (saved.error) {
    console.error(saved.error);
    return json({ error: 'not_saved' }, 500);
  }

  const pass = await applePass().catch((error) => {
    console.error('The Apple key could not be read', error);
    return null;
  });
  if (!pass) return json({ ok: true, push: false, phones: 0 });

  let phones = 0;
  let failed = 0;
  const gone: string[] = [];
  const send = async ({ token, lang }: Device) => {
    const l = title[lang] ? lang : complete[0];
    try {
      const res = await fetch(APNS + token, {
        method: 'POST',
        headers: {
          authorization: `bearer ${pass}`,
          'apns-topic': TOPIC,
          'apns-push-type': 'alert',
          'apns-collapse-id': saved.data.id,
        },
        body: JSON.stringify({ aps: { alert: { title: title[l], body: text[l] }, sound: 'default' }, announcement: saved.data.id }),
      });
      if (res.ok) {
        await res.body?.cancel();
        phones++;
        return;
      }
      const reason = (await res.json().catch(() => null))?.reason;
      if (res.status === 410 || reason === 'BadDeviceToken') gone.push(token);
      else {
        failed++;
        console.error(`Apple refused a notification: ${res.status} ${reason}`);
      }
    } catch (error) {
      failed++;
      console.error('A notification was not sent', error);
    }
  };

  let after = '';
  while (true) {
    const page = await db.from('push_devices').select('token, lang').eq('platform', 'ios').eq('news', true).gt('token', after).order('token').limit(PAGE);
    if (page.error) {
      console.error(page.error);
      failed++;
      break;
    }
    for (let i = 0; i < page.data.length; i += AT_ONCE) await Promise.all(page.data.slice(i, i + AT_ONCE).map(send));
    if (page.data.length < PAGE) break;
    after = page.data[page.data.length - 1].token;
  }
  // Phones that deleted the app.
  for (let i = 0; i < gone.length; i += 100) await db.from('push_devices').delete().in('token', gone.slice(i, i + 100));
  await db.from('announcements').update({ phones }).eq('id', saved.data.id);
  return json({ ok: true, push: true, phones, failed });
});
