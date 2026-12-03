# Play Store checklist — 손금보는 호아도사 (Hoa the Fox Sage)

Package name: `kr.mboxsol.hoadosa`  
Privacy policy (already live): https://hoadosa.com/privacy/  
Developer / company: mbox solutions

This is a draft for the owner to copy into Play Console. Confirm every answer
before submitting. Entertainment only: no medical claim, no guaranteed outcome.

## Target API

New apps and updates submitted to Play must target **API 36 (Android 16)** as of
31 August 2026. This project already sets `compileSdk` / `targetSdk` to 36
(`android/variables.gradle`). `minSdk` is 24.

Play accepts an **AAB** only (not a debug or unsigned APK). See `README.md` for
the signed-bundle commands and Play App Signing.

## Store listing drafts

### English

- **App name:** Hoa the Fox Sage
- **Short description (80 characters max):**
  Free palm reading on your phone. A fox sage, twelve types, four luck scores.
- **Full description:**

  Hoa the Fox Sage looks at a photo of your palm and gives a playful reading
  right on your phone.

  Take a photo or pick one from your gallery. The app finds the main palm lines
  and shows one of twelve fox types, plus light-hearted scores for wealth, love,
  health, and work. You can save a result card and send a link so a friend can
  compare types with you.

  Your palm photo is analysed on this device. It is not uploaded. You can turn
  off the optional anonymous number summary in the in-app privacy screen.

  This is for entertainment only. It is not a medical, financial, or legal
  service, and it does not guarantee any result in real life.

- **Category:** Entertainment
- **Tags (suggestions):** palm reading, fortune, entertainment, fox

### Korean

- **앱 이름:** 손금보는 호아도사
- **짧은 설명 (80자 이내):**
  손바닥 사진으로 보는 무료 손금. 열두 여우 유형과 네 가지 운세 별점.
- **자세한 설명:**

  호아 도사가 손바닥 사진 한 장으로 재미 삼아 손금을 봐 드려요. 모든 분석은
  이 휴대전화 안에서 이뤄집니다.

  카메라로 찍거나 앨범에서 고르면, 앱이 주요 손금선을 찾아 열두 가지 여우
  유형 중 하나를 알려 주고, 재물·연애·건강·직업운을 별점으로 보여 줍니다.
  결과 카드를 저장하거나, 링크를 보내 친구와 유형을 비교할 수도 있어요.

  손바닥 사진은 서버로 보내지 않습니다. 익명 측정 숫자 제공은 앱 안 개인정보
  안내에서 끌 수 있어요.

  이 앱은 오락용입니다. 의학·금융·법률 자문이 아니며, 실제 결과를 보장하지
  않습니다.

## Graphic sizes

Upload these in Play Console (drafts generated under `android-app/play/`):

| Asset | Requirement | Draft in this repo |
|---|---|---|
| High-res icon | 512 × 512 PNG, 32-bit, up to 1024 KB | `play/icon-512.png` |
| Feature graphic | 1024 × 500, JPEG or 24-bit PNG **without alpha** | `play/feature-graphic-1024x500.png` |
| Phone screenshots | At least 2 (up to 8). 16:9 or 9:16. Each side between 320 px and 3840 px | Capture on a phone or emulator after install (home, photo pick, result) |
| 7-inch / 10-inch tablet screenshots | Optional | — |
| Promo video | Optional | — |

Recreate icon / feature graphic after art changes: `npm run icons` from `android-app/`.

## Data safety questionnaire (draft answers)

Source of truth: https://hoadosa.com/privacy/ and the in-app privacy screen.
Turn this into Play Console answers carefully; the wording below is a guide,
not a substitute for reading each question.

### Photos and videos

- **Collected?** No. A palm photo is chosen on the device and analysed there
  (ONNX model in the app). It is not uploaded, stored on a server, or attached
  to an account.
- Do **not** declare “Photos and videos” as collected data.

### Personal info, financial, health, contacts, location, files, audio, calendar, app activity IDs

- **Name, email, account, phone number, payment info:** not collected. There is
  no sign-in and no in-app purchase in this version.
- **Health / medical:** not collected. A palm reading is entertainment, not a
  health measurement. Do not classify it as health data.
- **Approximate or precise location:** the official app does **not** ship Vercel
  Web Analytics. Do not declare location.
- **Device or other IDs:** the app does not create an advertising ID or a
  persistent device id. Anonymous measurement rows include only a coarse
  client hint (`mobile` / `desktop` / `kakao` / `other`), not a device id.

### App activity / analytics (optional, user can turn off)

After a successful reading (two or more lines found), the app **may** send one
small JSON row (~1.8 KB) to the operator’s Supabase project. This is the same
optional “익명 측정값” feature as the website.

- **What is sent:** numeric line measurements (ratios, not coordinates),
  relations, palm-size scalars, star ratings, fox type id, photo width/height,
  line count, app/model/calibration versions, a coarse client hint, an optional
  referral tag (`blog`, `share`, …), and a date (not a time). A short hash of
  the photo is kept only in that session on the device to avoid sending the
  same photo twice — the hash is not stored on the server as a user id.
- **What is not sent:** the photo, masks, file name, IP (no IP column), device
  id, account, or exact timestamp.
- **Purpose:** analytics / improving the in-app “상위 %” reference — not
  advertising, not personalisation for a third party, not sold.
- **Declared in Play:** treat this as collected **App activity** (or
  “Other app performance data” if that matches the current form), collected
  **optionally**, used for **App functionality** / **Analytics**.
- **Shared with third parties?** No sale. The row is stored in the operator’s
  own Supabase database (Seoul region). Typical answer: *not shared with third
  parties* (service providers that only process on your behalf are usually
  described in the privacy policy, not as “sold”).
- **Encrypted in transit?** Yes (HTTPS).
- **Users can request deletion?** There is no account. Rows are not tied to a
  person, so a user cannot look up “their” row. Be honest in the form: no
  account-based deletion; collection can be switched off on the device.
- **Opt-out:** the capture screen and the privacy screen have a toggle
  (default on). Off is remembered as `localStorage.hoa_collect = off` on that
  device. Disclose this in Data safety and point to https://hoadosa.com/privacy/.

### Security practices

- Data is encrypted in transit.
- The app does not use a sign-in, so “independent security review” and
  “account deletion URL” usually do not apply.
- `android:allowBackup` is false, so palm photos in the WebView cache are not
  included in automatic device backups.

## Content rating (IARC questionnaire — expected answers)

Complete the official questionnaire in Play Console; do not guess if a question
differs. Likely rating: **Everyone** / equivalent, if answers match below.

- Category: entertainment / lifestyle-style fun, not a game that needs a
  separate game rating unless the form asks you to classify it as a game
  (it is not a game).
- Violence, blood, weapons, shock: no.
- Sexual content, nudity, dating as a romantic service: no. Users photograph
  their own palm; photos stay on the device and are not published in the app.
- Profanity, drugs, tobacco, alcohol, gambling, real-money play: no.
- User-to-user chat, unmoderated UGC feed: no. Sharing is a link / system
  share sheet the user chooses to send. The app does not host a social feed.
- Age-restricted content or ads in the app: **no ads in this app version**.
- Medical advice: **no**. Do not describe the app as diagnosis or treatment.

## App Links

Manifest already declares `https://hoadosa.com/s/*` (and `/en/s/`, `/ja/s/`,
`/zh-tw/s/`, plus `www` and the older `hoa-palm.vercel.app` host). After Play
App Signing is on:

1. Copy the **app-signing** SHA-256 (not only the upload-key SHA-256) from
   Play Console → Test and release → App integrity.
2. Fill `play/assetlinks.json.example`.
3. Publish it at `https://hoadosa.com/.well-known/assetlinks.json` (and on the
   Vercel host if those links should verify too).
4. This is a **live-site** change — do it only with an explicit OK.

Until then, tapping a share link may ask which app should open it.

## Ads

Do not enable AdSense or AdFit inside this app. AdMob (if wanted later) is a
separate Play / policy decision and needs its own Data safety updates.

## Before the first upload

- [ ] Play Console developer account is active (mbox solutions) and the
      package name `kr.mboxsol.hoadosa` is still available
- [ ] Upload keystore created and backed up off-repo
- [ ] Signed AAB built with the env vars in `README.md`
- [ ] Play App Signing accepted
- [ ] Privacy policy URL saved in the store listing and Data safety
- [ ] Listing uses the entertainment disclaimer (both languages)
- [ ] At least two phone screenshots (home, result recommended)
- [ ] Content rating questionnaire completed
- [ ] Data safety matches the privacy page and the opt-out toggle
- [ ] No medical / guarantee wording in any locale
