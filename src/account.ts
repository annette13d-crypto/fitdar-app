import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthError, User } from '@supabase/supabase-js';

import { supabase } from './supabase';

/** Signing up as a partner needs these; they wait on the account until the email is confirmed. */
export type NewBusiness = { name: string; kind: string; city: string; langs: string[] };

/** What the screens need to know about the signed-in person. */
export type AppUser = {
  email: string;
  first: string;
  last: string;
  phone: string;
  /** Address the photo can be shown from, or '' when there is none. */
  photo: string;
  city: string;
  sports: string[];
  goal: string;
  km: number | null;
  onboarded: boolean;
  business: { name: string; city: string; published: boolean } | null;
  /** When the account will be erased, if deletion was requested. */
  deletion: string | null;
};

export type Details = { first: string; last: string; phone: string; photo: string | null };
export type Training = { city: string; sports: string[]; goal: string; km: number };

export type Outcome = { status: 'ok' } | { status: 'error'; reason: string };

const CACHE_KEY = 'fitdar-user';
const DAY = 24 * 60 * 60;

export function reasonOf(error: unknown): string {
  const { name, code, message } = error as AuthError;
  if (name === 'AuthRetryableFetchError' || error instanceof TypeError) return 'network';
  // Errors raised by our own database functions arrive with the reason as the message.
  return code === 'P0001' ? message : (code ?? 'unknown');
}

async function run(action: () => Promise<{ error: unknown }>): Promise<Outcome> {
  try {
    const { error } = await action();
    if (error) throw error;
    return { status: 'ok' };
  } catch (error) {
    console.warn('Account request failed', error);
    return { status: 'error', reason: reasonOf(error) };
  }
}

async function photoAddress(stored: string | null): Promise<string> {
  if (!stored || stored.startsWith('https://')) return stored ?? '';
  const { data } = await supabase.storage.from('avatars').createSignedUrl(stored, 7 * DAY);
  return data?.signedUrl ?? '';
}

export async function loadUser(user: User): Promise<AppUser> {
  const meta = user.user_metadata;
  const pending = meta.pending_business as NewBusiness | null | undefined;
  if (pending) {
    const created = await registerBusiness(pending);
    if (created.status === 'ok') await supabase.auth.updateUser({ data: { pending_business: null } });
  }

  const [profile, business] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('businesses').select('name, city, published').eq('owner_id', user.id).limit(1).maybeSingle(),
  ]);
  if (profile.error) throw profile.error;
  if (business.error) throw business.error;

  const p = profile.data;
  const [first = '', ...rest] = String(p.full_name ?? '').split(' ');
  const loaded: AppUser = {
    email: user.email ?? '',
    first: p.first_name ?? first,
    last: p.last_name ?? rest.join(' '),
    phone: p.phone ?? '',
    photo: await photoAddress(p.avatar_url),
    city: p.city ?? '',
    sports: p.sports,
    goal: p.goal ?? '',
    km: p.radius_km,
    onboarded: meta.onboarded === true,
    business: business.data,
    deletion: p.deletion_requested_at
      ? new Date(new Date(p.deletion_requested_at).getTime() + 30 * DAY * 1000).toISOString()
      : null,
  };
  await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(loaded));
  return loaded;
}

/** The person who is still signed in from last time, if any. Works without a connection too. */
export async function currentUser(): Promise<AppUser | null> {
  const { data } = await supabase.auth.getSession();
  if (!data.session) return null;
  try {
    return await loadUser(data.session.user);
  } catch (error) {
    console.warn('Could not refresh the profile', error);
    const cached = await AsyncStorage.getItem(CACHE_KEY);
    return cached ? (JSON.parse(cached) as AppUser) : null;
  }
}

async function myId(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  if (!data.session) throw new Error('Not signed in');
  return data.session.user.id;
}

async function removePhotos(id: string, except?: string): Promise<void> {
  const photos = supabase.storage.from('avatars');
  const { data, error } = await photos.list(id);
  if (error) throw error;
  const old = data.map((file) => `${id}/${file.name}`).filter((path) => path !== except);
  if (!old.length) return;
  const removed = await photos.remove(old);
  if (removed.error) throw removed.error;
}

export function saveDetails({ first, last, phone, photo }: Details): Promise<Outcome> {
  return run(async () => {
    const id = await myId();
    const values: Record<string, string> = { first_name: first, last_name: last, full_name: `${first} ${last}`, phone };
    if (photo) {
      const path = `${id}/${Date.now()}.jpg`;
      const bytes = Uint8Array.from(atob(photo), (c) => c.charCodeAt(0));
      const upload = await supabase.storage.from('avatars').upload(path, bytes.buffer, { contentType: 'image/jpeg' });
      if (upload.error) return upload;
      values.avatar_url = path;
    }
    const saved = await supabase.from('profiles').update(values).eq('id', id);
    if (!saved.error && values.avatar_url) {
      await removePhotos(id, values.avatar_url).catch((error) => console.warn('Old photo kept', error));
    }
    return saved;
  });
}

export function saveTraining({ city, sports, goal, km }: Training): Promise<Outcome> {
  return run(async () => {
    const saved = await supabase
      .from('profiles')
      .update({ city, sports, goal, radius_km: km })
      .eq('id', await myId());
    return saved.error ? saved : supabase.auth.updateUser({ data: { onboarded: true } });
  });
}

export function registerBusiness({ name, kind, city, langs }: NewBusiness): Promise<Outcome> {
  return run(async () =>
    supabase.rpc('register_business', { p_name: name, p_kind: kind, p_city: city, p_langs: langs }),
  );
}

/** Starts the 30 days. The photo and saved cards go at once, the rest when they are over. */
export function requestDeletion(): Promise<Outcome> {
  return run(async () => {
    const requested = await supabase.rpc('request_account_deletion');
    if (!requested.error) await removePhotos(await myId());
    return requested;
  });
}

export function cancelDeletion(): Promise<Outcome> {
  return run(async () => supabase.rpc('cancel_account_deletion'));
}

export async function forgetCachedUser(): Promise<void> {
  await AsyncStorage.removeItem(CACHE_KEY);
}
