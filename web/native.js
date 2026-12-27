/* What App.tsx and src/ use from React Native and Expo, done by a browser. Only what the partners' pages need really works;
 * the watch, notifications and the map stay in the iPhone app. */
import { useEffect } from 'preact/hooks';

const web = window.FITDAR_WEB;
const nothing = async () => {};
const visible = () => document.visibilityState === 'visible';

/* react-native */
export const View = ({ children }) => children;
export const StyleSheet = { create: (styles) => styles };
export const Platform = { OS: 'web' };
export const Alert = { alert: (text) => window.alert(text) };
export const AppState = {
  addEventListener(_event, listener) {
    const on = () => listener(visible() ? 'active' : 'background');
    document.addEventListener('visibilitychange', on);
    return { remove: () => document.removeEventListener('visibilitychange', on) };
  },
};
export const Linking = {
  getInitialURL: async () => (web.link ? web.url : null),
  addEventListener: () => ({ remove() {} }),
  openSettings: nothing,
  openURL: async (url) => {
    if (url.startsWith('https:')) await openBrowserAsync(url);
    else location.href = url;
  },
};
export const Share = {
  share: async ({ message }) => {
    if (navigator.share) await navigator.share({ text: message }).catch(() => {});
    else await navigator.clipboard.writeText(message);
  },
};

/* react-native-webview: the screens are this page itself */
export function WebView({ ref, onMessage }) {
  useEffect(() => {
    ref.current = {
      /* App.tsx sends `window.fitdarNative({…});true;`. The page does not run text as code, so only the message is taken out. */
      injectJavaScript: (code) => window.fitdarNative(JSON.parse(code.slice(code.indexOf('(') + 1, code.lastIndexOf(')')))),
      reload: () => location.reload(),
    };
    web.receive = (data) => onMessage({ nativeEvent: { data } });
    web.waiting.splice(0).forEach(web.receive);
  }, [ref, onMessage]);
  return null;
}
/* react-native-maps, through src/PlacesMap.tsx */
export const PlacesMap = () => null;
/* src/Scanner.tsx: on the website the digits under the barcode are typed instead */
export const Scanner = () => null;
export const SCREENS_HTML = '';

/* expo-status-bar, expo-splash-screen, expo-haptics */
export const StatusBar = () => null;
export const preventAutoHideAsync = nothing;
export const hideAsync = nothing;
export const selectionAsync = nothing;

/* expo-web-browser */
export async function openBrowserAsync(url) {
  const page = window.open(url, '_blank');
  if (page) page.opener = null;
  else location.assign(url); // Safari blocks a new window that opens after waiting for the server
}
/* The whole page goes to Google and comes back with ?code=…; coming back with the back button means it was cancelled. */
export const openAuthSessionAsync = (url) =>
  new Promise((done) => {
    addEventListener('pageshow', (event) => event.persisted && done({ type: 'cancel' }), { once: true });
    location.assign(url);
  });

/* expo-crypto */
export const CryptoDigestAlgorithm = { SHA256: 'SHA-256' };
export const randomUUID = () => crypto.randomUUID();
export const getRandomValues = (array) => crypto.getRandomValues(array);
export const digest = (algorithm, data) => crypto.subtle.digest(algorithm, data);
export const digestStringAsync = nothing; // only Apple's sign-in

/* @react-native-async-storage/async-storage */
export default {
  getItem: async (key) => localStorage.getItem(key),
  setItem: async (key, value) => localStorage.setItem(key, value),
  removeItem: async (key) => localStorage.removeItem(key),
};
/* expo-apple-authentication: the website offers Google and a password */
export const AppleAuthenticationScope = {};
export const signInAsync = async () => {
  throw new Error('Not on the website');
};

/* expo-location */
export const Accuracy = { Balanced: 3, High: 4 };
const state = async () => (await navigator.permissions?.query({ name: 'geolocation' }).catch(() => null))?.state;
export const getForegroundPermissionsAsync = async () => ({ granted: (await state()) === 'granted' });
export const requestForegroundPermissionsAsync = async () => ({ granted: (await state()) !== 'denied' }); // the browser asks by itself
export const getCurrentPositionAsync = ({ accuracy }) =>
  new Promise((ok, no) =>
    navigator.geolocation.getCurrentPosition(ok, no, { enableHighAccuracy: accuracy === Accuracy.High, timeout: 15000 }),
  );
export const watchPositionAsync = async (_options, onChange) => {
  const id = navigator.geolocation.watchPosition(onChange, () => {});
  return { remove: () => navigator.geolocation.clearWatch(id) };
};
/* OpenStreetMap finds the address of a business when it is saved. The iPhone app asks Apple. */
export async function geocodeAsync(address) {
  const query = new URLSearchParams({ q: address, format: 'json', limit: '3', countrycodes: 'il', 'accept-language': 'he' });
  const res = await fetch(`https://nominatim.openstreetmap.org/search?${query}`);
  if (!res.ok) throw new Error(`Address search returned ${res.status}`);
  return (await res.json()).map(({ lat, lon }) => ({ latitude: Number(lat), longitude: Number(lon) }));
}

/* expo-notifications: a browser gets none, so the open page looks for new bookings every minute */
export const IosAuthorizationStatus = { PROVISIONAL: 3 };
export const AndroidImportance = {};
const noNotifications = async () => ({ granted: false, canAskAgain: true });
export const getPermissionsAsync = noNotifications;
export const requestPermissionsAsync = noNotifications;
export const setNotificationHandler = () => {};
export const setNotificationChannelAsync = nothing;
export const getDevicePushTokenAsync = nothing;
export const getLastNotificationResponse = () => null;
export const clearLastNotificationResponse = () => {};
export const addNotificationResponseReceivedListener = () => ({ remove() {} });
export function addNotificationReceivedListener(arrived) {
  const timer = setInterval(() => visible() && arrived(), 60 * 1000);
  return { remove: () => clearInterval(timer) };
}

/* expo-file-system, expo-sharing: only trainees' invoices use them */
export class File {
  constructor() {
    throw new Error('Not on the website');
  }
}
export const Paths = {};
export const shareAsync = nothing;
