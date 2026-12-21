import * as Haptics from 'expo-haptics';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useRef } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import { SCREENS_HTML } from './src/screens';

// Placeholder address: the page is bundled in the app, nothing is loaded from here.
const BASE_URL = 'https://app.fitdar.invalid/';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const web = useRef<WebView<object>>(null);

  const hideSplash = useCallback(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  const onMessage = useCallback((event: WebViewMessageEvent) => {
    if (event.nativeEvent.data === 'tap') {
      Haptics.selectionAsync().catch(() => {});
    }
  }, []);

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
