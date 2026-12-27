import * as Haptics from 'expo-haptics';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, AppState, Linking, Share, StyleSheet, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import {
  cancelDeletion,
  currentUser,
  requestDeletion,
  saveDetails,
  savePhoto,
  saveTraining,
  type AppUser,
  type Business,
  type Member,
  type Details,
  type Outcome,
  type Training,
} from './src/account';
import {
  confirmCode,
  isSignInLink,
  loadPrefs,
  openLink,
  savePrefs,
  sendCode,
  sendPasswordLink,
  setPassword,
  signIn,
  signInWithPassword,
  signOut,
  type Prefs,
  type Provider,
  type SignInResult,
} from './src/auth';
import { loadListings, removeListing, saveListing, type Listing } from './src/listings';
import * as location from './src/location';
import * as notifications from './src/notifications';
import * as partner from './src/partner';
import { loadCredits, loadPayments, removeCard, setDefaultCard, shareInvoice, type Credit, type Payments } from './src/payments';
import * as bookings from './src/bookings';
import { loadPlaces, publishBusiness, saveBusiness, type Place } from './src/places';
import { paperAddress } from './src/photos';
import { PlacesMap, type MapRequest } from './src/PlacesMap';
import { loadReviews, removeReview, saveReview, type Review } from './src/reviews';
import { Scanner, type ScanWords } from './src/Scanner';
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
  | { type: 'auth:password'; email: string; password: string }
  | { type: 'auth:forgot'; email: string }
  | { type: 'auth:sendcode'; email: string }
  | { type: 'auth:code'; email: string; code: string }
  | { type: 'auth:newpassword'; password: string }
  | { type: 'auth:logout' }
  | { type: 'account:details'; details: Details }
  | { type: 'account:training'; training: Training }
  | { type: 'account:photo'; photo: string }
  | { type: 'account:delete' }
  | { type: 'account:keep' }
  | { type: 'pay:load' }
  | { type: 'pay:default' | 'pay:remove'; id: string }
  | { type: 'pay:invoice'; number: string; url: string }
  | { type: 'credits:load' }
  | { type: 'business:save'; business: Business; point: location.Point | null; facts?: partner.Facts }
  | { type: 'business:photos'; id: string; photos: string[]; add: string[] }
  | { type: 'business:logo'; id: string; photo: string }
  | { type: 'business:team'; id: string; team: Member[]; gone: string | null; paper: partner.NewPaper | null; goneFiles: string[] }
  | { type: 'business:pause'; id: string; paused: boolean }
  | { type: 'business:facts'; id: string; facts: partner.Facts }
  | { type: 'business:sign'; id: string; version: string; items: string[]; name: string }
  | { type: 'business:submit' }
  | { type: 'business:review'; id: string; ok: boolean; note: string }
  | { type: 'cert:add'; business: string; paper: partner.NewPaper }
  | { type: 'cert:remove'; id: string; path: string | null }
  | { type: 'cert:show'; id: string; shown: boolean }
  | { type: 'cert:open'; id: string; path: string }
  | { type: 'cert:verify'; id: string }
  | { type: 'sales:load' }
  | { type: 'reviews:load' | 'reviews:remove'; business: string }
  | { type: 'reviews:save'; business: string; stars: number; body: string }
  | { type: 'business:publish'; id: string; published: boolean }
  | { type: 'bookings:load'; side: bookings.Side }
  | { type: 'booking:new'; listing: string; startsAt: string | null; gift: string | null; note: string | null; intro: number | null; credits: boolean; lang: string }
  | { type: 'booking:answer'; id: string; ok: boolean; startsAt: string | null; side: bookings.Side }
  | { type: 'booking:withdraw'; id: string; offer: bookings.Offer | null; side: bookings.Side }
  | { type: 'booking:cancel'; id: string }
  | { type: 'booking:checkin'; code: string; booking: string | null; side: bookings.Side }
  | { type: 'booking:month'; id: string; side: bookings.Side }
  | { type: 'scan:open'; words: ScanWords }
  | { type: 'push:allow'; lang: string }
  | { type: 'listings:load'; business: string }
  | { type: 'listings:save'; business: string; listing: Listing }
  | { type: 'listings:remove'; business: string; id: string }
  | { type: 'places:load' }
  | { type: 'places:center'; city: string }
  | { type: 'location:mode'; mode: location.LocationMode }
  | { type: 'location:settings' }
  | { type: 'location:pin' }
  | { type: 'map:show'; map: MapRequest }
  | { type: 'map:hide' }
  | { type: 'share'; message: string }
  | { type: 'open'; url: string }
  | { type: 'prefs:save'; prefs: Prefs }
  | { type: 'wearables:connect' | 'wearables:disconnect'; id: SourceId }
  | { type: 'wearables:refresh' }
  | { type: 'news:load' | 'news:on' | 'news:off'; lang: string }
  | { type: 'news:later' }
  | { type: 'news:seen'; at: string }
  | { type: 'news:send'; title: notifications.Texts; body: notifications.Texts };

/** Messages the screens receive in `window.fitdarNative`. */
type NativeMessage =
  | { type: 'prefs:load'; prefs: Prefs | null }
  | { type: 'auth:session'; user: AppUser | null }
  | { type: 'account:fresh'; user: AppUser | null }
  | { type: 'auth:result'; provider?: Provider; result: SignInResult }
  | { type: 'account:result'; action: string; result: Outcome; user: AppUser | null }
  | { type: 'pay:state'; payments: Payments }
  | { type: 'pay:done'; ok: boolean }
  | { type: 'business:saved'; result: Outcome; id: string | null; user: AppUser | null }
  | { type: 'credits:state'; credits: Credit[]; open: boolean }
  | { type: 'partner:result'; action: string; result: Outcome; user: AppUser | null }
  | { type: 'sales:state'; sales: partner.Sale[] }
  | { type: 'cert:address'; id: string; ok: boolean; url: string | null }
  | {
      type: 'reviews:state';
      business: string;
      reviews: Review[] | null;
      result: Outcome;
      saved?: 'saved' | 'removed';
    }
  | { type: 'location:pin'; point: location.Point | null }
  | { type: 'listings:state'; business: string; listings: Listing[] | null; ok: boolean; saved?: 'saved' | 'removed' }
  | { type: 'places:state'; places: Place[] | null }
  | { type: 'places:center'; city: string; point: location.Point | null }
  | { type: 'location:state'; state: location.LocationState }
  | { type: 'map:pick'; id: string }
  | { type: 'wearables:state'; state: wearables.WearablesState }
  | { type: 'wearables:result'; id: SourceId; result: wearables.ConnectResult | 'still_on' }
  | { type: 'news:state'; state: notifications.NotificationsState }
  | { type: 'news:result'; result: 'on' | 'off' | 'denied' | 'error' }
  | { type: 'news:sent'; result: notifications.SendResult }
  | { type: 'news:open' }
  | { type: 'bookings:state'; side: bookings.Side; bookings: bookings.Booking[] | null }
  | { type: 'booking:result'; action: string; result: Outcome; id: string | null }
  | { type: 'booking:open'; booking: string; side: string }
  | { type: 'booking:ping' }
  | { type: 'scan:code'; code: string };

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const web = useRef<WebView<object>>(null);
  const [map, setMap] = useState<MapRequest | null>(null);
  const [scan, setScan] = useState<ScanWords | null>(null);

  const hideSplash = useCallback(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  const send = useCallback((message: NativeMessage) => {
    web.current?.injectJavaScript(`window.fitdarNative(${JSON.stringify(message)});true;`);
  }, []);

  const sendWearables = useCallback(async () => {
    send({ type: 'wearables:state', state: await wearables.readState() });
  }, [send]);

  const sendLocation = useCallback(
    (state: location.LocationState) => send({ type: 'location:state', state }),
    [send],
  );

  const sendPlaces = useCallback(async () => {
    send({ type: 'places:state', places: await loadPlaces() });
  }, [send]);

  const sendListings = useCallback(
    async (business: string, ok: boolean, saved?: 'saved' | 'removed') => {
      send({ type: 'listings:state', business, listings: await loadListings(business), ok, saved });
    },
    [send],
  );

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

  const finishPartner = useCallback(
    async (action: string, result: Outcome) => {
      await sendPlaces();
      send({ type: 'partner:result', action, result, user: await currentUser() });
    },
    [send, sendPlaces],
  );

  const sendReviews = useCallback(
    async (business: string, result: Outcome, saved?: 'saved' | 'removed') => {
      if (saved && result.status === 'ok') await sendPlaces();
      send({ type: 'reviews:state', business, reviews: await loadReviews(business), result, saved });
    },
    [send, sendPlaces],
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

  const sendNews = useCallback(async () => {
    send({ type: 'news:state', state: await notifications.readState() });
  }, [send]);

  // A new workout may have arrived, and a new business may have joined.
  useEffect(() => {
    const listener = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      sendWearables();
      if (!screensReady.current) return;
      sendPlaces();
      sendNews();
      send({ type: 'booking:ping' });
      // our staff may have connected or approved their business in the meantime
      currentUser().then((user) => send({ type: 'account:fresh', user }));
      location.resume(sendLocation).catch((error) => console.warn('Location did not resume', error));
    });
    return () => listener.remove();
  }, [send, sendWearables, sendPlaces, sendNews, sendLocation]);

  // Tapping a notification opens what it is about, once the screens exist.
  const waitingTap = useRef<NativeMessage | null>(null);
  useEffect(
    () =>
      notifications.onTap((about) => {
        const message: NativeMessage = about ? { type: 'booking:open', ...about } : { type: 'news:open' };
        if (screensReady.current) send(message);
        else waitingTap.current = message;
      }),
    [send],
  );
  useEffect(() => notifications.onArrive(() => send({ type: 'booking:ping' })), [send]);

  const sendBookings = useCallback(
    async (side: bookings.Side) => {
      send({ type: 'bookings:state', side, bookings: await bookings.loadBookings(side) });
    },
    [send],
  );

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
          location.resume(sendLocation).catch((error) => console.warn('Location did not resume', error));
          if (waitingLink.current) await followLink(waitingLink.current);
          if (waitingTap.current) send(waitingTap.current);
          waitingTap.current = null;
          break;
        case 'auth:login': {
          const result = await signIn(message.provider);
          await finishSignIn(result, message.provider);
          break;
        }
        case 'auth:password':
          await finishSignIn(await signInWithPassword(message.email, message.password));
          break;
        case 'auth:sendcode':
          await finishSignIn(await sendCode(message.email));
          break;
        case 'auth:code':
          await finishSignIn(await confirmCode(message.email, message.code));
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
        case 'account:photo':
          await finishAccount(message.type, await savePhoto(message.photo));
          break;
        case 'account:keep':
          await finishAccount(message.type, await cancelDeletion());
          break;
        case 'account:delete': {
          const result = await requestDeletion();
          if (result.status === 'ok') {
            // These two need the account, so before signing out.
            await Promise.all([notifications.forgetPhone(), wearables.disconnect('garmin')]);
            await Promise.all([signOut(), wearables.forgetPhoneLinks()]);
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
        case 'business:save': {
          if (!message.business.id) {
            // Our staff may have connected a business we prepared while they were signing up: it is not written over.
            const user = await currentUser();
            if (user?.business && !user.staff) {
              send({ type: 'account:fresh', user });
              break;
            }
          }
          const saved = await saveBusiness(message.business, message.point);
          const { id } = saved;
          let { outcome } = saved;
          if (outcome.status === 'ok' && id && message.facts) outcome = await partner.saveFacts(id, message.facts);
          if (outcome.status === 'ok') await sendPlaces();
          send({ type: 'business:saved', result: outcome, id, user: await currentUser() });
          break;
        }
        case 'business:photos':
          await finishPartner(message.type, await partner.savePhotos(message.id, message.photos, message.add));
          break;
        case 'business:logo':
          await finishPartner(message.type, await partner.saveLogo(message.id, message.photo));
          break;
        case 'business:team':
          await finishPartner(message.type, await partner.saveTeam(message.id, message.team, message.gone, message.paper, message.goneFiles));
          break;
        case 'business:pause':
          await finishPartner(message.type, await partner.pauseBusiness(message.id, message.paused));
          break;
        case 'business:facts':
          await finishPartner(message.type, await partner.saveFacts(message.id, message.facts));
          break;
        case 'business:sign':
          await finishPartner(
            message.type,
            await partner.signDeclarations(message.id, message.version, message.items, message.name),
          );
          break;
        case 'business:submit':
          await finishPartner(message.type, await partner.submitBusiness());
          break;
        case 'business:review':
          await finishPartner(message.type, await partner.reviewBusiness(message.id, message.ok, message.note));
          break;
        case 'cert:add':
          await finishPartner(message.type, await partner.addCertificate(message.business, message.paper));
          break;
        case 'cert:remove':
          await finishPartner(message.type, await partner.removeCertificate(message.id, message.path));
          break;
        case 'cert:show':
          await finishPartner(message.type, await partner.showCertificate(message.id, message.shown));
          break;
        case 'cert:open': {
          const url = await paperAddress(message.path);
          // A PDF opens in the in-app browser, a picture on the screens.
          const pdf = message.path.endsWith('.pdf');
          send({ type: 'cert:address', id: message.id, ok: url !== null, url: pdf ? null : url });
          if (url && pdf) await WebBrowser.openBrowserAsync(url);
          break;
        }
        case 'cert:verify':
          await finishPartner(message.type, await partner.verifyCertificate(message.id));
          break;
        case 'sales:load':
          send({ type: 'sales:state', sales: await partner.loadSales() });
          break;
        case 'credits:load':
          send({ type: 'credits:state', ...(await loadCredits()) });
          break;
        case 'reviews:load':
          await sendReviews(message.business, { status: 'ok' });
          break;
        case 'reviews:save':
          await sendReviews(message.business, await saveReview(message.business, message.stars, message.body), 'saved');
          break;
        case 'reviews:remove':
          await sendReviews(message.business, await removeReview(message.business), 'removed');
          break;
        case 'business:publish': {
          const result = await publishBusiness(message.id, message.published);
          await sendPlaces();
          send({ type: 'business:saved', result, id: message.id, user: null });
          break;
        }
        case 'bookings:load':
          await sendBookings(message.side);
          break;
        case 'booking:new': {
          const { result, id } = await bookings.requestBooking(message.listing, message.startsAt, message.gift, message.note, message.intro, message.credits);
          await sendBookings('t');
          send({ type: 'booking:result', action: message.type, result, id });
          // Now there is an answer to wait for, so this is when the phone asks about notifications.
          if (result.status === 'ok') await notifications.allowBookings(message.lang);
          break;
        }
        case 'booking:answer': {
          const result = await bookings.answerBooking(message.id, message.ok, message.startsAt);
          await sendBookings(message.side);
          send({ type: 'booking:result', action: message.ok ? 'approve' : 'decline', result, id: message.id });
          break;
        }
        case 'booking:withdraw': {
          const result = await bookings.withdrawBooking(message.id, message.offer);
          await sendBookings(message.side);
          send({ type: 'booking:result', action: message.type, result, id: message.id });
          break;
        }
        case 'booking:cancel': {
          const result = await bookings.cancelBooking(message.id);
          await sendBookings('t');
          send({ type: 'booking:result', action: message.type, result, id: message.id });
          break;
        }
        case 'booking:checkin': {
          const { result, id } = await bookings.checkIn(message.code, message.booking);
          await sendBookings(message.side);
          send({ type: 'booking:result', action: message.type, result, id });
          break;
        }
        case 'booking:month': {
          const result = await bookings.confirmMonth(message.id);
          await sendBookings(message.side);
          send({ type: 'booking:result', action: message.type, result, id: message.id });
          break;
        }
        case 'scan:open':
          setScan(message.words);
          break;
        case 'push:allow':
          await notifications.allowBookings(message.lang);
          await sendNews();
          break;
        case 'listings:load':
          await sendListings(message.business, true);
          break;
        case 'listings:save': {
          const ok = await saveListing(message.business, message.listing);
          await sendListings(message.business, ok, 'saved');
          await sendPlaces();
          break;
        }
        case 'listings:remove': {
          const ok = await removeListing(message.id);
          await sendListings(message.business, ok, 'removed');
          await sendPlaces();
          break;
        }
        case 'places:load':
          await sendPlaces();
          break;
        case 'places:center': {
          const point = await location.find(message.city).catch(() => null);
          send({ type: 'places:center', city: message.city, point });
          break;
        }
        case 'location:mode':
          await location.setMode(message.mode, sendLocation);
          break;
        case 'location:settings':
          await Linking.openSettings();
          break;
        case 'location:pin':
          send({ type: 'location:pin', point: await location.exact() });
          break;
        case 'map:show':
          setMap(message.map);
          break;
        case 'map:hide':
          setMap(null);
          break;
        case 'share':
          await Share.share({ message: message.message });
          break;
        case 'open':
          // The in-app browser only shows web pages; mail and directions open in their own apps.
          if (/^mailto:|^https:\/\/maps\.apple\.com\//.test(message.url)) await Linking.openURL(message.url);
          // An iPad without an iPhone nearby cannot call: show the number instead.
          else if (/^tel:\+?\d+$/.test(message.url)) await Linking.openURL(message.url).catch(() => Alert.alert(message.url.slice(4)));
          else await WebBrowser.openBrowserAsync(message.url);
          break;
        case 'prefs:save':
          await savePrefs(message.prefs);
          break;
        case 'auth:logout':
          // The next person on this phone must not see this person's workouts.
          await notifications.forgetPhone();
          await Promise.all([signOut(), wearables.forgetPhoneLinks()]);
          await sendWearables();
          break;
        case 'wearables:connect': {
          const result = await wearables.connect(message.id);
          await sendWearables();
          send({ type: 'wearables:result', id: message.id, result });
          break;
        }
        case 'wearables:disconnect': {
          const done = await wearables.disconnect(message.id);
          await sendWearables();
          if (!done) send({ type: 'wearables:result', id: message.id, result: 'still_on' });
          break;
        }
        case 'wearables:refresh':
          await sendWearables();
          break;
        case 'news:load':
          await notifications.refresh(message.lang);
          await sendNews();
          break;
        case 'news:on': {
          const result = await notifications.turnOn(message.lang);
          await sendNews();
          send({ type: 'news:result', result });
          break;
        }
        case 'news:off': {
          const ok = await notifications.turnOff(message.lang);
          await sendNews();
          send({ type: 'news:result', result: ok ? 'off' : 'error' });
          break;
        }
        case 'news:later':
          await notifications.markAsked();
          break;
        case 'news:seen':
          await notifications.markSeen(message.at);
          break;
        case 'news:send':
          send({ type: 'news:sent', result: await notifications.sendNews(message.title, message.body) });
          await sendNews();
          break;
      }
    },
    [send, sendWearables, sendLocation, sendPlaces, sendListings, sendNews, sendReviews, sendBookings, finishSignIn, finishAccount, finishPartner, followLink],
  );

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <WebView<object>
        ref={web}
        source={{ html: SCREENS_HTML, baseUrl: BASE_URL }}
        originWhitelist={['*']}
        // Otherwise a large iPad treats the screens as a desktop web page.
        contentMode="mobile"
        style={styles.web}
        onLoadEnd={hideSplash}
        onMessage={onMessage}
        onContentProcessDidTerminate={() => {
          setMap(null);
          web.current?.reload();
        }}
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
      <Scanner
        words={scan}
        onCode={(code) => {
          setScan(null);
          send({ type: 'scan:code', code });
        }}
        onClose={() => setScan(null)}
      />
      <PlacesMap request={map} onPick={(id) => send({ type: 'map:pick', id })} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F5F4F0' },
  web: { flex: 1, backgroundColor: '#F5F4F0' },
});
