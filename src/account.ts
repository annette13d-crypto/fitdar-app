import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthError, User } from '@supabase/supabase-js';

import { bytes, removePartnerFiles } from './photos';
import { supabase } from './supabase';

export type Business = {
  id: string | null;
  name: string;
  /** gym, studio, pt, group */
  kind: string;
  /** Sport, one of SPORTS in prototype/app.js. It decides the icon on the map. */
  cat: string;
  /** Every sport they coach; the first one is `cat`. */
  cats: string[];
  city: string;
  address: string | null;
  bio: string | null;
  langs: string[];
  /** Seven days from Sunday; null when closed. */
  open_hours: ([string, string] | null)[] | null;
  /** For Fitdar's team only. Known for one's own business. */
  phone?: string;
};

/** Someone who works at a business. */
export type Member = {
  /** Made by the screens; a certificate points at it. */
  id: string;
  name: string;
  role: string;
  about: string | null;
  photo: string | null;
  /** Coaches need a certificate; the front desk does not. */
  coach: boolean;
  /** We checked a certificate of theirs. The database fills it in and ignores what is sent. */
  checked?: boolean;
};

/** A coach's certificate, or a paper of the business that only our staff sees. */
export type PaperKind = 'coach' | 'registration' | 'licence' | 'insurance' | 'nonprofit' | 'other';
export type Certificate = {
  id: string;
  kind: PaperKind;
  /** The member of the team it belongs to; null for a personal trainer's own and for papers. */
  member: string | null;
  name: string;
  /** In the private bucket `papers`; opened with src/photos.ts. */
  path: string | null;
  /** The business chose to show it to trainees. */
  shown: boolean;
  verified_at: string | null;
};

/** A business as it is stored, with what is added outside the form. */
export type SavedBusiness = Business & {
  id: string;
  lat: number | null;
  lng: number | null;
  photos: string[];
  logo: string | null;
  /** In the order they are shown. */
  team: Member[];
  published: boolean;
  /** Not taking new customers for now: still shown, but nobody can book. */
  paused: boolean;
  /** Sent to us and waiting for approval. */
  submitted_at: string | null;
  /** What we asked to fix. */
  review_note: string | null;
  rating: number | null;
  reviews_count: number;
  /** For trainees only what is shown and checked; the business and our staff get everything. */
  certificates: Certificate[];
  /** A personal trainer whose own certificate we checked. */
  certified: boolean;
};

export const BUSINESS_COLUMNS =
  'id, name, kind, cat, cats, city, address, bio, langs, open_hours, lat, lng, photos, logo, team, published, paused, submitted_at, review_note, rating, reviews_count, certified, niches, facts, house_rules, nonprofit_claimed, nonprofit, free_until, certificates (id, kind, member, name, path, shown, verified_at)';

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
  address: string;
  /** Chose to share the phone's location instead of an address. The position itself stays on the phone. */
  shareLocation: boolean;
  bio: string;
  sports: string[];
  goals: string[];
  km: number | null;
  friendCode: string;
  onboarded: boolean;
  /** Works for Fitdar: adds and publishes businesses. */
  staff: boolean;
  business: SavedBusiness | null;
  /** When the account will be erased, if deletion was requested. */
  deletion: string | null;
};

export type Details = {
  first: string;
  last: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  shareLocation: boolean;
  bio: string;
  photo: string | null;
  friendCode: string;
};
export type Training = { city: string; sports: string[]; goals: string[]; km: number };

export type Outcome = { status: 'ok' } | { status: 'error'; reason: string };

const CACHE_KEY = 'fitdar-user';
const DAY = 24 * 60 * 60;

export function reasonOf(error: unknown): string {
  const { name, code, message } = error as AuthError;
  if (name === 'AuthRetryableFetchError' || error instanceof TypeError) return 'network';
  // Errors raised by our own database functions arrive with the reason as the message.
  return code === 'P0001' ? message : (code ?? 'unknown');
}

export async function run(action: () => Promise<{ error: unknown }>): Promise<Outcome> {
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

  const [profile, business, phone, own] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('businesses').select(BUSINESS_COLUMNS).eq('owner_id', user.id).order('created_at').limit(1).maybeSingle(),
    supabase.rpc('my_business_phone'),
    supabase.rpc('my_business_private'),
  ]);
  if (profile.error) throw profile.error;
  if (business.error) throw business.error;
  if (phone.error) throw phone.error;
  if (own.error) throw own.error;
  // Submitted on the website and approved: the page waits for whoever signs in with that Google or Apple email.
  if (!business.data && (await supabase.rpc('claim_business')).data === true) return loadUser(user);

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
    address: p.address ?? '',
    shareLocation: p.share_location,
    bio: p.bio ?? '',
    sports: p.sports,
    goals: p.goals,
    km: p.radius_km,
    friendCode: p.friend_code,
    onboarded: meta.onboarded === true,
    staff: p.staff_role !== null,
    business: business.data && ({ ...business.data, phone: phone.data ?? '', private: own.data } as unknown as SavedBusiness),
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

export async function myId(): Promise<string> {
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
  const { error } = await supabase.storage.from('avatars').upload(path, bytes(photo), { contentType: 'image/jpeg' });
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

export function saveDetails(details: Details): Promise<Outcome> {
  return run(async () => {
    const { first, last, phone, email, city, address, shareLocation, bio, photo, friendCode } = details;
    if (friendCode) {
      const friend = await supabase.rpc('use_friend_code', { p_code: friendCode });
      if (friend.error) return friend;
      if (!friend.data) return { error: { code: 'friend_code' } };
    }
    const values = {
      first_name: first,
      last_name: last,
      full_name: `${first} ${last}`,
      phone,
      email,
      city,
      address: address || null,
      share_location: shareLocation,
      bio: bio || null,
    };
    return updateProfile(photo ? { ...values, avatar_url: await uploadPhoto(await myId(), photo) } : values);
  });
}

export function saveTraining({ city, sports, goals, km }: Training): Promise<Outcome> {
  return run(async () => {
    const saved = await updateProfile({ city, sports, goals, radius_km: km });
    return saved.error ? saved : supabase.auth.updateUser({ data: { onboarded: true } });
  });
}

/** One email can be a trainee ('t') and a partner ('p'), each an account of its own. */
export type Side = 't' | 'p';

/**
 * Closes one side at once when the same email has the other one too ('t' or 'p').
 * Otherwise the whole account starts its 30 days ('all'): the photo and saved cards go now, the rest when they are over.
 */
export async function requestDeletion(side: Side): Promise<{ outcome: Outcome; closed: Side | 'all' }> {
  let closed: Side | 'all' = 'all';
  const outcome = await run(async () => {
    const requested = await supabase.rpc('close_account', { p_side: side });
    if (!requested.error) {
      closed = requested.data as Side | 'all';
      const id = await myId();
      await Promise.all([closed !== 'p' && removePhotos(id), closed !== 't' && removePartnerFiles(id)]);
    }
    return requested;
  });
  return { outcome, closed };
}

export function cancelDeletion(): Promise<Outcome> {
  return run(async () => supabase.rpc('cancel_account_deletion'));
}

export async function forgetCachedUser(): Promise<void> {
  await AsyncStorage.removeItem(CACHE_KEY);
}
