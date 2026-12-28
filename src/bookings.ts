import { run, type Outcome } from './account';
import { supabase } from './supabase';

/** 't': what this person booked. 'p': what was booked with their business. 's': our staff, for businesses without an owner. */
export type Side = 't' | 'p' | 's';

/** A free session, or one at half price. */
export type Offer = 'free' | 'half';

export type Booking = {
  id: string;
  business_id: string;
  listing_id: string | null;
  business: string;
  address: string | null;
  city: string;
  lat: number | null;
  lng: number | null;
  photo: string | null;
  /** The business's phone, for the customer only. */
  phone: string | null;
  service: string;
  kind: string;
  minutes: number | null;
  price_agorot: number;
  /** Single sessions only. */
  starts_at: string | null;
  status: 'pending' | 'approved' | 'declined' | 'expired' | 'cancelled' | 'withdrawn';
  /** Once approved. */
  code: string | null;
  created_at: string;
  /** Without an answer by then, the request closes by itself. */
  expires_at: string;
  /** What the business gave for cancelling something it had approved, and whether it can still be used. */
  offer: Offer | null;
  offer_until: string | null;
  offer_open: boolean;
  /** The cancelled booking whose offer paid for this one. */
  gift: string | null;
  /** The business's cancellation terms and rules when this was booked, for the customer only. */
  terms: Record<string, string> | null;
  customer: string | null;
  customer_photo: string | null;
};

const DAY = 24 * 60 * 60;
const addresses = new Map<string, { url: string; until: number }>();

/** The list is read again every few seconds while someone waits, so an address is kept for a day. */
async function faces(paths: string[]): Promise<void> {
  const missing = paths.filter((path) => (addresses.get(path)?.until ?? 0) < Date.now());
  if (!missing.length) return;
  const { data, error } = await supabase.storage.from('avatars').createSignedUrls(missing, 2 * DAY);
  if (error) console.warn('Customer photos did not load', error);
  for (const { path, signedUrl } of data ?? []) {
    if (path && signedUrl) addresses.set(path, { url: signedUrl, until: Date.now() + DAY * 1000 });
  }
}

/** null when they could not be loaded. */
export async function loadBookings(side: Side): Promise<Booking[] | null> {
  const [{ data, error }, terms] = await Promise.all([
    supabase.rpc('load_bookings', { p_side: side }),
    side === 't' ? supabase.rpc('my_booking_terms') : null,
  ]);
  if (error) {
    console.warn('Could not load the bookings', error);
    return null;
  }
  const list = (data as Booking[]).map((b) => ({ ...b, terms: terms?.data?.[b.id] ?? null }));
  const stored = (photo: string | null): photo is string => !!photo && !photo.startsWith('https://');
  await faces([...new Set(list.map((b) => b.customer_photo).filter(stored))]);
  return list.map((b) =>
    stored(b.customer_photo) ? { ...b, customer_photo: addresses.get(b.customer_photo)?.url ?? null } : b,
  );
}

export async function requestBooking(
  listing: string,
  startsAt: string | null,
  gift: string | null,
): Promise<{ result: Outcome; id: string | null }> {
  let id: string | null = null;
  const result = await run(async () => {
    const asked = await supabase.rpc('request_booking', { p_listing: listing, p_starts_at: startsAt, p_gift: gift });
    id = asked.data as string | null;
    return asked;
  });
  return { result, id };
}

export function answerBooking(id: string, ok: boolean): Promise<Outcome> {
  return run(async () => supabase.rpc('answer_booking', { p_id: id, p_ok: ok }));
}

/** The business cancels something it approved. */
export function withdrawBooking(id: string, offer: Offer | null): Promise<Outcome> {
  return run(async () => supabase.rpc('withdraw_booking', { p_id: id, p_offer: offer }));
}

export function cancelBooking(id: string): Promise<Outcome> {
  return run(async () => supabase.rpc('cancel_booking', { p_id: id }));
}
