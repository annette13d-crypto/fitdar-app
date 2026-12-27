import { myId, run, type Member, type Outcome, type PaperKind } from './account';
import { removePapers, removePhoto, uploadPaper, uploadPartnerPhoto } from './photos';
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

/** A picked certificate or business paper. `data` is base64. */
export type NewPaper = {
  kind: PaperKind;
  member: string | null;
  name: string;
  shown: boolean;
  data: string;
  ext: 'jpg' | 'pdf';
};

async function sendPaper(user: string, business: string, paper: NewPaper) {
  const path = await uploadPaper(user, paper);
  const { kind, member, name, shown } = paper;
  const result = await supabase.rpc('add_certificate', {
    p_business: business, p_kind: kind, p_member: member, p_name: name, p_path: path, p_shown: shown,
  });
  if (result.error) await removePapers([path]);
  return { ...result, path };
}

/**
 * The whole team, in order; a new photo arrives as a data: URL. `gone` is a photo that is no longer shown.
 * `paper` is a new certificate of someone in this team, and `goneFiles` those of someone who left it.
 */
export function saveTeam(
  business: string,
  team: Member[],
  gone: string | null,
  paper: NewPaper | null,
  goneFiles: string[],
): Promise<Outcome> {
  return run(async () => {
    const user = await myId();
    const saved = await Promise.all(
      team.map(async (member) =>
        member.photo?.startsWith('data:')
          ? { ...member, photo: await uploadPartnerPhoto(user, member.photo.split(',')[1]) }
          : member,
      ),
    );
    // The certificate goes first: a public business may not have a coach without one, not even for a moment.
    const sent = paper && (await sendPaper(user, business, paper));
    if (sent?.error) return sent;
    const result = await supabase.rpc('set_business_team', { p_id: business, p_team: saved });
    if (result.error) {
      if (sent) {
        const undone = await supabase.rpc('remove_certificate', { p_id: sent.data });
        if (!undone.error) await removePapers([sent.path]);
      }
      return result;
    }
    if (gone) await removePhoto(gone);
    await removePapers(goneFiles);
    return result;
  });
}

/** Closes a business to new bookings, or opens it again. */
export function pauseBusiness(business: string, paused: boolean): Promise<Outcome> {
  return run(async () => supabase.rpc('set_business_paused', { p_id: business, p_paused: paused }));
}

export function addCertificate(business: string, paper: NewPaper): Promise<Outcome> {
  return run(async () => sendPaper(await myId(), business, paper));
}

export function removeCertificate(id: string, path: string | null): Promise<Outcome> {
  return run(async () => {
    const result = await supabase.rpc('remove_certificate', { p_id: id });
    if (!result.error && path) await removePapers([path]);
    return result;
  });
}

/** Whether trainees can open a coach's certificate. We see it either way. */
export function showCertificate(id: string, shown: boolean): Promise<Outcome> {
  return run(async () => supabase.rpc('show_certificate', { p_id: id, p_shown: shown }));
}

/** Staff only; the database refuses anyone else. */
export function verifyCertificate(id: string): Promise<Outcome> {
  return run(async () =>
    supabase.from('certificates').update({ verified_at: new Date().toISOString() }).eq('id', id).select('id').single(),
  );
}

/** What makes a business special, its rules, and what only we know about it. Only the parts that are sent are saved. */
export type Facts = {
  niches?: string[];
  /** Answers by question, see prototype/partner-form.js. */
  facts?: Record<string, string | number | string[]>;
  rules?: string;
  nonprofit?: boolean;
  email?: string;
  owner?: string;
  reg?: string;
};

export function saveFacts(business: string, facts: Facts): Promise<Outcome> {
  return run(async () => supabase.rpc('save_business_facts', { p_id: business, p: facts }));
}

/** The owner's signature under the declarations of partner-form.js. The database keeps who, what and when. */
export function signDeclarations(business: string, version: string, items: string[], name: string): Promise<Outcome> {
  return run(async () =>
    supabase.rpc('sign_declarations', { p_id: business, p_version: version, p_items: items, p_name: name }),
  );
}

/** Sends one's own business for approval. The database refuses it while something is missing, except papers and team profiles. */
export function submitBusiness(): Promise<Outcome> {
  return run(async () => {
    const result = await supabase.rpc('submit_business');
    // Our phones get a notification. The business is already sent, so a failure here is not the partner's problem.
    if (!result.error) {
      const told = await supabase.functions.invoke('partner-apply', { body: { action: 'sent' } });
      if (told.error) console.warn('Could not notify the team', told.error);
    }
    return result;
  });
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
