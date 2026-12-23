import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import * as WebBrowser from 'expo-web-browser';
import { askForHealth, healthAvailable, healthRecovery, healthSources, healthWorkouts } from './health';
import { supabase } from './supabase';
import type { DirectId, Recovery, SourceId, Workout } from './wearableTypes';

const FUNCTION_URL = 'https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/wearables';
const LINKS_KEY = 'fitdar.wearables';
/** Whether Garmin was linked the last time our server answered. */
const GARMIN_KEY = 'fitdar.wearables.garmin';
const DAY = 24 * 60 * 60 * 1000;

/** What this phone keeps a link for. Garmin's link belongs to the Fitdar account and lives on our server. */
type Links = { apple?: 'health'; strava?: 'direct'; whoop?: 'direct' };
type PhoneLink = keyof Links;

/** 'waiting': Apple Watch only. Allowed, but Apple Health has nothing from it yet. */
type Status = 'off' | 'waiting' | 'on';

export type WearablesState = {
  status: Record<SourceId, Status>;
  /** Sources whose own sign-in is switched on in Supabase. Empty when that could not be checked. */
  direct: Partial<Record<DirectId, boolean>>;
  /** Apple Watch only works with an iPhone. */
  hasApple: boolean;
  workouts: Workout[];
  recovery: Recovery;
  syncedAt: number;
  /** Sources that could not be read just now. */
  failed: SourceId[];
};

/** 'soon': our keys for that brand are not in place yet. 'account': needs a Fitdar account first. */
export type ConnectResult = 'on' | 'waiting' | 'cancelled' | 'soon' | 'account' | 'error';

type Tokens = { access_token: string; refresh_token: string | null; expires_at: number };

type PhoneTokenId = Exclude<DirectId, 'garmin'>;
const tokenKey = (id: PhoneTokenId) => `fitdar.wearables.${id}`;

// The links are kept outside the keychain on purpose: iOS keeps keychain items
// after an app is deleted, and a fresh install must start with nothing connected.
async function readLinks(): Promise<Links> {
  const saved = await AsyncStorage.getItem(LINKS_KEY);
  const links = saved ? (JSON.parse(saved) as Record<string, string>) : {};
  // Up to version 0.2.0 Garmin, Strava and WHOOP could also be linked through Apple Health.
  return {
    apple: links.apple === 'health' ? 'health' : undefined,
    strava: links.strava === 'direct' ? 'direct' : undefined,
    whoop: links.whoop === 'direct' ? 'direct' : undefined,
  };
}
async function setLink(id: PhoneLink, on: boolean) {
  const links: Links = { ...(await readLinks()), [id]: on ? (id === 'apple' ? 'health' : 'direct') : undefined };
  await AsyncStorage.setItem(LINKS_KEY, JSON.stringify(links));
}

let direct: WearablesState['direct'] = {};
async function directEnabled(): Promise<WearablesState['direct']> {
  try {
    const res = await fetch(`${FUNCTION_URL}/status`);
    if (!res.ok) throw new Error(`Status returned ${res.status}`);
    direct = (await res.json()) as WearablesState['direct'];
  } catch (error) {
    console.warn('Could not check direct sign-in', error);
  }
  return direct;
}

/* ---------- direct sign-in ---------- */

class SignedOutError extends Error {}

async function requestTokens(id: PhoneTokenId, body: Record<string, string>): Promise<Tokens> {
  const res = await fetch(`${FUNCTION_URL}/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider: id, ...body }),
  });
  if (res.status === 401) throw new SignedOutError(`${id} rejected the sign-in`);
  if (!res.ok) throw new Error(`${id} token request returned ${res.status}`);
  const tokens = (await res.json()) as Tokens;
  await SecureStore.setItemAsync(tokenKey(id), JSON.stringify(tokens));
  return tokens;
}

async function refreshIfNeeded(id: PhoneTokenId): Promise<string> {
  const saved = await SecureStore.getItemAsync(tokenKey(id));
  if (!saved) throw new SignedOutError(`${id} has no saved sign-in`);
  const tokens = JSON.parse(saved) as Tokens;
  if (tokens.expires_at * 1000 > Date.now() + 5 * 60 * 1000) return tokens.access_token;
  if (!tokens.refresh_token) throw new SignedOutError(`${id} sign-in expired`);
  return (await requestTokens(id, { refresh_token: tokens.refresh_token })).access_token;
}

// Each refresh cancels the previous tokens, so two at once would sign the person out.
const refreshing: Partial<Record<PhoneTokenId, Promise<string>>> = {};
function accessToken(id: PhoneTokenId): Promise<string> {
  refreshing[id] ??= refreshIfNeeded(id).finally(() => delete refreshing[id]);
  return refreshing[id];
}

type SignInAnswer = { code: string; scope: string } | 'cancelled' | 'error';

/** Opens the brand's own sign-in page and waits for its one-time code. */
async function askBrand(id: DirectId, extra = ''): Promise<SignInAnswer> {
  // WHOOP accepts exactly eight characters.
  const state = Crypto.randomUUID().replaceAll('-', '').slice(0, 8);
  const result = await WebBrowser.openAuthSessionAsync(
    `${FUNCTION_URL}/start/${id}?state=${state}${extra}`,
    `fitdar://wearables/${id}`,
  );
  if (result.type !== 'success') return 'cancelled';
  const params = new URL(result.url).searchParams;
  if (params.get('error') === 'access_denied') return 'cancelled';
  const code = params.get('code');
  if (!code || params.get('state') !== state) return 'error';
  return { code, scope: params.get('scope') ?? '' };
}

async function connectWithTokens(id: PhoneTokenId): Promise<ConnectResult> {
  const answer = await askBrand(id);
  if (typeof answer === 'string') return answer;
  // Strava lets people untick the activities box; without it there is nothing to show.
  if (id === 'strava' && !answer.scope.includes('activity:read')) return 'cancelled';
  await requestTokens(id, { code: answer.code });
  await setLink(id, true);
  return 'on';
}

/* ---------- Garmin: through our server, because Garmin sends data instead of answering questions ---------- */

/** null without a Fitdar account. */
async function garminServer(path: string, body?: object): Promise<Response | null> {
  const { data } = await supabase.auth.getSession();
  if (!data.session) return null;
  return fetch(`${FUNCTION_URL}/garmin/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` },
    body: body && JSON.stringify(body),
  });
}

async function connectGarmin(): Promise<ConnectResult> {
  const { data } = await supabase.auth.getSession();
  if (!data.session) return 'account';
  const verifier = (Crypto.randomUUID() + Crypto.randomUUID()).replaceAll('-', '');
  const hash = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, verifier, {
    encoding: Crypto.CryptoEncoding.BASE64,
  });
  const challenge = hash.replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
  const answer = await askBrand('garmin', `&challenge=${challenge}`);
  if (typeof answer === 'string') return answer;
  const res = await garminServer('connect', { code: answer.code, verifier });
  if (res?.ok) return 'on';
  // Signed in to Garmin, but did not agree to share workouts.
  if (res?.status === 403) return 'cancelled';
  throw new Error(`Garmin connect returned ${res?.status}`);
}

type GarminData = {
  linked: boolean;
  workouts: { type: string; start_at: string; minutes: number; km: number | null; heart_rate: number | null }[];
  /** Newest first. */
  days: { day: string; sleep_minutes: number | null; resting_heart_rate: number | null }[];
};
/** null when this account has no Garmin linked. */
async function readGarmin(): Promise<{ workouts: Workout[]; recovery: Recovery } | null> {
  const res = await garminServer('data');
  if (!res) return null;
  if (!res.ok) throw new Error(`Garmin data returned ${res.status}`);
  const { linked, workouts, days } = (await res.json()) as GarminData;
  if (!linked) return null;
  // Garmin dates a night by the morning it ends, so only today's is last night.
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  return {
    workouts: workouts.map((w) => ({
      source: 'garmin',
      sourceName: 'Garmin',
      type: w.type,
      start: Date.parse(w.start_at),
      minutes: w.minutes,
      km: w.km ?? undefined,
      heartRate: w.heart_rate ?? undefined,
    })),
    recovery: {
      sleepMinutes: days.find((d) => d.day === today)?.sleep_minutes ?? undefined,
      restingHeartRate: days.find((d) => d.resting_heart_rate)?.resting_heart_rate ?? undefined,
    },
  };
}

/* ---------- Strava and WHOOP: the phone reads them itself ---------- */

async function get<T>(id: PhoneTokenId, url: string): Promise<T> {
  const res = await fetch(url, { headers: { Authorization: `Bearer ${await accessToken(id)}` } });
  if (res.status === 401) throw new SignedOutError(`${id} access was removed`);
  if (!res.ok) throw new Error(`${id} returned ${res.status}`);
  return (await res.json()) as T;
}

type StravaActivity = {
  sport_type: string;
  start_date: string;
  moving_time: number;
  distance: number;
  average_heartrate?: number;
};
async function readStrava(): Promise<{ workouts: Workout[]; recovery?: Recovery }> {
  const after = Math.floor((Date.now() - 28 * DAY) / 1000);
  const list = await get<StravaActivity[]>(
    'strava',
    `https://www.strava.com/api/v3/athlete/activities?per_page=100&after=${after}`,
  );
  return {
    workouts: list.map((a) => ({
      source: 'strava',
      sourceName: 'Strava',
      type: a.sport_type,
      start: Date.parse(a.start_date),
      minutes: Math.round(a.moving_time / 60),
      km: a.distance ? a.distance / 1000 : undefined,
      heartRate: a.average_heartrate ? Math.round(a.average_heartrate) : undefined,
    })),
  };
}

type WhoopPage<T> = { records: T[] };
type WhoopWorkout = {
  start: string;
  end: string;
  sport_name: string;
  score?: { average_heart_rate: number; distance_meter?: number };
};
type WhoopRecovery = { score?: { recovery_score: number; resting_heart_rate: number } };
type WhoopSleep = {
  nap: boolean;
  score?: {
    stage_summary: {
      total_light_sleep_time_milli: number;
      total_slow_wave_sleep_time_milli: number;
      total_rem_sleep_time_milli: number;
    };
  };
};
async function readWhoop(): Promise<{ workouts: Workout[]; recovery: Recovery }> {
  const api = 'https://api.prod.whoop.com/developer/v2';
  const start = new Date(Date.now() - 28 * DAY).toISOString();
  const recent = new Date(Date.now() - 1.5 * DAY).toISOString();
  const [workouts, recovery, sleep] = await Promise.all([
    get<WhoopPage<WhoopWorkout>>('whoop', `${api}/activity/workout?limit=25&start=${start}`),
    get<WhoopPage<WhoopRecovery>>('whoop', `${api}/recovery?limit=1&start=${recent}`),
    get<WhoopPage<WhoopSleep>>('whoop', `${api}/activity/sleep?limit=5&start=${recent}`),
  ]);
  const stages = sleep.records.find((s) => !s.nap && s.score)?.score?.stage_summary;
  const score = recovery.records[0]?.score;
  return {
    workouts: workouts.records.map((w) => ({
      source: 'whoop',
      sourceName: 'WHOOP',
      type: w.sport_name,
      start: Date.parse(w.start),
      minutes: Math.round((Date.parse(w.end) - Date.parse(w.start)) / 60000),
      km: w.score?.distance_meter ? w.score.distance_meter / 1000 : undefined,
      heartRate: w.score?.average_heart_rate,
    })),
    recovery: {
      recoveryScore: score && Math.round(score.recovery_score),
      restingHeartRate: score && Math.round(score.resting_heart_rate),
      sleepMinutes:
        stages &&
        Math.round(
          (stages.total_light_sleep_time_milli +
            stages.total_slow_wave_sleep_time_milli +
            stages.total_rem_sleep_time_milli) /
            60000,
        ),
    },
  };
}

/* ---------- what the screens use ---------- */

/** The same workout often arrives twice, for example from the watch and from Strava. */
export function withoutDuplicates(workouts: Workout[]): Workout[] {
  const kept: Workout[] = [];
  for (const w of workouts) {
    const end = w.start + w.minutes * 60000;
    const same = kept.some((k) => {
      const overlap = Math.min(end, k.start + k.minutes * 60000) - Math.max(w.start, k.start);
      return overlap > 0.5 * 60000 * Math.min(w.minutes, k.minutes);
    });
    if (!same) kept.push(w);
  }
  return kept.sort((a, b) => b.start - a.start);
}

async function connectApple(): Promise<ConnectResult> {
  if (!healthAvailable()) return 'error';
  await askForHealth();
  await setLink('apple', true);
  // Apple never says whether reading was allowed, so "on" means data was really found.
  return (await healthSources()).has('apple') ? 'on' : 'waiting';
}

export async function connect(id: SourceId): Promise<ConnectResult> {
  try {
    if (id === 'apple') return await connectApple();
    if ((await directEnabled())[id] === false) return 'soon';
    return await (id === 'garmin' ? connectGarmin() : connectWithTokens(id));
  } catch (error) {
    console.warn(`Connecting ${id} failed`, error);
    return 'error';
  }
}

async function disconnectTokens(id: PhoneTokenId): Promise<void> {
  try {
    const token = await accessToken(id);
    if (id === 'whoop') {
      await fetch('https://api.prod.whoop.com/developer/v2/user/access', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await fetch(`${FUNCTION_URL}/revoke`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: id, token }),
      });
    }
  } catch (error) {
    // The phone forgets the sign-in either way.
    console.warn(`Could not remove Fitdar's access at ${id}`, error);
  }
  await setLink(id, false);
  await SecureStore.deleteItemAsync(tokenKey(id));
}

/** false when it is still connected. */
export async function disconnect(id: SourceId): Promise<boolean> {
  if (id === 'apple') await setLink(id, false);
  else if (id !== 'garmin') await disconnectTokens(id);
  else {
    try {
      const res = await garminServer('disconnect', {});
      if (res && !res.ok) throw new Error(`Garmin disconnect returned ${res.status}`);
    } catch (error) {
      console.warn('Garmin is still connected', error);
      return false;
    }
  }
  return true;
}

/** Signing out: this phone forgets its links. Garmin stays with the account and is back at the next sign-in. */
export async function forgetPhoneLinks(): Promise<void> {
  const links = await readLinks();
  // One after the other: each rewrites the saved links.
  for (const id of ['strava', 'whoop'] as const) if (links[id]) await disconnectTokens(id);
  await AsyncStorage.multiRemove([LINKS_KEY, GARMIN_KEY]);
}

export async function readState(): Promise<WearablesState> {
  const [links, direct] = await Promise.all([readLinks(), directEnabled()]);
  const status: WearablesState['status'] = { apple: 'off', garmin: 'off', strava: 'off', whoop: 'off' };
  const failed: SourceId[] = [];
  const workouts: Workout[] = [];
  let recovery: Recovery = {};
  const add = (id: SourceId, data: { workouts: Workout[]; recovery?: Recovery }) => {
    status[id] = 'on';
    workouts.push(...data.workouts);
    const known = Object.entries(data.recovery ?? {}).filter(([, value]) => value !== undefined);
    recovery = { ...recovery, ...Object.fromEntries(known) };
  };

  if (links.apple) {
    try {
      // Apple Health holds every app's data. Garmin, Strava and WHOOP come from their own sign-in only.
      const wanted = (source: SourceId | 'other') => source === 'apple' || source === 'other';
      const [sources, list, rest] = await Promise.all([healthSources(), healthWorkouts(wanted), healthRecovery(wanted)]);
      add('apple', { workouts: list, recovery: rest });
      if (!sources.has('apple')) status.apple = 'waiting';
    } catch (error) {
      console.warn('Reading Apple Health failed', error);
      status.apple = 'waiting';
      failed.push('apple');
    }
  }

  if (direct.garmin !== false) {
    try {
      const data = await readGarmin();
      await AsyncStorage.setItem(GARMIN_KEY, data ? 'on' : 'off');
      if (data) add('garmin', data);
    } catch (error) {
      console.warn('Reading Garmin failed', error);
      if ((await AsyncStorage.getItem(GARMIN_KEY)) === 'on') {
        status.garmin = 'on';
        failed.push('garmin');
      }
    }
  }

  // One after the other: each may rewrite the saved links.
  for (const id of ['strava', 'whoop'] as const) {
    if (!links[id]) continue;
    try {
      add(id, await (id === 'strava' ? readStrava() : readWhoop()));
    } catch (error) {
      console.warn(`Reading ${id} failed`, error);
      if (error instanceof SignedOutError) {
        await setLink(id, false);
        await SecureStore.deleteItemAsync(tokenKey(id));
      } else {
        status[id] = 'on';
        failed.push(id);
      }
    }
  }
  return {
    status,
    direct,
    hasApple: healthAvailable(),
    workouts: withoutDuplicates(workouts),
    recovery,
    syncedAt: Date.now(),
    failed,
  };
}
