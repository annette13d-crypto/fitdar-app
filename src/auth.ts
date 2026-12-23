import AsyncStorage from '@react-native-async-storage/async-storage';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Crypto from 'expo-crypto';
import * as WebBrowser from 'expo-web-browser';

import { forgetCachedUser, loadUser, reasonOf, type AppUser } from './account';
import { isEnabled, supabase } from './supabase';

// Must be listed under Authentication > URL Configuration > Redirect URLs in Supabase.
const REDIRECT_URL = 'fitdar://auth';

export type Provider = 'apple' | 'google';

/** App language, the languages the person speaks (he, ar, ru, en), which side of the app they use, saved places. */
export type Prefs = {
  ui: string;
  languages: string[];
  chosen: boolean;
  role?: 't' | 'p';
  saved?: string[];
  /** Badges already earned (ids from prototype/app.js). */
  badges?: string[];
};

const PREFS_KEY = 'fitdar-prefs';

export type SignInResult =
  | { status: 'ok'; user: AppUser }
  | { status: 'cancelled' }
  /** An email with a link is on its way. */
  | { status: 'check_email' }
  /** An email with a sign-in code is on its way. */
  | { status: 'code_sent' }
  /** Opened from a "forgot password" email: signed in, and a new password is needed. */
  | { status: 'new_password'; user: AppUser }
  | { status: 'error'; reason: string };

async function signInWithApple(): Promise<SignInResult> {
  const nonce = Crypto.randomUUID();
  const credential = await AppleAuthentication.signInAsync({
    requestedScopes: [
      AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
      AppleAuthentication.AppleAuthenticationScope.EMAIL,
    ],
    nonce: await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, nonce),
  });
  if (!credential.identityToken) throw new Error('Apple returned no identity token');

  const { data, error } = await supabase.auth.signInWithIdToken({
    provider: 'apple',
    token: credential.identityToken,
    nonce,
  });
  if (error) throw error;

  // Apple shares the name only the first time someone signs in, so keep it now.
  const first = credential.fullName?.givenName;
  const last = credential.fullName?.familyName;
  if (first || last) {
    const saved = await supabase
      .from('profiles')
      .update({ first_name: first, last_name: last, full_name: [first, last].filter(Boolean).join(' ') })
      .eq('id', data.user.id);
    if (saved.error) console.warn('Could not save the Apple name', saved.error);
  }
  return { status: 'ok', user: await loadUser(data.user) };
}

async function signInWithGoogle(): Promise<SignInResult> {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: REDIRECT_URL,
      skipBrowserRedirect: true,
      queryParams: { prompt: 'select_account' },
    },
  });
  if (error) throw error;

  const result = await WebBrowser.openAuthSessionAsync(data.url, REDIRECT_URL);
  if (result.type !== 'success') return { status: 'cancelled' };
  return finishFromLink(result.url);
}

/** Google and the links in our emails all come back to the app as fitdar://auth?code=… */
async function finishFromLink(url: string): Promise<SignInResult> {
  const params = new URL(url.replace('#', url.includes('?') ? '&' : '?')).searchParams;
  if (params.get('error') === 'access_denied' && !params.get('error_code')) return { status: 'cancelled' };
  const code = params.get('code');
  if (!code) return { status: 'error', reason: params.get('error_code') ?? 'unknown' };

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) throw error;
  const user = await loadUser(data.user);
  const { redirectType } = data as { redirectType?: string | null };
  return { status: redirectType === 'recovery' ? 'new_password' : 'ok', user };
}

async function attempt(action: () => Promise<SignInResult>): Promise<SignInResult> {
  try {
    return await action();
  } catch (error) {
    if ((error as { code?: string }).code === 'ERR_REQUEST_CANCELED') return { status: 'cancelled' };
    console.warn('Sign-in failed', error);
    return { status: 'error', reason: reasonOf(error) };
  }
}

export function signIn(provider: Provider): Promise<SignInResult> {
  return attempt(async () => {
    if (!(await isEnabled(provider))) return { status: 'error', reason: 'not_enabled' };
    return provider === 'apple' ? signInWithApple() : signInWithGoogle();
  });
}

/**
 * Signs in or signs up: a new address gets a new account once the code is confirmed.
 * The email may hold a link instead of a code, or both; the link comes back through openLink().
 */
export function sendCode(email: string): Promise<SignInResult> {
  return attempt(async () => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: REDIRECT_URL, data: { terms_accepted_at: new Date().toISOString() } },
    });
    if (error) throw error;
    return { status: 'code_sent' };
  });
}

export function confirmCode(email: string, token: string): Promise<SignInResult> {
  return attempt(async () => {
    const { data, error } = await supabase.auth.verifyOtp({ email, token, type: 'email' });
    if (error) throw error;
    if (!data.user) throw new Error('The code was accepted without a user');
    return { status: 'ok', user: await loadUser(data.user) };
  });
}

export function isSignInLink(url: string): boolean {
  return url.startsWith(REDIRECT_URL);
}

export async function openLink(url: string): Promise<SignInResult> {
  const result = await attempt(() => finishFromLink(url));
  // Opened twice, too late or on another phone. The address is usually confirmed anyway.
  return result.status === 'error' && result.reason !== 'network' ? { ...result, reason: 'bad_link' } : result;
}

export function signInWithPassword(email: string, password: string): Promise<SignInResult> {
  return attempt(async () => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return { status: 'ok', user: await loadUser(data.user) };
  });
}

export function signUp(email: string, password: string): Promise<SignInResult> {
  return attempt(async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: REDIRECT_URL,
        data: { terms_accepted_at: new Date().toISOString() },
      },
    });
    if (error) throw error;
    // Supabase hides that an address is taken by returning a user without identities.
    if (data.user && !data.user.identities?.length) return { status: 'error', reason: 'user_already_exists' };
    if (data.session && data.user) return { status: 'ok', user: await loadUser(data.user) };
    return { status: 'check_email' };
  });
}

export function sendPasswordLink(email: string): Promise<SignInResult> {
  return attempt(async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: REDIRECT_URL });
    if (error) throw error;
    return { status: 'check_email' };
  });
}

export function setPassword(password: string): Promise<SignInResult> {
  return attempt(async () => {
    const { data, error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    return { status: 'ok', user: await loadUser(data.user) };
  });
}

/** Language choices: the account's copy if there is one, otherwise this phone's. */
export async function loadPrefs(): Promise<Prefs | null> {
  const [{ data }, local] = await Promise.all([supabase.auth.getSession(), AsyncStorage.getItem(PREFS_KEY)]);
  const saved = data.session?.user.user_metadata.prefs as Prefs | undefined;
  return saved ?? (local ? (JSON.parse(local) as Prefs) : null);
}

export async function savePrefs(prefs: Prefs): Promise<void> {
  await AsyncStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  const { data } = await supabase.auth.getSession();
  if (!data.session) return;
  const { error } = await supabase.auth.updateUser({ data: { prefs } });
  if (error) console.warn('Could not save the languages', error);
}

export async function signOut(): Promise<void> {
  // This phone only: other devices stay signed in.
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) console.warn('Sign-out failed', error);
  await forgetCachedUser();
}
