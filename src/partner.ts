import { myId, run, type Outcome } from './account';
import { uploadPartnerPhoto } from './photos';
import { supabase } from './supabase';

/** `photos` are the addresses to keep, in order; `add` are new pictures as base64. At most 6 together. */
export function savePhotos(business: string, photos: string[], add: string[]): Promise<Outcome> {
  return run(async () => {
    const user = await myId();
    const added = await Promise.all(add.map((photo) => uploadPartnerPhoto(user, photo)));
    return supabase.rpc('set_business_photos', { p_id: business, p_photos: [...photos, ...added] });
  });
}

export function addCertificate(business: string, name: string, photo: string): Promise<Outcome> {
  return run(async () => {
    const url = await uploadPartnerPhoto(await myId(), photo);
    return supabase.rpc('add_certificate', { p_business: business, p_name: name, p_url: url });
  });
}

export function removeCertificate(id: string): Promise<Outcome> {
  return run(async () => supabase.rpc('remove_certificate', { p_id: id }));
}

/** Staff only; the database refuses anyone else. */
export function verifyCertificate(id: string): Promise<Outcome> {
  return run(async () =>
    supabase.from('certificates').update({ verified_at: new Date().toISOString() }).eq('id', id).select('id').single(),
  );
}

/** Sends one's own business for approval. The database refuses it while something is missing. */
export function submitBusiness(): Promise<Outcome> {
  return run(async () => supabase.rpc('submit_business'));
}

/** Staff only: publish it, or send it back with what to fix. */
export function reviewBusiness(id: string, ok: boolean, note: string): Promise<Outcome> {
  return run(async () => supabase.rpc('review_business', { p_id: id, p_ok: ok, p_note: note || null }));
}

export type Sale = {
  id: string;
  sold_on: string;
  item: string | null;
  kind: string;
  customer: string | null;
  amount_agorot: number;
  commission_agorot: number;
  vat_agorot: number;
  collected: boolean;
};

export async function loadSales(): Promise<Sale[]> {
  const { data, error } = await supabase.rpc('my_sales');
  if (error) console.warn('Could not load the sales', error);
  return (data as Sale[] | null) ?? [];
}
