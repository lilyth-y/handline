# 손금보는 호아도사 — Android app

Android shell around the existing static web app in `web/public`.
The palm photo is analysed on the device (ONNX / wasm), just like in the browser.
This folder does **not** change the live site or the `main` backend.

- Package id: `kr.mboxsol.hoadosa`
- Launcher name: **Hoa the Fox Sage** (default / English), **손금보는 호아도사** (Korean)
- Target API: 36 (Android 16), minSdk: 24 (Android 7.0)
- Approach: [Capacitor 8](https://capacitorjs.com/) with the site bundled inside the app (not a Trusted Web Activity that only opens hoadosa.com).

## Why Capacitor, not a TWA

Google Play often rejects a “website wrapped in a WebView” when the app adds no
real device features. A TWA that just opens `https://hoadosa.com` is the riskiest
shape. This project instead:

- Ships the full web bundle (model + UI) so a reading works without a network round-trip
- Uses the system camera and gallery pickers (WebView file chooser, with `CAMERA` / media permissions)
- Uses the Android share sheet for result / friend-compare links (`@capacitor/share` fallback)
- Handles the back button through in-app screens (result → capture → intro → exit)
- Shows a fox-mascot splash and launcher icon
- Opens share links (`https://hoadosa.com/s/…` and language prefixes) via App Links when verified
- Shows a small offline banner (analysis still runs on-device)
- Loads **no ads** (AdSense is not allowed inside an app WebView; AdMob is a later decision)

## Build (debug APK)

Requirements: JDK 17 or 21, Android SDK platform 36 + build-tools 36, Node 20+.

```bash
export JAVA_HOME=…          # e.g. /usr/lib/jvm/java-21-openjdk-amd64
export ANDROID_HOME=…       # SDK root
# first time only: install platform-tools, platforms;android-36, build-tools;36.0.0

cd android-app
npm install
npm run build:debug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

`npm run build:debug` copies `web/public` → `www/` (gitignored), injects
`shell/android-shell.js`, runs `npx cap sync android`, then Gradle.

Re-copy icons from the mascot after art changes: `npm run icons`.

## Release AAB (Play Store)

Play requires an **Android App Bundle** (`.aab`), not a raw APK.

1. Create an **upload** keystore **once** and keep it off the repo (password manager / offline backup):

```bash
keytool -genkeypair -v \
  -keystore /secure/path/hoadosa-upload.jks \
  -alias hoadosa-upload \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Hoa the Fox Sage, OU=mbox solutions, O=mbox solutions, L=Seoul, C=KR"
```

2. Export the passwords only in the environment, or in an untracked
   `android/keystore.properties` (never commit this file or the `.jks`):

```bash
export HOADOSA_STORE_FILE=/secure/path/hoadosa-upload.jks
export HOADOSA_STORE_PASSWORD='…'
export HOADOSA_KEY_ALIAS=hoadosa-upload
export HOADOSA_KEY_PASSWORD='…'
cd android-app
npm run build:bundle
# AAB: android/app/build/outputs/bundle/release/app-release.aab
```

3. In Play Console, enroll **Play App Signing**. Upload the AAB; Google holds the
   app-signing key and you keep the upload keystore. If the upload key is lost,
   you request a reset from Play; you cannot recover it from the repo (it is
   never stored here).

4. After Play shows the **app-signing certificate** SHA-256, put it in
   `play/assetlinks.json.example` and publish the file at
   `https://hoadosa.com/.well-known/assetlinks.json` so `/s/*` links open the app
   directly. Until that file is live, Android may show a disambiguation sheet.

See `PLAY_STORE_CHECKLIST.md` for Data safety, content rating, and listing copy.

## Web changes made for this shell

Flagged with `ANDROID-SHELL` in the web sources. Behaviour on hoadosa.com is
unchanged unless `window.HOA_ANDROID_APP` is set (only the Android `www` copy
sets that flag):

1. `web/public/js/app.js` — share / OG URLs use `https://hoadosa.com` inside the app
   so links are never `https://localhost`.
2. `web/public/js/monetize.js` — no AdSense, AdFit, Coupang, or donate slots in the app.
3. `web/public/js/savecard.js` — do not treat the official app WebView as a
   restricted in-app browser (KakaoTalk / Instagram / `; wv)`).

`scripts/sync-www.mjs` also strips the Vercel analytics script and the AdSense
account meta from the copied HTML, and injects `shell/android-shell.js`.
Those HTML edits are **not** applied under `web/`.

## What this folder does not do

- Does not merge to `main` or deploy Vercel / Supabase
- Does not ship ads
- Does not upload palm photos (same as the website)
- Does not commit keystores, passwords, `www/`, or `node_modules/`
