# Fitdar iPhone app

Expo SDK 58 project. The app shows the Hebrew screens from `prototype/` inside a native shell
(icon, launch screen, haptics, safe areas). Everything is bundled, so it works offline.
Data, sign-in, payments, map and QR scan are still sample screens, not live features.

- Bundle ID: `com.fitdar.app` (can change until the first upload, not after)
- `npm run screens` rebuilds the app screens and the home-screen web app (`web-preview/`, not committed) after `prototype/` changes
- `npm run typecheck`

## Upload to TestFlight

Open https://launch.expo.dev, choose this repository and sign in with the Apple account that has the
developer membership (team `XLYSZ463S7`). Then add yourself as an internal tester in
App Store Connect > TestFlight. Internal testing needs no Apple review.

## Sign-in (Google and Apple)

`src/auth.ts` signs people in with Supabase (project `fitdar`). The screens talk to it through `auth:*` messages handled in `App.tsx`.

Supabase settings it needs, under Authentication:

- **Apple** provider on, with Client ID `com.fitdar.app` (native sign-in, no secret key).
- **Google** provider on, with the ID and secret of a "Web application" client from Google Cloud. Its redirect URI is `https://rbnjexnzefwlpkawwstj.supabase.co/auth/v1/callback`.
- **URL Configuration**: `fitdar://auth` in Redirect URLs.

## Watch and app connections

- `src/health.ts` reads Apple Health (read only: workouts, heart rate, resting heart rate, sleep). Garmin Connect, Strava and WHOOP can write to Apple Health, so all four buttons work through it. Garmin has no direct sign-in here: its business API needs approval and a server that receives pushed data.
- `src/wearables.ts` holds the connections. A source shows as connected only when its data was really found.
- `supabase/functions/wearables` (deployed on the `fitdar` project, JWT check off because Strava and WHOOP call it from a browser) does the direct sign-in for Strava and WHOOP. It is off until these secrets exist, then the buttons switch to it without a new build: `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`, `WHOOP_CLIENT_ID`, `WHOOP_CLIENT_SECRET`.
  - Strava callback domain: `rbnjexnzefwlpkawwstj.supabase.co`
  - WHOOP redirect URL: `https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/wearables/callback/whoop`
