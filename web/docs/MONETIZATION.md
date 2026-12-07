# Monetization (paid reading + Coupang lucky items)

Feature flags default **OFF**. Until env vars and links are set, production behaviour is unchanged.

## Environment variables

See `env.monetization.example`. Summary:

| Variable | Purpose |
|----------|---------|
| `ENABLE_PAID_READING` | `1` / `true` to show upsell + enable `/api/paid/*` |
| `PAID_READING_AMOUNT_KRW` | Price in KRW (default `2900`) |
| `TOSS_CLIENT_KEY` | Toss Payments client key (widget) |
| `TOSS_SECRET_KEY` | Toss secret key (server confirm only) |
| `SUPABASE_SERVICE_ROLE_KEY` | Insert/update `paid_readings` |
| `SUPABASE_URL` | Supabase project URL |
| `SITE_ORIGIN` | e.g. `https://hoadosa.com` (redirect URLs) |
| `ENABLE_COUPANG_LUCKY_ITEMS` | `1` / `true` for multi-item lucky block |

## Database

Run SQL in `supabase/migrations/20261207_paid_readings.sql` on the Supabase project (not applied automatically).

## Coupang links

Edit `public/js/coupang-lucky-items.js` — set `url` on each product placeholder.

## Local preview (flags off)

- Paid upsell UI: `/?paid_preview=1` on Korean home after a result.
- Coupang lucky block: `?adpreview=1` (same as ad slots).
- **Play app (TWA) simulation:** `?twa_preview=1` — behaves like the Android app shell (`kr.mboxsol.hoadosa`) for policy testing. Combine with `paid_preview=1` and `adpreview=1` to preview monetization slots without enabling env flags.

## Google Play app (TWA) — stage 1

The Android app wraps `hoadosa.com` as a Trusted Web Activity. **Google Play requires Play Billing for digital goods sold inside the app**, so Toss Payments checkout must not run in that shell.

Client module: `public/js/app-context.js` exports `isInPlayApp()`. Detection uses, in order:

1. `?twa_preview=1` (QA only; does not persist)
2. `sessionStorage` / `localStorage` flag after a real in-app signal (survives in-app navigation)
3. `document.referrer` starting with `android-app://kr.mboxsol.hoadosa`
4. Query fallback: `?src=twa` or `utm_source=twa` (also `play_app`) if the TWA `start_url` adds tracking params
5. `display-mode: standalone` when the referrer is the Android app

When `isInPlayApp()` is true:

- The paid upsell (`#r-paid-upsell`) is hidden; the Toss widget script is never loaded.
- `/paid/success/` and `/paid/fail/` show a short notice instead of checkout. `/paid/view/?orderId=` remains available for already-purchased readings.
- `POST /api/paid/create-order` rejects requests with header `X-Hoa-Play-App: 1` or body `in_play_app: true` (`403 play_app_checkout_blocked`).

Coupang Partners lucky items (`ENABLE_COUPANG_LUCKY_ITEMS`) **may** still show in the app when enabled, with the partners disclosure and a visible **광고** label; links open externally (`target="_blank"` `rel="sponsored noopener"`).

**Stage 2 (not implemented):** in-app paid detailed reading via Google Play Billing / Digital Goods API.

## Owner checklist (manual)

1. **Toss Payments** — merchant signup & review; paste live/test keys into Vercel.
2. **Supabase** — apply migration; store service role key in Vercel only.
3. **Coupang Partners** — signup, create links, fill `coupang-lucky-items.js`.
4. **Legal** — fill business placeholders in terms/footer (`[사업자등록번호…]`); **통신판매업 신고** if required.
5. Set flags to `1` when ready.