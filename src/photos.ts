import { supabase } from './supabase';

/** A JPEG that arrived from the screens as base64. */
export const bytes = (photo: string) => Uint8Array.from(atob(photo), (c) => c.charCodeAt(0)).buffer;

const folder = (user: string) => `partners/${user}`;

/** Uploads a picture of a business, a service or a member of the team and returns its public address. */
export async function uploadPartnerPhoto(user: string, photo: string): Promise<string> {
  const bucket = supabase.storage.from('photos');
  const path = `${folder(user)}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.jpg`;
  const { error } = await bucket.upload(path, bytes(photo), { contentType: 'image/jpeg' });
  if (error) throw error;
  return bucket.getPublicUrl(path).data.publicUrl;
}

/** Deletes the file behind a public address. The page no longer shows it, so a failure is only logged. */
export async function removePhoto(url: string): Promise<void> {
  const path = url.split('/object/public/photos/')[1];
  if (!path) return;
  const { error } = await supabase.storage.from('photos').remove([path]);
  if (error) console.warn('Could not delete the photo', error);
}

/** A certificate or a business paper, as base64. Kept in a private bucket; returns its path there. */
export async function uploadPaper(user: string, file: { data: string; ext: 'jpg' | 'pdf' }): Promise<string> {
  const path = `${user}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${file.ext}`;
  const contentType = file.ext === 'pdf' ? 'application/pdf' : 'image/jpeg';
  const { error } = await supabase.storage.from('papers').upload(path, bytes(file.data), { contentType });
  if (error) throw error;
  return path;
}

/** An address that opens the paper for five minutes, or null when this person may not see it. */
export async function paperAddress(path: string): Promise<string | null> {
  const { data, error } = await supabase.storage.from('papers').createSignedUrl(path, 5 * 60);
  if (error) console.warn('Could not open the paper', error);
  return data?.signedUrl ?? null;
}

/** Only after nothing points at them any more: the database keeps a paper that is in use. A failure is only logged. */
export async function removePapers(paths: string[]): Promise<void> {
  if (!paths.length) return;
  const { error } = await supabase.storage.from('papers').remove(paths);
  if (error) console.warn('Could not delete the papers', error);
}

/** Everything a partner uploaded: public pictures and private papers. */
export async function removePartnerFiles(user: string): Promise<void> {
  await Promise.all([emptyFolder('photos', folder(user)), emptyFolder('papers', user)]);
}

async function emptyFolder(name: string, path: string): Promise<void> {
  const bucket = supabase.storage.from(name);
  const { data, error } = await bucket.list(path, { limit: 1000 });
  if (error) throw error;
  if (!data.length) return;
  const removed = await bucket.remove(data.map((file) => `${path}/${file.name}`));
  if (removed.error) throw removed.error;
}
