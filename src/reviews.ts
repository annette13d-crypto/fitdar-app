import { run, type Outcome } from './account';
import { supabase } from './supabase';

export type Review = {
  id: string;
  /** First name and an initial; null when the account is gone. */
  author: string | null;
  stars: number;
  body: string | null;
  created_at: string;
  mine: boolean;
  /** Their booking was cancelled by the business. */
  withdrawn: boolean;
};

/** null when they could not be loaded. */
export async function loadReviews(business: string): Promise<Review[] | null> {
  const { data, error } = await supabase.rpc('load_reviews', { p_business: business });
  if (error) console.warn('Could not load the reviews', error);
  return data as Review[] | null;
}

/** One review per person and business; writing again replaces it. */
export function saveReview(business: string, stars: number, body: string): Promise<Outcome> {
  return run(async () => supabase.rpc('save_review', { p_business: business, p_stars: stars, p_body: body }));
}

export function removeReview(business: string): Promise<Outcome> {
  return run(async () => supabase.rpc('remove_review', { p_business: business }));
}
