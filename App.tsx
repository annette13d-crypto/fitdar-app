import * as Haptics from 'expo-haptics';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useRef } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import { currentUser, markOnboarded, signIn, signOut, type AppUser, type Provider, type SignInResult } from './src/auth';
import { SCREENS_HTML } from './src/screens';

// Placeholder address: the page is bundled in the app, nothing is loaded from here.
const BASE_URL = 'https://app.fitdar.invalid/';

/** Messages the screens send (see `native()` in prototype/app.js). */
type ScreenMessage =
  | { type: 'tap' }
  | { type: 'auth:ready' }
  | { type: 'auth:login'; provider: Provider }
  | { type: 'auth:onboarded' }
  | { type: 'auth:logout' };

/** Messages the screens receive in `window.fitdarNative`. */
type NativeMessage =
  | { type: 'auth:session'; user: AppUser | null }
  | { type: 'auth:login'; provider: Provider; result: SignInResult };

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const web = useRef<WebView<object>>(null);

  const hideSplash = useCallback(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  const send = useCallback((message: NativeMessage) => {
    web.current?.injectJavaScript(`window.fitdarNative(${JSON.stringify(message)});true;`);
  }, []);

  const onMessage = useCallback(
    async (event: WebViewMessageEvent) => {
      const message = JSON.parse(event.nativeEvent.data) as ScreenMessage;
      switch (message.type) {
        case 'tap':
          Haptics.selectionAsync().catch(() => {});
          break;
        case 'auth:ready':
          send({ type: 'auth:session', user: await currentUser() });
          break;
        case 'auth:login':
          send({ type: 'auth:login', provider: message.provider, result: await signIn(message.provider) });
          break;
        case 'auth:onboarded':
          await markOnboarded();
          break;
        case 'auth:logout':
          await signOut();
          break;
      }
    },
    [send],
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
