import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type User } from '@supabase/supabase-js';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Crypto from 'expo-crypto';
import * as WebBrowser from 'expo-web-browser';
import { AppState } from 'react-native';

// Both values are public by design: access is controlled by the database rules.
const SUPABASE_URL = 'https://rbnjexnzefwlpkawwstj.supabase.co';
const SUPABASE_KEY = 'sb_publishable_2FLrQsImwwWhf4LYkxTXww_CDiNnX_x';

// Must be listed under Authentication > URL Configuration > Redirect URLs in Supabase.
const REDIRECT_URL = 'fitdar://auth';

export type Provider = 'apple' | 'google';

/** What the screens need to know about the signed-in person. */
export type AppUser = { name: string; email: string; onboarded: boolean };

/** App language and the languages the person speaks (he, ar, ru, en). */
export type Prefs = { ui: string; languages: string[]; chosen: boolean };

const PREFS_KEY = 'fitdar-prefs';

export type SignInResult =
  | { status: 'ok'; user: AppUser }
  | { status: 'cancelled' }
  | { status: 'error'; reason: 'not_enabled' | 'network' | 'unknown' };

// React Native has no Web Crypto. Supabase needs it for a secure (PKCE) Google sign-in.
const scope = globalThis as unknown as { crypto?: Record<string, unknown> };
scope.crypto ??= {};
scope.crypto.getRandomValues ??= Crypto.getRandomValues;
scope.crypto.subtle ??= {
  digest: (_algorithm: string, data: BufferSource) =>
    Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, data),
};

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    flowType: 'pkce',
  },
});

AppState.addEventListener('change', (state) => {
  if (state === 'active') supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});

function toAppUser(user: User): AppUser {
  const meta = user.user_metadata;
  return {
    name: String(meta.full_name ?? meta.name ?? '').trim(),
    email: user.email ?? '',
    onboarded: meta.onboarded === true,
  };
}

async function isEnabled(provider: Provider): Promise<boolean> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_KEY } });
  if (!res.ok) throw new Error(`Auth settings returned ${res.status}`);
  const settings = (await res.json()) as { external: Record<Provider, boolean> };
  return settings.external[provider];
}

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
  const name = [credential.fullName?.givenName, credential.fullName?.familyName].filter(Boolean).join(' ');
  if (!name) return { status: 'ok', user: toAppUser(data.user) };
  const [updated, profile] = await Promise.all([
    supabase.auth.updateUser({ data: { full_name: name } }),
    supabase.from('profiles').update({ full_name: name }).eq('id', data.user.id),
  ]);
  if (updated.error) console.warn('Could not save the Apple name', updated.error);
  if (profile.error) console.warn('Could not save the profile name', profile.error);
  return { status: 'ok', user: { ...toAppUser(data.user), name } };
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

  const params = new URL(result.url).searchParams;
  if (params.get('error') === 'access_denied') return { status: 'cancelled' };
  const code = params.get('code');
  if (!code) throw new Error(params.get('error_description') ?? 'Google returned no code');

  const session = await supabase.auth.exchangeCodeForSession(code);
  if (session.error) throw session.error;
  return { status: 'ok', user: toAppUser(session.data.user) };
}

export async function signIn(provider: Provider): Promise<SignInResult> {
  try {
    if (!(await isEnabled(provider))) return { status: 'error', reason: 'not_enabled' };
    return await (provider === 'apple' ? signInWithApple() : signInWithGoogle());
  } catch (error) {
    if ((error as { code?: string }).code === 'ERR_REQUEST_CANCELED') return { status: 'cancelled' };
    console.warn(`Sign-in with ${provider} failed`, error);
    const offline = error instanceof TypeError || (error as Error).name === 'AuthRetryableFetchError';
    return { status: 'error', reason: offline ? 'network' : 'unknown' };
  }
}

/** The person who is still signed in from last time, if any. */
export async function currentUser(): Promise<AppUser | null> {
  const { data } = await supabase.auth.getSession();
  return data.session ? toAppUser(data.session.user) : null;
}

export async function markOnboarded(): Promise<void> {
  const { error } = await supabase.auth.updateUser({ data: { onboarded: true } });
  if (error) console.warn('Could not save onboarding', error);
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
}
