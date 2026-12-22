import * as Haptics from 'expo-haptics';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useEffect, useRef } from 'react';
import { AppState, Linking, StyleSheet, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import {
  cancelDeletion,
  currentUser,
  registerBusiness,
  requestDeletion,
  saveDetails,
  saveTraining,
  type AppUser,
  type Details,
  type NewBusiness,
  type Outcome,
  type Training,
} from './src/account';
import {
  isSignInLink,
  loadPrefs,
  openLink,
  savePrefs,
  sendPasswordLink,
  setPassword,
  signIn,
  signInWithPassword,
  signOut,
  signUp,
  type Prefs,
  type Provider,
  type SignInResult,
} from './src/auth';
import { loadListings, removeListing, saveListing, type Listing } from './src/listings';
import { loadPayments, removeCard, setDefaultCard, shareInvoice, type Payments } from './src/payments';
import { SCREENS_HTML } from './src/screens';
import * as wearables from './src/wearables';
import type { SourceId } from './src/wearableTypes';

// Placeholder address: the page is bundled in the app, nothing is loaded from here.
const BASE_URL = 'https://app.fitdar.invalid/';

/** Messages the screens send (see `native()` in prototype/app.js). */
type ScreenMessage =
  | { type: 'tap' }
  | { type: 'auth:ready' }
  | { type: 'auth:login'; provider: Provider }
  | { type: 'auth:signup'; email: string; password: string; business: NewBusiness | null }
  | { type: 'auth:password'; email: string; password: string }
  | { type: 'auth:forgot'; email: string }
  | { type: 'auth:newpassword'; password: string }
  | { type: 'auth:logout' }
  | { type: 'account:details'; details: Details }
  | { type: 'account:training'; training: Training }
  | { type: 'account:business'; business: NewBusiness }
  | { type: 'account:delete' }
  | { type: 'account:keep' }
  | { type: 'pay:load' }
  | { type: 'pay:default' | 'pay:remove'; id: string }
  | { type: 'pay:invoice'; number: string; url: string }
  | { type: 'listings:load' }
  | { type: 'listings:save'; listing: Listing }
  | { type: 'listings:remove'; id: string }
  | { type: 'open'; url: string }
  | { type: 'prefs:save'; prefs: Prefs }
  | { type: 'wearables:connect' | 'wearables:disconnect' | 'wearables:open'; id: SourceId }
  | { type: 'wearables:refresh' };

/** Messages the screens receive in `window.fitdarNative`. */
type NativeMessage =
  | { type: 'prefs:load'; prefs: Prefs | null }
  | { type: 'auth:session'; user: AppUser | null }
  | { type: 'auth:result'; provider?: Provider; result: SignInResult }
  | { type: 'account:result'; action: string; result: Outcome; user: AppUser | null }
  | { type: 'pay:state'; payments: Payments }
  | { type: 'pay:done'; ok: boolean }
  | { type: 'listings:state'; listings: Listing[] | null; ok: boolean; saved?: 'saved' | 'removed' }
  | { type: 'wearables:state'; state: wearables.WearablesState }
  | { type: 'wearables:result'; id: SourceId; result: wearables.ConnectResult };

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const web = useRef<WebView<object>>(null);

  const hideSplash = useCallback(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  const send = useCallback((message: NativeMessage) => {
    web.current?.injectJavaScript(`window.fitdarNative(${JSON.stringify(message)});true;`);
  }, []);

  const sendWearables = useCallback(async () => {
    send({ type: 'wearables:state', state: await wearables.readState() });
  }, [send]);

  const finishSignIn = useCallback(
    async (result: SignInResult, provider?: Provider) => {
      if (result.status === 'ok') send({ type: 'prefs:load', prefs: await loadPrefs() });
      send({ type: 'auth:result', provider, result });
    },
    [send],
  );

  const finishAccount = useCallback(
    async (action: string, result: Outcome) => {
      send({ type: 'account:result', action, result, user: await currentUser() });
    },
    [send],
  );

  // Links in the confirmation and password emails open the app, sometimes before the screens exist.
  const screensReady = useRef(false);
  const waitingLink = useRef<string | null>(null);
  const followLink = useCallback(
    async (url: string) => {
      if (!screensReady.current) {
        waitingLink.current = url;
        return;
      }
      waitingLink.current = null;
      await finishSignIn(await openLink(url));
    },
    [finishSignIn],
  );
  useEffect(() => {
    const follow = (url?: string | null) => {
      if (url && isSignInLink(url)) followLink(url);
    };
    Linking.getInitialURL().then(follow);
    const listener = Linking.addEventListener('url', ({ url }) => follow(url));
    return () => listener.remove();
  }, [followLink]);

  // Someone may have just switched on Apple Health sharing in another app.
  useEffect(() => {
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'active') sendWearables();
    });
    return () => listener.remove();
  }, [sendWearables]);

  const onMessage = useCallback(
    async (event: WebViewMessageEvent) => {
      const message = JSON.parse(event.nativeEvent.data) as ScreenMessage;
      switch (message.type) {
        case 'tap':
          Haptics.selectionAsync().catch(() => {});
          break;
        case 'auth:ready':
          send({ type: 'prefs:load', prefs: await loadPrefs() });
          send({ type: 'auth:session', user: await currentUser() });
          screensReady.current = true;
          if (waitingLink.current) await followLink(waitingLink.current);
          break;
        case 'auth:login': {
          const result = await signIn(message.provider);
          await finishSignIn(result, message.provider);
          break;
        }
        case 'auth:signup':
          await finishSignIn(await signUp(message.email, message.password, message.business));
          break;
        case 'auth:password':
          await finishSignIn(await signInWithPassword(message.email, message.password));
          break;
        case 'auth:forgot':
          await finishSignIn(await sendPasswordLink(message.email));
          break;
        case 'auth:newpassword':
          await finishSignIn(await setPassword(message.password));
          break;
        case 'account:details':
          await finishAccount(message.type, await saveDetails(message.details));
          break;
        case 'account:training':
          await finishAccount(message.type, await saveTraining(message.training));
          break;
        case 'account:business':
          await finishAccount(message.type, await registerBusiness(message.business));
          break;
        case 'account:keep':
          await finishAccount(message.type, await cancelDeletion());
          break;
        case 'account:delete': {
          const result = await requestDeletion();
          if (result.status === 'ok') {
            await Promise.all([signOut(), wearables.disconnectAll()]);
            await sendWearables();
          }
          send({ type: 'account:result', action: message.type, result, user: null });
          break;
        }
        case 'pay:load':
          send({ type: 'pay:state', payments: await loadPayments() });
          break;
        case 'pay:default':
        case 'pay:remove': {
          const ok = await (message.type === 'pay:default' ? setDefaultCard : removeCard)(message.id);
          send({ type: 'pay:state', payments: await loadPayments() });
          send({ type: 'pay:done', ok });
          break;
        }
        case 'pay:invoice':
          send({ type: 'pay:done', ok: await shareInvoice(message) });
          break;
        case 'listings:load': {
          const listings = await loadListings();
          send({ type: 'listings:state', listings, ok: listings !== null });
          break;
        }
        case 'listings:save': {
          const ok = await saveListing(message.listing);
          send({ type: 'listings:state', listings: await loadListings(), ok, saved: 'saved' });
          break;
        }
        case 'listings:remove': {
          const ok = await removeListing(message.id);
          send({ type: 'listings:state', listings: await loadListings(), ok, saved: 'removed' });
          break;
        }
        case 'open':
          // The in-app browser only shows web pages; mail opens in the mail app.
          if (message.url.startsWith('mailto:')) await Linking.openURL(message.url);
          else await WebBrowser.openBrowserAsync(message.url);
          break;
        case 'prefs:save':
          await savePrefs(message.prefs);
          break;
        case 'auth:logout':
          // The next person on this phone must not see this person's workouts.
          await Promise.all([signOut(), wearables.disconnectAll()]);
          await sendWearables();
          break;
        case 'wearables:connect': {
          const result = await wearables.connect(message.id);
          await sendWearables();
          send({ type: 'wearables:result', id: message.id, result });
          break;
        }
        case 'wearables:disconnect':
          await wearables.disconnect(message.id);
          await sendWearables();
          break;
        case 'wearables:open':
          await wearables.openApp(message.id);
          break;
        case 'wearables:refresh':
          await sendWearables();
          break;
      }
    },
    [send, sendWearables, finishSignIn, finishAccount, followLink],
  );

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <WebView<object>
        ref={web}
        source={{ html: SCREENS_HTML, baseUrl: BASE_URL }}
        originWhitelist={['*']}
        style={styles.web}
        onLoadEnd={hideSplash}
        onMessage={onMessage}
        onContentProcessDidTerminate={() => web.current?.reload()}
        onShouldStartLoadWithRequest={({ url }) => {
          if (url.startsWith(BASE_URL) || url.startsWith('about:')) return true;
          if (/^(https|mailto|tel):/.test(url)) Linking.openURL(url).catch(() => {});
          return false;
        }}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        bounces={false}
        scrollEnabled={false}
        hideKeyboardAccessoryView
        allowsLinkPreview={false}
        textZoom={100}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F5F4F0' },
  web: { flex: 1, backgroundColor: '#F5F4F0' },
});
