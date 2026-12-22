import { BUSINESS_COLUMNS, reasonOf, type Business, type Outcome } from './account';
import { LISTING_COLUMNS, type Listing } from './listings';
import { find, type Point } from './location';
import { supabase } from './supabase';

/** A business as the search and the map show it. */
export type Place = Business & { id: string; lat: number | null; lng: number | null; listings: Listing[] };

/** Published businesses, and for our own staff also those waiting for approval. null when they could not be loaded. */
export async function loadPlaces(): Promise<Place[] | null> {
  const { data, error } = await supabase
    .from('businesses')
    .select(`${BUSINESS_COLUMNS}, lat, lng, listings (${LISTING_COLUMNS})`)
    .order('created_at', { ascending: false })
    .limit(1000);
  if (error) console.warn('Could not load the places', error);
  return data as Place[] | null;
}

export type SavedBusiness = { outcome: Outcome; id: string | null };

/** The map position comes from the address. A trainer without one is shown at their city. */
export async function saveBusiness(business: Business): Promise<SavedBusiness> {
  try {
    const { id, published, ...values } = business;
    const point: Point | null = await find([values.address, values.city].filter(Boolean).join(', '));
    if (!point) return { outcome: { status: 'error', reason: 'address_not_found' }, id };
    const { data, error } = await supabase.rpc('save_business', { p_id: id, p: { ...values, ...point } });
    if (error) throw error;
    return { outcome: { status: 'ok' }, id: data as string };
  } catch (error) {
    console.warn('Could not save the business', error);
    return { outcome: { status: 'error', reason: reasonOf(error) }, id: business.id };
  }
}

/** Staff only; the database refuses anyone else. */
export async function publishBusiness(id: string, published: boolean): Promise<boolean> {
  const { data, error } = await supabase.from('businesses').update({ published }).eq('id', id).select('id');
  if (error) console.warn('Could not change what is public', error);
  return !error && data.length === 1;
}
