import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { SUPABASE_URL, supabase } from './supabase';

/** Keyed by language: he, ar, ru, en. */
export type Texts = Record<string, string>;
export type News = { id: string; title: Texts; body: Texts; created_at: string };

export type NotificationsState = {
  on: boolean;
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

async function register(lang: string): Promise<void> {
  const { error } = await supabase.rpc('register_push', {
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
    await register(lang);
    await AsyncStorage.setItem(ON_KEY, id);
    return 'on';
  } catch (error) {
    console.warn('Notifications were not switched on', error);
    return 'error';
  }
}

/** Also before signing out, so the next person on this phone gets nothing meant for this one. */
export async function turnOff(): Promise<boolean> {
  try {
    if (!(await AsyncStorage.getItem(ON_KEY))) return true;
    const { error } = await supabase.rpc('unregister_push', { p_token: await phoneToken() });
    if (error) throw error;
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
    if (!id || (await AsyncStorage.getItem(ON_KEY)) !== id) return;
    if (allowed(await Notifications.getPermissionsAsync())) await register(lang);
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

/** Calls back when someone taps one of our notifications, also when that tap opened the app. */
export function onTap(open: () => void): () => void {
  if (Notifications.getLastNotificationResponse()) {
    Notifications.clearLastNotificationResponse();
    open();
  }
  const listener = Notifications.addNotificationResponseReceivedListener(() => {
    Notifications.clearLastNotificationResponse();
    open();
  });
  return () => listener.remove();
}
