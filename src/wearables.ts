import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import * as WebBrowser from 'expo-web-browser';
import { Linking } from 'react-native';

import { askForHealth, healthAvailable, healthRecovery, healthSources, healthWorkouts } from './health';
import type { DirectId, Recovery, SourceId, Workout } from './wearableTypes';

const FUNCTION_URL = 'https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/wearables';
const LINKS_KEY = 'fitdar.wearables';
const DAY = 24 * 60 * 60 * 1000;

/** How a source reaches Fitdar: its own sign-in, or what it writes to Apple Health. */
type Route = 'health' | 'direct';
type Links = Partial<Record<SourceId, Route>>;

/** 'waiting': linked through Apple Health, but that app has not written anything there yet. */
type Status = 'off' | 'waiting' | 'on';

export type WearablesState = {
  status: Record<SourceId, Status>;
  /** Sources whose own sign-in is switched on in Supabase. */
  direct: Record<DirectId, boolean>;
  workouts: Workout[];
  recovery: Recovery;
  syncedAt: number;
  /** Sources that could not be read just now. */
  failed: SourceId[];
};

export type ConnectResult = 'on' | 'waiting' | 'cancelled' | 'unavailable' | 'error';

type Tokens = { access_token: string; refresh_token: string | null; expires_at: number };

const SOURCES: SourceId[] = ['apple', 'garmin', 'strava', 'whoop'];
const isDirect = (id: SourceId): id is DirectId => id === 'strava' || id === 'whoop';
const tokenKey = (id: DirectId) => `fitdar.wearables.${id}`;

const APPS: Partial<Record<SourceId, { scheme: string; store: string }>> = {
  apple: { scheme: 'x-apple-health://', store: 'https://apps.apple.com/app/id1242545199' },
  garmin: { scheme: 'gcm-ios://', store: 'https://apps.apple.com/app/id583446403' },
  strava: { scheme: 'strava://', store: 'https://apps.apple.com/app/id426826309' },
  whoop: { scheme: 'whoop://', store: 'https://apps.apple.com/app/id933944389' },
};

// The links are kept outside the keychain on purpose: iOS keeps keychain items
// after an app is deleted, and a fresh install must start with nothing connected.
async function readLinks(): Promise<Links> {
  const saved = await AsyncStorage.getItem(LINKS_KEY);
  return saved ? (JSON.parse(saved) as Links) : {};
}
async function setLink(id: SourceId, route: Route | null) {
  const links = await readLinks();
  if (route) links[id] = route;
  else delete links[id];
  await AsyncStorage.setItem(LINKS_KEY, JSON.stringify(links));
}

let direct: Record<DirectId, boolean> = { strava: false, whoop: false };
async function directEnabled(): Promise<Record<DirectId, boolean>> {
  try {
    const res = await fetch(`${FUNCTION_URL}/status`);
    if (!res.ok) throw new Error(`Status returned ${res.status}`);
    direct = (await res.json()) as Record<DirectId, boolean>;
  } catch (error) {
    console.warn('Could not check direct sign-in', error);
  }
  return direct;
}

/* ---------- direct sign-in ---------- */

class SignedOutError extends Error {}

async function requestTokens(id: DirectId, body: Record<string, string>): Promise<Tokens> {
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

async function refreshIfNeeded(id: DirectId): Promise<string> {
  const saved = await SecureStore.getItemAsync(tokenKey(id));
  if (!saved) throw new SignedOutError(`${id} has no saved sign-in`);
  const tokens = JSON.parse(saved) as Tokens;
  if (tokens.expires_at * 1000 > Date.now() + 5 * 60 * 1000) return tokens.access_token;
  if (!tokens.refresh_token) throw new SignedOutError(`${id} sign-in expired`);
  return (await requestTokens(id, { refresh_token: tokens.refresh_token })).access_token;
}

// Each refresh cancels the previous tokens, so two at once would sign the person out.
const refreshing: Partial<Record<DirectId, Promise<string>>> = {};
function accessToken(id: DirectId): Promise<string> {
  refreshing[id] ??= refreshIfNeeded(id).finally(() => delete refreshing[id]);
  return refreshing[id];
}

async function connectDirect(id: DirectId): Promise<ConnectResult> {
  // WHOOP accepts exactly eight characters.
  const state = Crypto.randomUUID().replaceAll('-', '').slice(0, 8);
  const back = `fitdar://wearables/${id}`;
  const result = await WebBrowser.openAuthSessionAsync(`${FUNCTION_URL}/start/${id}?state=${state}`, back);
  if (result.type !== 'success') return 'cancelled';
  const params = new URL(result.url).searchParams;
  if (params.get('error') === 'access_denied') return 'cancelled';
  const code = params.get('code');
  if (!code || params.get('state') !== state) return 'error';
  // Strava lets people untick the activities box; without it there is nothing to show.
  if (id === 'strava' && !params.get('scope')?.includes('activity:read')) return 'cancelled';
  await requestTokens(id, { code });
  await setLink(id, 'direct');
  return 'on';
}

async function get<T>(id: DirectId, url: string): Promise<T> {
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

export async function connect(id: SourceId): Promise<ConnectResult> {
  try {
    if (isDirect(id) && (await directEnabled())[id]) return await connectDirect(id);
    if (!healthAvailable()) return 'unavailable';
    await askForHealth();
    await setLink(id, 'health');
    // Apple never says whether reading was allowed, so "on" means data was really found.
    return (await healthSources()).has(id) ? 'on' : 'waiting';
  } catch (error) {
    console.warn(`Connecting ${id} failed`, error);
    return 'error';
  }
}

export async function disconnect(id: SourceId): Promise<void> {
  const route = (await readLinks())[id];
  await setLink(id, null);
  if (route !== 'direct' || !isDirect(id)) return;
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
  await SecureStore.deleteItemAsync(tokenKey(id));
}

export async function disconnectAll(): Promise<void> {
  // One after the other: each rewrites the saved links.
  for (const id of Object.keys(await readLinks()) as SourceId[]) await disconnect(id);
  await AsyncStorage.removeItem(LINKS_KEY);
}

export async function openApp(id: SourceId): Promise<void> {
  const app = APPS[id];
  if (!app) return;
  await Linking.openURL(app.scheme).catch(() => Linking.openURL(app.store).catch(() => {}));
}

export async function readState(): Promise<WearablesState> {
  const [links, direct] = await Promise.all([readLinks(), directEnabled()]);
  const status: WearablesState['status'] = { apple: 'off', garmin: 'off', strava: 'off', whoop: 'off' };
  const failed: SourceId[] = [];
  const workouts: Workout[] = [];
  let recovery: Recovery = {};

  const readDirect = async (id: DirectId) => {
    try {
      const data: { workouts: Workout[]; recovery?: Recovery } = id === 'strava' ? await readStrava() : await readWhoop();
      status[id] = 'on';
      workouts.push(...data.workouts);
      if (data.recovery) recovery = data.recovery;
    } catch (error) {
      console.warn(`Reading ${id} failed`, error);
      if (error instanceof SignedOutError) {
        await setLink(id, null);
        await SecureStore.deleteItemAsync(tokenKey(id));
      } else {
        status[id] = 'on';
        failed.push(id);
      }
    }
  };
  // One after the other: each may rewrite the saved links.
  for (const id of ['strava', 'whoop'] as const) if (links[id] === 'direct') await readDirect(id);

  const viaHealth = SOURCES.filter((id) => links[id] === 'health');
  if (viaHealth.length) {
    try {
      // Apple Health holds every app's data; use only the sources this person connected.
      const wanted = (source: SourceId | 'other') => links[source === 'other' ? 'apple' : source] === 'health';
      const [sources, list, rest] = await Promise.all([
        healthSources(),
        healthWorkouts(wanted),
        healthRecovery(wanted),
      ]);
      for (const id of viaHealth) status[id] = sources.has(id) ? 'on' : 'waiting';
      workouts.push(...list);
      recovery = { ...rest, ...recovery };
    } catch (error) {
      console.warn('Reading Apple Health failed', error);
      for (const id of viaHealth) status[id] = 'waiting';
      failed.push(...viaHealth);
    }
  }
  return { status, direct, workouts: withoutDuplicates(workouts), recovery, syncedAt: Date.now(), failed };
}
