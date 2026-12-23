import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { SUPABASE_URL, supabase } from './supabase';

/** Keyed by language: he, ar, ru, en. */
export type Texts = Record<string, string>;
export type News = { id: string; title: Texts; body: Texts; created_at: string };

export type NotificationsState = {
  on: boolean;
  /** The phone may show notifications from Fitdar. Bookings need only this; news and deals also need `on`. */
  allowed: boolean;
  /** Switched off for Fitdar in the phone's settings: only the person can change it there. */
  denied: boolean;
  /** Fitdar has already asked on this phone whether to send news. */
  asked: boolean;
  /** null when the list could not be loaded. */
  news: News[] | null;
  /** When the person last opened the list. */
  seen: string | null;
};
export type SendResult = { ok: true; push: boolean; phones: number; failed?: number } | { ok: false };

// The account that switched news and deals on. Notifications never start without that choice.
const ON_KEY = 'fitdar.notifications';
const ASKED_KEY = 'fitdar.notifications.asked';
const SEEN_KEY = 'fitdar.news.seen';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const allowed = (p: Notifications.NotificationPermissionsStatus) =>
  p.granted || p.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;

async function userId(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id ?? null;
}

async function phoneToken(): Promise<string> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('news', {
      name: 'Fitdar',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  return String((await Notifications.getDevicePushTokenAsync()).data);
}

/** `news`: also for news and deals, and not only for this person's bookings. */
async function register(lang: string, news: boolean): Promise<void> {
  const { error } = await supabase.rpc(news ? 'register_push' : 'register_phone', {
    p_token: await phoneToken(),
    p_platform: Platform.OS,
    p_lang: lang,
  });
  if (error) throw error;
}

export async function turnOn(lang: string): Promise<'on' | 'denied' | 'error'> {
  try {
    const id = await userId();
    if (!id) return 'error';
    if (!allowed(await Notifications.requestPermissionsAsync())) return 'denied';
    await register(lang, true);
    await AsyncStorage.setItem(ON_KEY, id);
    return 'on';
  } catch (error) {
    console.warn('Notifications were not switched on', error);
    return 'error';
  }
}

/** Asks for permission the first time a booking makes it useful. News and deals stay as they were. */
export async function allowBookings(lang: string): Promise<void> {
  try {
    if (allowed(await Notifications.requestPermissionsAsync())) await refresh(lang);
  } catch (error) {
    console.warn('Notifications were not allowed', error);
  }
}

/** Stops news and deals. Bookings still notify. */
export async function turnOff(lang: string): Promise<boolean> {
  try {
    if (allowed(await Notifications.getPermissionsAsync())) await register(lang, false);
    await AsyncStorage.removeItem(ON_KEY);
    return true;
  } catch (error) {
    console.warn('News was not switched off', error);
    return false;
  }
}

/** Before signing out, so the next person on this phone gets nothing meant for this one. */
export async function forgetPhone(): Promise<boolean> {
  try {
    if (allowed(await Notifications.getPermissionsAsync())) {
      const { error } = await supabase.rpc('unregister_push', { p_token: await phoneToken() });
      if (error) throw error;
    }
    await AsyncStorage.removeItem(ON_KEY);
    return true;
  } catch (error) {
    console.warn('Notifications were not switched off', error);
    return false;
  }
}

/** Phones change their token now and then, and people change language: tell the server again. */
export async function refresh(lang: string): Promise<void> {
  try {
    const id = await userId();
    if (!id || !allowed(await Notifications.getPermissionsAsync())) return;
    await register(lang, (await AsyncStorage.getItem(ON_KEY)) === id);
  } catch (error) {
    console.warn('Notifications were not refreshed', error);
  }
}

export async function readState(): Promise<NotificationsState> {
  const id = await userId();
  const [permission, on, asked, seen, news] = await Promise.all([
    Notifications.getPermissionsAsync(),
    AsyncStorage.getItem(ON_KEY),
    AsyncStorage.getItem(ASKED_KEY),
    AsyncStorage.getItem(SEEN_KEY),
    id
      ? supabase.from('announcements').select('id, title, body, created_at').order('created_at', { ascending: false }).limit(30)
      : { data: [], error: null },
  ]);
  if (news.error) console.warn('News did not load', news.error);
  return {
    on: allowed(permission) && !!id && on === id,
    allowed: allowed(permission),
    denied: !allowed(permission) && !permission.canAskAgain,
    asked: asked === id,
    news: news.error ? null : (news.data as News[]),
    seen,
  };
}

export async function markAsked(): Promise<void> {
  const id = await userId();
  if (id) await AsyncStorage.setItem(ASKED_KEY, id);
}
export const markSeen = (at: string) => AsyncStorage.setItem(SEEN_KEY, at);

/** Our owner and admins only; the server checks. */
export async function sendNews(title: Texts, body: Texts): Promise<SendResult> {
  try {
    const { data } = await supabase.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/notify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session?.access_token ?? ''}` },
      body: JSON.stringify({ title, body }),
    });
    if (!res.ok) throw new Error(`Sending returned ${res.status}`);
    return (await res.json()) as SendResult;
  } catch (error) {
    console.warn('The message was not sent', error);
    return { ok: false };
  }
}

/** The booking a notification is about, or null for news. */
export type Tapped = { booking: string; side: string } | null;

function tapped({ notification }: Notifications.NotificationResponse): Tapped {
  // What our server sends beside the text arrives in the trigger on an iPhone.
  const { trigger, content } = notification.request;
  const payload = (trigger && 'payload' in trigger ? trigger.payload : null) ?? content.data;
  return typeof payload?.booking === 'string' ? { booking: payload.booking, side: String(payload.side) } : null;
}

/** Calls back when someone taps one of our notifications, also when that tap opened the app. */
export function onTap(open: (about: Tapped) => void): () => void {
  const last = Notifications.getLastNotificationResponse();
  if (last) {
    Notifications.clearLastNotificationResponse();
    open(tapped(last));
  }
  const listener = Notifications.addNotificationResponseReceivedListener((response) => {
    Notifications.clearLastNotificationResponse();
    open(tapped(response));
  });
  return () => listener.remove();
}

/** Calls back when a notification arrives while the app is open. */
export function onArrive(arrived: () => void): () => void {
  const listener = Notifications.addNotificationReceivedListener(arrived);
  return () => listener.remove();
}
