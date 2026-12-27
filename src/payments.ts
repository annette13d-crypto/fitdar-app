import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as WebBrowser from 'expo-web-browser';

import { supabase } from './supabase';

export type Card = {
  id: string;
  brand: string;
  last4: string;
  exp_month: number;
  exp_year: number;
  is_default: boolean;
};

export type Invoice = {
  id: string;
  number: string;
  issued_at: string;
  seller: string;
  description: string;
  amount_agorot: number;
  card_last4: string | null;
  status: 'paid' | 'refunded';
  buyer_name: string;
  pdf_url: string | null;
};

/** null when it could not be loaded. */
export type Payments = { cards: Card[]; invoices: Invoice[] } | null;

export async function loadPayments(): Promise<Payments> {
  const [cards, invoices] = await Promise.all([
    supabase
      .from('payment_methods')
      .select('id, brand, last4, exp_month, exp_year, is_default')
      .order('created_at'),
    supabase
      .from('invoices')
      .select('id, number, issued_at, seller, description, amount_agorot, card_last4, status, buyer_name, pdf_url')
      .order('issued_at', { ascending: false }),
  ]);
  if (cards.error || invoices.error) {
    console.warn('Could not load payments', cards.error ?? invoices.error);
    return null;
  }
  return { cards: cards.data, invoices: invoices.data as Invoice[] };
}

export type Credit = {
  amount_agorot: number;
  reason: 'purchase' | 'refund' | 'used' | 'friend' | 'gift';
  created_at: string;
};

/** What came back from purchases and what was used. Only the server writes these. `open`: paying in the app works already. */
export async function loadCredits(): Promise<{ credits: Credit[]; open: boolean }> {
  const [{ data, error }, open] = await Promise.all([
    supabase.from('credits').select('amount_agorot, reason, created_at').order('created_at', { ascending: false }),
    supabase.rpc('payments_open'),
  ]);
  if (error) console.warn('Could not load the credits', error);
  return { credits: (data as Credit[] | null) ?? [], open: open.data === true };
}

export async function removeCard(id: string): Promise<boolean> {
  const { error } = await supabase.from('payment_methods').delete().eq('id', id);
  if (error) console.warn('Could not remove the card', error);
  return !error;
}

export async function setDefaultCard(id: string): Promise<boolean> {
  const { error } = await supabase.rpc('set_default_card', { p_id: id });
  if (error) console.warn('Could not change the default card', error);
  return !error;
}

/** Invoices are issued by Grow. Opens the share sheet with the PDF, to save, print or send. */
export async function shareInvoice({ number, url }: { number: string; url: string }): Promise<boolean> {
  try {
    const target = new File(Paths.cache, `Fitdar-${number.replace(/[^\w-]/g, '-')}.pdf`);
    if (target.exists) target.delete();
    await File.downloadFileAsync(url, target);
    if (!(await target.text()).startsWith('%PDF')) {
      // The link leads to a page that shows the invoice, not to the file itself.
      await WebBrowser.openBrowserAsync(url);
      return true;
    }
    await Sharing.shareAsync(target.uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf' });
    return true;
  } catch (error) {
    console.warn('Could not download the invoice', error);
    return false;
  }
}
