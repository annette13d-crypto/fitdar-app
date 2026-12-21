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
