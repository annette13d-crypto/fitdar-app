# Fitdar iPhone app

Expo SDK 58 project. The app shows the Hebrew screens from `prototype/` inside a native shell
(icon, launch screen, haptics, safe areas). Everything is bundled, so it works offline.
Accounts, profiles, places, the map, a partner's own page and watch connections are real. Bookings, charges and
QR scan wait for payments. Someone looking around without an account sees sample places.

- Bundle ID: `com.fitdar.app` (can change until the first upload, not after)
- `npm run screens` rebuilds the app screens and the home-screen web app (`web-preview/`, not committed) after `prototype/` changes
- `npm run typecheck`

## Upload to TestFlight

Open https://launch.expo.dev, choose this repository and sign in with the Apple account that has the
developer membership (team `XLYSZ463S7`). Then add yourself as an internal tester in
App Store Connect > TestFlight. Internal testing needs no Apple review.

## Accounts and payments

Supabase project `fitdar`. Apply `supabase/migrations/` in order before releasing a build that uses them.
The screens talk to these files through messages handled in `App.tsx`:

- `src/auth.ts`: Google, Apple, a code by email, or email and password. Nothing is sent by SMS: it costs money, so phone numbers are saved but not verified. Links in our emails open the app at `fitdar://auth`.
- `src/account.ts`: profile (photo, name, phone, email and city are required for trainees), partner business, deletion.
  Deletion takes effect after 30 days unless the person signs in and keeps the account. A nightly job erases what is due.
- `src/payments.ts`: saved cards (type, last 4 digits and expiry only) and invoices. Grow takes the charge, stores the card and issues the invoice; the server that writes these rows is not built yet, so real accounts see empty lists.
- `src/places.ts`: businesses for the lists and the map, read again on every visit to those screens. Our staff (a `staff_role` in `profiles`) add and approve businesses in the app under Profile > ניהול עסקים. What staff add is public at once, what partners register waits for approval.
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

- `src/health.ts` reads Apple Health (read only: workouts, heart rate, resting heart rate, sleep). Garmin Connect, Strava and WHOOP can write to Apple Health, so all four buttons work through it. Garmin has no direct sign-in here: its business API needs approval and a server that receives pushed data.
- `src/wearables.ts` holds the connections. A source shows as connected only when its data was really found.
- `supabase/functions/wearables` (deployed on the `fitdar` project, JWT check off because Strava and WHOOP call it from a browser) does the direct sign-in for Strava and WHOOP. It is off until these secrets exist, then the buttons switch to it without a new build: `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`, `WHOOP_CLIENT_ID`, `WHOOP_CLIENT_SECRET`.
  - Strava callback domain: `rbnjexnzefwlpkawwstj.supabase.co`
  - WHOOP redirect URL: `https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/wearables/callback/whoop`
