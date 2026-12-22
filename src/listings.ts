import { supabase } from './supabase';

/** Something a business sells. A course is sold whole; an online program is paid by the month. */
export type Listing = {
  id: string | null;
  kind: 'session' | 'pass' | 'membership' | 'course' | 'online';
  name: string;
  price_agorot: number;
  sessions: number | null;
  months: number | null;
  group_size: number | null;
  /** Price of a single paid trial session, if the coach offers one. */
  trial_agorot: number | null;
  /** Where an online program runs, such as TrainingPeaks. */
  platform: string | null;
};

const COLUMNS = 'id, kind, name, price_agorot, sessions, months, group_size, trial_agorot, platform';

async function myBusiness(): Promise<string> {
  const { data: auth } = await supabase.auth.getSession();
  const { data, error } = await supabase
    .from('businesses')
    .select('id')
    .eq('owner_id', auth.session?.user.id ?? '')
    .limit(1)
    .single();
  if (error) throw error;
  return data.id;
}

/** null when they could not be loaded. */
export async function loadListings(): Promise<Listing[] | null> {
  try {
    const { data, error } = await supabase
      .from('listings')
      .select(COLUMNS)
      .eq('business_id', await myBusiness())
      .order('created_at');
    if (error) throw error;
    return data as Listing[];
  } catch (error) {
    console.warn('Could not load the listings', error);
    return null;
  }
}

export async function saveListing({ id, ...values }: Listing): Promise<boolean> {
  try {
    const { error } = id
      ? await supabase.from('listings').update(values).eq('id', id)
      : await supabase.from('listings').insert({ ...values, business_id: await myBusiness() });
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
