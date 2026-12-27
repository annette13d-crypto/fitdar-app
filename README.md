# Fitdar app for iPhone and iPad

Expo SDK 58 project. The app shows the Hebrew screens from `prototype/` inside a native shell
(icon, launch screen, haptics, safe areas). Everything is bundled, so it works offline.
Accounts, profiles, places, the map, a partner's own page and watch connections are real, and so are bookings and
checking in. Charges wait for payments. Someone looking around without an account sees sample places.

- Bundle ID: `com.fitdar.app` (can change until the first upload, not after)
- `npm run screens` rebuilds the app screens and the home-screen web app (`web-preview/`, not committed) after `prototype/` changes
- `npm run typecheck`

## Upload to TestFlight

Open https://launch.expo.dev, choose this repository and sign in with the Apple account that has the
developer membership (team `XLYSZ463S7`). Then add yourself as an internal tester in
App Store Connect > TestFlight. Internal testing needs no Apple review.

## Accounts and payments

Supabase project `fitdar`. Apply `supabase/migrations/` in order before releasing a build that uses them.
`017_pay_with_credits.sql` waits for the connection to Grow: then apply it and make `payments_open()` return true. Until that, the app does not offer to pay with credits.
The screens talk to these files through messages handled in `App.tsx`:

- `src/auth.ts`: Google, Apple, a code by email, or email and password. Nothing is sent by SMS: it costs money, so phone numbers are saved but not verified. Links in our emails open the app at `fitdar://auth`.
- `src/account.ts`: profile (photo, name, phone, email and city are required for trainees), partner business, deletion.
  Deletion takes effect after 30 days unless the person signs in and keeps the account. A nightly job erases what is due.
- `src/payments.ts`: saved cards (type, last 4 digits and expiry only) and invoices. Grow takes the charge, stores the card and issues the invoice; the server that writes these rows is not built yet, so real accounts see empty lists.
- `src/places.ts`: businesses for the lists and the map, read again on every visit to those screens. Nothing in the app is for our staff: adding and approving businesses, answering requests for businesses without an owner and sending news happen in the founders' dashboard (branch `founders-dashboard`).
- `src/location.ts`: where the person is, only while the app is open. It never leaves the phone. It also turns an address into a point on the map.
- `src/PlacesMap.tsx`: Apple's map, laid over the `#map` box of the screens. `syncMap()` in `prototype/app.js` sends the pins; sports, icons and colours are in `SPORTS` there.
- `src/listings.ts`: what a business sells, with weekly class times. Commission by type is in the `commission_rates` table and worked out by `commission_for`.

Supabase settings, under Authentication:

- **Apple** provider on, with Client ID `com.fitdar.app` (native sign-in, no secret key).
- **Google** provider on, with the ID and secret of a "Web application" client from Google Cloud. Its redirect URI is `https://rbnjexnzefwlpkawwstj.supabase.co/auth/v1/callback`.
- **Phone** provider stays off.
- **URL Configuration**: `fitdar://auth` in Redirect URLs.
- **Email**: keep "Confirm email" on, because staff roles are given by email address. Supabase's own mail server only reaches members of the Supabase organization, so customers need custom SMTP here. The code only shows once `{{ .Token }}` is in the "Magic link" and "Confirm sign up" templates, and those can be edited only with custom SMTP. Until then the email holds a link, which works too.

Before the App Store: Apple asks that deleting an account also revokes its Sign in with Apple token. That needs an Apple key on the server and is not built.

## Watch and app connections

Garmin, Strava and WHOOP each connect through their own sign-in page, the same way on iPhone and Android.
Apple Watch is the exception: Apple shares its data only through Apple Health on an iPhone, so Android does not list it.

- `src/wearables.ts` holds the connections. A source shows as connected only when it really is.
- `src/health.ts` reads Apple Health for Apple Watch (read only: workouts, heart rate, resting heart rate, sleep). What Garmin, Strava and WHOOP wrote there is left out.
- `supabase/functions/wearables` (JWT check off because the brands call it) does the sign-in. A brand says "soon" until its secrets exist, then opens without a new build:
  - `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`. Callback domain: `rbnjexnzefwlpkawwstj.supabase.co`. Creating the app needs a Strava subscription.
  - `WHOOP_CLIENT_ID`, `WHOOP_CLIENT_SECRET`. Redirect URL: `https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/wearables/callback/whoop`
  - `GARMIN_CLIENT_ID`, `GARMIN_CLIENT_SECRET`, `GARMIN_PUSH_KEY`. Redirect URL: the same address ending in `/callback/garmin`. Needs approval in the Garmin Connect Developer Program (Starter).
- Strava and WHOOP sign-ins stay in the phone's keychain and the phone reads the data itself.
- Garmin answers no questions, it sends new workouts to us. In Garmin's portal, set activities, sleeps, dailies, deregistrations and user permission changes to **push** to `https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/wearables/push/garmin/<GARMIN_PUSH_KEY>`. They wait in `garmin_workouts` and `garmin_days` for at most 35 days, linked to the Fitdar account. Only workouts from the moment of connecting arrive.

## Checking in

How both sides agree that a workout took place (`supabase/migrations/016_check_in.sql`). It follows from where it happens:

- In person (session, pass, membership, course): the customer shows a QR code and the business scans it (`src/Scanner.tsx`). The 6 digits under it are for when the camera does not work. The app never shows the code to the business. Anything with more than one visit gets a new code after each.
- Online: the digits only. The customer says or sends them to the coach after each session. Online coaching is also confirmed by the coach every month with a button, and has a QR code only for a session in person.
- A session's code works from 2 hours before it starts until 48 hours after it ends. 10 wrong codes in 10 minutes, or 60 in a day, and the business has to wait.

One-on-one services are asked for, not booked at an hour (`is_personal` in the migration, `oneOnOne` in `prototype/app.js`): online coaching, a group size of 1, and what a personal trainer or an online service offers without a group size. The customer writes when suits them, the coach has 24 hours to answer, and for a single session the coach sets the time. Classes keep their fixed hours and 30 minutes. Everything longer than one class (course, pass, membership) also has 24 hours.

Before the first one-on-one training with a coach there is always an intro call (a booking of kind `intro`). The coach sets one price for it (`facts['intro.price']`, 0 is free), the customer agrees to it before the request is sent, and the training can be requested once the call took place. Without a price the coach cannot be sent for approval or receive requests.

## One email, two accounts

The same email can be a trainee and a partner, and they are separate: the side is picked when signing in, each side shows only its own screens, details and requests, and the other one is reached by signing out (or by tapping one of its notifications, which asks first). A trainee's details are in `profiles`; a partner's name, email and phone are in `business_contacts`. `close_account` deletes one and leaves the other.

## Notifications

- `src/notifications.ts`: news and deals from Fitdar. Everyone signed in reads them under the bell; a phone is notified only after its owner said yes. No purchase needed.
- `supabase/functions/notify` sends them, from the founders' dashboard > חדשות, owner and admins only. It goes straight to Apple, free of charge, and needs the secrets `APNS_KEY` (text of the .p8 key) and `APNS_KEY_ID`. Without them the message still shows in the app.
- Android phones need a Firebase project and sending through it: not built.

## Fonts

Rubik, and Tajawal everywhere when the app language is Arabic (also on the map pins). Both are under the SIL Open Font License.

## iPad

The same app and the same screens. `prototype/ipad.css` lays them out for a wide window: the tab bar becomes a menu at
the side (it also stays on the inner pages), the search shows the list and the map together, and pages use two columns
from 1000 points. A window narrower than 700 points (split screen) gets the iPhone layout. The rules are only in the
built app, not in `prototype/index.html`: to see them, run `npm run screens` and open `web-preview/index.html` in a wide window.

## Partners' dashboard on the website

`fitdar-il.vercel.app/partners/` shows the partner side of the app in a browser: the same screens (`prototype/`), `App.tsx` and `src/`.
`web/` holds what a browser does instead of the iPhone. After a change to any of these, run
`npm --prefix web ci && node web/build.js` and commit `website/partners/`. The deployment puts the screens and fonts from `prototype/` next to it.
