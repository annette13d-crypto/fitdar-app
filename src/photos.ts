import { supabase } from './supabase';

/** A JPEG that arrived from the screens as base64. */
export const bytes = (photo: string) => Uint8Array.from(atob(photo), (c) => c.charCodeAt(0)).buffer;

const folder = (user: string) => `partners/${user}`;

/** Uploads a picture of a business, a service or a certificate and returns its public address. */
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

export async function removePartnerPhotos(user: string): Promise<void> {
  const bucket = supabase.storage.from('photos');
  const { data, error } = await bucket.list(folder(user), { limit: 1000 });
  if (error) throw error;
  if (!data.length) return;
  const removed = await bucket.remove(data.map((file) => `${folder(user)}/${file.name}`));
  if (removed.error) throw removed.error;
}
