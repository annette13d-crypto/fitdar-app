import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthError, User } from '@supabase/supabase-js';

import { isEnabled, supabase } from './supabase';

export type Business = {
  id: string | null;
  name: string;
  /** gym, studio, pt, group */
  kind: string;
  /** Sport, one of SPORTS in prototype/app.js. It decides the icon on the map. */
  cat: string;
  city: string;
  address: string | null;
  bio: string | null;
  langs: string[];
  /** Seven days from Sunday; null when closed. */
  open_hours: ([string, string] | null)[] | null;
  published?: boolean;
};

export const BUSINESS_COLUMNS = 'id, name, kind, cat, city, address, bio, langs, open_hours, published';

/** What the screens need to know about the signed-in person. */
export type AppUser = {
  email: string;
  /** The email they sign in with cannot be changed from the profile. */
  emailFixed: boolean;
  first: string;
  last: string;
  phone: string;
  /** Address the photo can be shown from, or '' when there is none. */
  photo: string;
  city: string;
  bio: string;
  sports: string[];
  goals: string[];
  km: number | null;
  friendCode: string;
  onboarded: boolean;
  /** Works for Fitdar: adds and publishes businesses. */
  staff: boolean;
  business: Business | null;
  /** When the account will be erased, if deletion was requested. */
  deletion: string | null;
};

export type Details = {
  first: string;
  last: string;
  phone: string;
  email: string;
  city: string;
  bio: string;
  photo: string | null;
  friendCode: string;
};
export type Training = { city: string; sports: string[]; goals: string[]; km: number };

/** `verify_phone`: saved, and a code was sent to confirm the new number. */
export type Outcome = { status: 'ok' } | { status: 'verify_phone' } | { status: 'error'; reason: string };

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

  const [profile, business] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('businesses').select(BUSINESS_COLUMNS).eq('owner_id', user.id).limit(1).maybeSingle(),
  ]);
  if (profile.error) throw profile.error;
  if (business.error) throw business.error;

  const p = profile.data;
  const [first = '', ...rest] = String(p.full_name ?? '').split(' ');
  const loaded: AppUser = {
    email: user.email || p.email || '',
    emailFixed: !!user.email,
    first: p.first_name ?? first,
    last: p.last_name ?? rest.join(' '),
    phone: p.phone ?? '',
    photo: await photoAddress(p.avatar_url),
    city: p.city ?? '',
    bio: p.bio ?? '',
    sports: p.sports,
    goals: p.goals,
    km: p.radius_km,
    friendCode: p.friend_code,
    onboarded: meta.onboarded === true,
    staff: p.staff_role !== null,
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

/** Returns where the new photo is stored. */
async function uploadPhoto(id: string, photo: string): Promise<string> {
  const path = `${id}/${Date.now()}.jpg`;
  const bytes = Uint8Array.from(atob(photo), (c) => c.charCodeAt(0));
  const { error } = await supabase.storage.from('avatars').upload(path, bytes.buffer, { contentType: 'image/jpeg' });
  if (error) throw error;
  return path;
}

async function updateProfile(values: Record<string, unknown>) {
  const id = await myId();
  const saved = await supabase.from('profiles').update(values).eq('id', id);
  if (!saved.error && values.avatar_url) {
    await removePhotos(id, values.avatar_url as string).catch((error) => console.warn('Old photo kept', error));
  }
  return saved;
}

export function savePhoto(photo: string): Promise<Outcome> {
  return run(async () => updateProfile({ avatar_url: await uploadPhoto(await myId(), photo) }));
}

/** Without a confirmed number, signing in with it later would open a second, empty account. */
async function confirmNumber(phone: string): Promise<boolean> {
  const { data } = await supabase.auth.getUser();
  if (`+${data.user?.phone}` === phone || !(await isEnabled('phone'))) return false;
  const { error } = await supabase.auth.updateUser({ phone });
  if (error) throw error;
  return true;
}

export async function saveDetails(details: Details): Promise<Outcome> {
  let codeSent = false;
  const saved = await run(async () => {
    const { first, last, phone, email, city, bio, photo, friendCode } = details;
    codeSent = await confirmNumber(phone);
    if (friendCode) {
      const friend = await supabase.rpc('use_friend_code', { p_code: friendCode });
      if (friend.error) return friend;
      if (!friend.data) return { error: { code: 'friend_code' } };
    }
    const values = { first_name: first, last_name: last, full_name: `${first} ${last}`, phone, email, city, bio: bio || null };
    return updateProfile(photo ? { ...values, avatar_url: await uploadPhoto(await myId(), photo) } : values);
  });
  return saved.status === 'ok' && codeSent ? { status: 'verify_phone' } : saved;
}

export function saveTraining({ city, sports, goals, km }: Training): Promise<Outcome> {
  return run(async () => {
    const saved = await updateProfile({ city, sports, goals, radius_km: km });
    return saved.error ? saved : supabase.auth.updateUser({ data: { onboarded: true } });
  });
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
