import { BUSINESS_COLUMNS, reasonOf, type Business, type Outcome, type SavedBusiness } from './account';
import { LISTING_COLUMNS, type Listing } from './listings';
import { find, type Point } from './location';
import { supabase } from './supabase';

/** A business as the search and the map show it. */
export type Place = SavedBusiness & { listings: Listing[] };

/** Published businesses, and for our own staff also those waiting for approval. null when they could not be loaded. */
export async function loadPlaces(): Promise<Place[] | null> {
  const { data, error } = await supabase
    .from('businesses')
    .select(`${BUSINESS_COLUMNS}, listings (${LISTING_COLUMNS})`)
    .order('created_at', { ascending: false })
    .limit(1000);
  if (error) console.warn('Could not load the places', error);
  return data as unknown as Place[] | null;
}

export type SaveResult = { outcome: Outcome; id: string | null };

/** Where the address is, or null when only its town was found: a pin in the middle of town helps nobody. */
async function findAddress(address: string | null, city: string): Promise<Point | null> {
  if (!address) return find(city);
  const [exact, town] = await Promise.all([find(`${address}, ${city}`), find(city)]);
  return exact && town && exact.lat === town.lat && exact.lng === town.lng ? null : exact;
}

/** `point` is the known position: an unchanged address, or the spot where the partner stood. Otherwise the address is looked up. */
export async function saveBusiness({ id, ...values }: Business, point: Point | null): Promise<SaveResult> {
  try {
    const at = point ?? (await findAddress(values.address, values.city));
    if (!at) return { outcome: { status: 'error', reason: 'address_not_found' }, id };
    const { data, error } = await supabase.rpc('save_business', { p_id: id, p: { ...values, ...at } });
    if (error) throw error;
    return { outcome: { status: 'ok' }, id: data as string };
  } catch (error) {
    console.warn('Could not save the business', error);
    return { outcome: { status: 'error', reason: reasonOf(error) }, id };
  }
}

/** Staff only; the database refuses anyone else. */
export async function publishBusiness(id: string, published: boolean): Promise<boolean> {
  const { data, error } = await supabase.from('businesses').update({ published }).eq('id', id).select('id');
  if (error) console.warn('Could not change what is public', error);
  return !error && data.length === 1;
}
