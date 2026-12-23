// Creates sign-ins for the founders' dashboard and issues new passwords. Only an active owner may call it.
import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

// Only the dashboard's own page may call this from a browser.
const cors = {
  'Access-Control-Allow-Origin': 'https://fitdar-admin.vercel.app',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

// No look-alike characters, so it can be read out loud.
function newPassword(): string {
  const letters = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const pick = Array.from(crypto.getRandomValues(new Uint32Array(14)), (n) => letters[n % letters.length]).join('');
  return `${pick}-7k`;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return reply(405, { error: 'method' });

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false },
  });
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer /, '');
  const caller = (await admin.auth.getUser(token)).data.user;
  if (!caller) return reply(401, { error: 'not_signed_in' });
  const me = await admin.from('profiles').select('staff_role, active').eq('id', caller.id).single();
  if (me.data?.staff_role !== 'owner' || !me.data.active) return reply(403, { error: 'not_allowed' });
  const within = await admin.rpc('within_limit', { p_key: `staff:${caller.id}`, p_max: 20, p_window: '1 hour' });
  if (within.data === false) return reply(429, { error: 'too_many' });

  const body = await req.json().catch(() => ({}));

  if (body.action === 'create') {
    const email = String(body.email ?? '').trim().toLowerCase();
    const name = String(body.name ?? '').trim().slice(0, 80);
    const role = String(body.role ?? '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name || !['owner', 'admin', 'editor'].includes(role)) {
      return reply(400, { error: 'missing_details' });
    }
    let password: string | null = newPassword();
    let id: string;
    const created = await admin.auth.admin.createUser({
      email, password, email_confirm: true, user_metadata: { full_name: name, must_change: true },
    });
    if (created.data.user) {
      id = created.data.user.id;
    } else {
      if (created.error?.code !== 'email_exists') return reply(400, { error: created.error?.code ?? 'create_failed' });
      // The address comes from the sign-in record, never from the profile, which people can edit themselves.
      const found = await admin.auth.admin.generateLink({ type: 'magiclink', email });
      if (!found.data.user) return reply(400, { error: 'create_failed' });
      id = found.data.user.id;
      if (found.data.user.email_confirmed_at) {
        password = null; // a working account keeps its own way of signing in
      } else {
        const fixed = await admin.auth.admin.updateUserById(id, {
          password, email_confirm: true, user_metadata: { full_name: name, must_change: true },
        });
        if (fixed.error) return reply(400, { error: 'create_failed' });
      }
    }
    const saved = await admin.from('profiles').update({ staff_role: role, active: true, full_name: name, email })
      .eq('id', id).select('id');
    if (saved.error || saved.data.length !== 1) return reply(500, { error: 'profile_failed' });
    return reply(200, { password });
  }

  if (body.action === 'reset') {
    const target = await admin.from('profiles').select('id, staff_role').eq('id', String(body.id ?? '')).maybeSingle();
    if (!target.data?.staff_role) return reply(400, { error: 'not_staff' }); // never touches trainees or partners
    const password = newPassword();
    const done = await admin.auth.admin.updateUserById(target.data.id, { password, user_metadata: { must_change: true } });
    if (done.error) return reply(400, { error: 'reset_failed' });
    return reply(200, { password });
  }

  return reply(400, { error: 'unknown_action' });
});
