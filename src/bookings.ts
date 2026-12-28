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
  /** A kind of listing, or 'intro': the call before the first training with a coach. */
  kind: string;
  minutes: number | null;
  price_agorot: number;
  /** Single sessions only. null while a one-on-one session waits for its coach. */
  starts_at: string | null;
  status: 'pending' | 'approved' | 'declined' | 'expired' | 'cancelled' | 'withdrawn';
  /** Once approved, and for the customer only: the business has to hear it from them. */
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
  /** What a pass or a course includes; null when there is no limit. */
  sessions: number | null;
  months: number | null;
  approved_at: string | null;
  /** How many times the customer's code was entered. */
  used: number;
  /** Online coaching: months the coach confirmed, and months that began and wait for it. */
  months_done: number;
  months_due: number;
  /** The last visits and confirmed months, newest first. */
  visits: { at: string; month: number | null }[];
  /** Where it happens. Online there is nothing to scan. */
  mode: 'place' | 'online' | 'both';
  /** One-on-one: asked for without an hour, answered within 24 hours. */
  personal: boolean;
  /** What the customer wrote to the coach. */
  note: string | null;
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

/** `intro`: the price, in agorot, of the intro call the customer agreed to. The first request to a coach is for that call.
 *  `credits`: pay the whole price with credits. */
export async function requestBooking(
  listing: string,
  startsAt: string | null,
  gift: string | null,
  note: string | null,
  intro: number | null,
  credits: boolean,
): Promise<{ result: Outcome; id: string | null }> {
  let id: string | null = null;
  const result = await run(async () => {
    const asked = await supabase.rpc(credits ? 'request_with_credits' : 'request_booking', {
      p_listing: listing,
      p_starts_at: startsAt,
      p_gift: gift,
      p_note: note,
      p_intro: intro,
    });
    id = asked.data as string | null;
    return asked;
  });
  return { result, id };
}

/** `startsAt`: when a one-on-one session takes place, which the coach decides. */
export function answerBooking(id: string, ok: boolean, startsAt: string | null): Promise<Outcome> {
  return run(async () => supabase.rpc('answer_booking', { p_id: id, p_ok: ok, p_starts_at: startsAt }));
}

/** The business cancels something it approved. */
export function withdrawBooking(id: string, offer: Offer | null): Promise<Outcome> {
  return run(async () => supabase.rpc('withdraw_booking', { p_id: id, p_offer: offer }));
}

export function cancelBooking(id: string): Promise<Outcome> {
  return run(async () => supabase.rpc('cancel_booking', { p_id: id }));
}

/** The business enters the code its customer gave. `booking` when it was picked first; otherwise the code finds it. */
export async function checkIn(code: string, booking: string | null): Promise<{ result: Outcome; id: string | null }> {
  let answer: { booking?: string; error?: string } | null = null;
  const result = await run(async () => {
    const asked = await supabase.rpc('check_in', { p_code: code, p_booking: booking });
    answer = asked.data as typeof answer;
    return asked;
  });
  const { error, booking: id } = (answer ?? {}) as { booking?: string; error?: string };
  // A wrong code is an answer and not a failure, so that our server can count it.
  return { result: error ? { status: 'error', reason: error } : result, id: id ?? null };
}

/** Online coaching: the coach confirms the next month that began. */
export function confirmMonth(id: string): Promise<Outcome> {
  return run(async () => supabase.rpc('confirm_month', { p_booking: id }));
}
