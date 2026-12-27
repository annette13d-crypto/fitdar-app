import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';

export type Point = { lat: number; lng: number };
/** live: follows the person while the app is open. open: read once each time the app opens. off: by city only. */
export type LocationMode = 'live' | 'open' | 'off';
export type LocationState = { mode: LocationMode; here: Point | null; denied: boolean };

const MODE_KEY = 'fitdar-location';

// The position stays on this phone. It is never sent to our server.
let state: LocationState = { mode: 'off', here: null, denied: false };
let watcher: Location.LocationSubscription | null = null;

const toPoint = ({ coords }: Location.LocationObject): Point => ({ lat: coords.latitude, lng: coords.longitude });

async function start(mode: LocationMode, onChange: (state: LocationState) => void): Promise<void> {
  watcher?.remove();
  watcher = null;
  state = { mode, here: mode === 'off' ? null : state.here, denied: false };
  if (mode === 'off') return;
  try {
    if (mode === 'live') {
      watcher = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, distanceInterval: 100 },
        (position) => {
          state = { ...state, here: toPoint(position) };
          onChange(state);
        },
      );
    } else {
      state.here = toPoint(await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }));
    }
  } catch (error) {
    // Location services can be off for the whole phone.
    console.warn('No position', error);
    state = { ...state, here: null };
  }
}

/** Asks for permission when it was not given yet. */
export async function setMode(mode: LocationMode, onChange: (state: LocationState) => void): Promise<void> {
  if (mode !== 'off' && !(await Location.requestForegroundPermissionsAsync()).granted) {
    await start('off', onChange);
    state.denied = true;
  } else {
    await start(mode, onChange);
  }
  await AsyncStorage.setItem(MODE_KEY, state.mode);
  onChange(state);
}

/** On opening the app: continues with the saved choice, without asking for anything. */
export async function resume(onChange: (state: LocationState) => void): Promise<void> {
  const saved = ((await AsyncStorage.getItem(MODE_KEY)) ?? 'off') as LocationMode;
  const allowed = saved !== 'off' && (await Location.getForegroundPermissionsAsync()).granted;
  await start(allowed ? saved : 'off', onChange);
  onChange(state);
}

/** Where the phone is right now, for a partner marking their place on the map. null without permission. */
export async function exact(): Promise<Point | null> {
  try {
    if (!(await Location.requestForegroundPermissionsAsync()).granted) return null;
    return toPoint(await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High }));
  } catch (error) {
    console.warn('No position', error);
    return null;
  }
}

const known = new Map<string, Point | null>();

/** Where an address or a city is, or null when it is not found in Israel. */
export async function find(address: string): Promise<Point | null> {
  const cached = known.get(address);
  if (cached !== undefined) return cached;
  const results = await Location.geocodeAsync(`${address}, Israel`);
  const hit = results.find((r) => r.latitude > 29 && r.latitude < 33.6 && r.longitude > 34 && r.longitude < 36.2);
  const point = hit ? { lat: hit.latitude, lng: hit.longitude } : null;
  known.set(address, point);
  return point;
}
