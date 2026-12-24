import { myId, run, type Member, type Outcome } from './account';
import { removePhoto, uploadPartnerPhoto } from './photos';
import { supabase } from './supabase';

/** `photos` are the addresses to keep, in order; `add` are new pictures as base64. At most 6 together. */
export function savePhotos(business: string, photos: string[], add: string[]): Promise<Outcome> {
  return run(async () => {
    const user = await myId();
    const added = await Promise.all(add.map((photo) => uploadPartnerPhoto(user, photo)));
    return supabase.rpc('set_business_photos', { p_id: business, p_photos: [...photos, ...added] });
  });
}

export function saveLogo(business: string, photo: string): Promise<Outcome> {
  return run(async () => {
    const url = await uploadPartnerPhoto(await myId(), photo);
    return supabase.rpc('set_business_logo', { p_id: business, p_url: url });
  });
}

/** The whole team, in order; a new photo arrives as a data: URL. `gone` is a photo that is no longer shown. */
export function saveTeam(business: string, team: Member[], gone: string | null): Promise<Outcome> {
  return run(async () => {
    const user = await myId();
    const saved = await Promise.all(
      team.map(async (member) =>
        member.photo?.startsWith('data:')
          ? { ...member, photo: await uploadPartnerPhoto(user, member.photo.split(',')[1]) }
          : member,
      ),
    );
    const result = await supabase.rpc('set_business_team', { p_id: business, p_team: saved });
    if (!result.error && gone) await removePhoto(gone);
    return result;
  });
}

/** Closes a business to new bookings, or opens it again. */
export function pauseBusiness(business: string, paused: boolean): Promise<Outcome> {
  return run(async () => supabase.rpc('set_business_paused', { p_id: business, p_paused: paused }));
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
  const sales: Sale[] = [];
  const page = 1000; // the server returns no more at a time, and a year can hold more
  for (;;) {
    const { data, error } = await supabase
      .rpc('my_sales')
      .order('sold_on', { ascending: false })
      .order('id')
      .range(sales.length, sales.length + page - 1);
    if (error) console.warn('Could not load the sales', error);
    const rows = (data as Sale[] | null) ?? [];
    sales.push(...rows);
    if (rows.length < page) return sales;
  }
}
