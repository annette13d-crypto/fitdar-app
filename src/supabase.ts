import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import * as Crypto from 'expo-crypto';
import { AppState } from 'react-native';

// Both values are public by design: access is controlled by the database rules.
export const SUPABASE_URL = 'https://rbnjexnzefwlpkawwstj.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_2FLrQsImwwWhf4LYkxTXww_CDiNnX_x';

// React Native has no Web Crypto. Supabase needs it for a secure (PKCE) sign-in.
const scope = globalThis as unknown as { crypto?: Record<string, unknown> };
scope.crypto ??= {};
scope.crypto.getRandomValues ??= Crypto.getRandomValues;
scope.crypto.subtle ??= {
  digest: (_algorithm: string, data: BufferSource) =>
    Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, data),
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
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
