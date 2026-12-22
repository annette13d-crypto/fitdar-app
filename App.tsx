import * as Haptics from 'expo-haptics';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef } from 'react';
import { AppState, Linking, StyleSheet, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import {
  currentUser,
  loadPrefs,
  markOnboarded,
  savePrefs,
  signIn,
  signOut,
  type AppUser,
  type Prefs,
  type Provider,
  type SignInResult,
} from './src/auth';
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
  | { type: 'auth:onboarded' }
  | { type: 'auth:logout' }
  | { type: 'prefs:save'; prefs: Prefs }
  | { type: 'wearables:connect' | 'wearables:disconnect' | 'wearables:open'; id: SourceId }
  | { type: 'wearables:refresh' };

/** Messages the screens receive in `window.fitdarNative`. */
type NativeMessage =
  | { type: 'prefs:load'; prefs: Prefs | null }
  | { type: 'auth:session'; user: AppUser | null }
  | { type: 'auth:login'; provider: Provider; result: SignInResult }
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
          break;
        case 'auth:login': {
          const result = await signIn(message.provider);
          if (result.status === 'ok') send({ type: 'prefs:load', prefs: await loadPrefs() });
          send({ type: 'auth:login', provider: message.provider, result });
          break;
        }
        case 'auth:onboarded':
          await markOnboarded();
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
    [send, sendWearables],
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
