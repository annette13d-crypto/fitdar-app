import { myId } from './account';
import { uploadPartnerPhoto } from './photos';
import { supabase } from './supabase';

/** Something a business sells. A course is sold whole; an online program is paid by the month. */
export type Listing = {
  id: string | null;
  kind: 'session' | 'pass' | 'membership' | 'course' | 'online';
  name: string;
  price_agorot: number;
  sessions: number | null;
  /** How long a course lasts, or how long a punch card is valid. */
  months: number | null;
  group_size: number | null;
  /** Price of a single paid trial session, if the coach offers one. */
  trial_agorot: number | null;
  minutes: number | null;
  /** Every week. Day 0 is Sunday. */
  times: { day: number; at: string }[];
  /** Where an online program runs, such as TrainingPeaks. */
  platform: string | null;
  /** Face to face, online, or the client's choice. */
  mode: 'place' | 'online' | 'both';
  /** Public address; a new picture arrives from the screens as a data: URL. */
  photo: string | null;
  /** What it consists of, in the partner's words, and what is included, one thing in each entry. */
  about: string | null;
  includes: string[];
};

export const LISTING_COLUMNS =
  'id, kind, name, price_agorot, sessions, months, group_size, trial_agorot, minutes, times, platform, mode, photo, about, includes';

/** null when they could not be loaded. */
export async function loadListings(business: string): Promise<Listing[] | null> {
  try {
    const { data, error } = await supabase
      .from('listings')
      .select(LISTING_COLUMNS)
      .eq('business_id', business)
      .order('created_at');
    if (error) throw error;
    return data as Listing[];
  } catch (error) {
    console.warn('Could not load the listings', error);
    return null;
  }
}

export async function saveListing(business: string, { id, ...values }: Listing): Promise<boolean> {
  try {
    if (values.photo?.startsWith('data:')) {
      values.photo = await uploadPartnerPhoto(await myId(), values.photo.split(',')[1]);
    }
    const { error } = id
      ? await supabase.from('listings').update(values).eq('id', id)
      : await supabase.from('listings').insert({ ...values, business_id: business });
    if (error) throw error;
    return true;
  } catch (error) {
    console.warn('Could not save the listing', error);
    return false;
  }
}

export async function removeListing(id: string): Promise<boolean> {
  const { error } = await supabase.from('listings').delete().eq('id', id);
  if (error) console.warn('Could not remove the listing', error);
  return !error;
}
