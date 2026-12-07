# Monetization (paid reading + Coupang lucky items)

Feature flags default **OFF**. Until env vars and links are set, production behaviour is unchanged.

## Environment variables

See `env.monetization.example`. Summary:

| Variable | Purpose |
|----------|---------|
| `ENABLE_PAID_READING` | `1` / `true` to show upsell + enable `/api/paid/*` |
| `SHOW_BUSINESS_INFO` | `1` / `true` to show footer business block without turning on checkout (default off) |
| `TOSS_CLIENT_KEY` | Toss Payments **client** key (widget only; safe to expose to browser when paid flag on) |
| `TOSS_SECRET_KEY` | Toss **secret** key — server confirm/cancel/webhook only; never expose to client |
| `TOSS_WEBHOOK_SECRET` | Optional HMAC secret for `POST /api/paid/webhook` (`Toss-Signature` header) |
| `PAID_REFUND_SECRET` | Bearer token for `POST /api/paid/cancel` (admin refund) |
| `PAID_READING_AMOUNT_KRW` | Legacy override for `detailed_reading` catalog price (default catalog **3900**) |
| `PAID_PRODUCT_DETAILED_READING_KRW` | Per-product override (preferred) |
| `PAID_PRODUCT_BUNDLE_COMPATIBILITY_KRW` | Bundle price when `PAID_BUNDLE_ENABLED=1` |
| `PAID_BUNDLE_ENABLED` | `1` to sell optional bundle SKU (default off) |
| `SUPABASE_SERVICE_ROLE_KEY` | Insert/update `paid_readings` |
| `SUPABASE_URL` | Supabase project URL |
| `SITE_ORIGIN` | e.g. `https://hoadosa.com` (redirect URLs) |
| `ENABLE_COUPANG_LUCKY_ITEMS` | `1` / `true` for multi-item lucky block |

Aliases still accepted: `TOSS_PAYMENTS_CLIENT_KEY`, `TOSS_PAYMENTS_SECRET_KEY`, `PAID_ADMIN_SECRET` (refund).

### Toss test keys (docs / sandbox only)

Use keys from [Toss Payments 개발자센터](https://docs.tosspayments.com/) test merchant docs. **Never commit live keys.** Example shape in `env.monetization.example`:

- `TOSS_CLIENT_KEY=test_ck_…`
- `TOSS_SECRET_KEY=test_sk_…`

When `ENABLE_PAID_READING=1` but keys or Supabase service role are missing, `/api/paid/create-order` and `/api/paid/confirm` return `503 payments_not_configured`.

## Product catalog

Single source of truth: `api/_lib/product-catalog.mjs`.

| Product ID | Default price (KRW) | Notes |
|------------|---------------------|--------|
| `detailed_reading` | 3,900 | 상세 손금 풀이 (launch proposal) |
| `bundle_compatibility` | 5,900 | Optional; `PAID_BUNDLE_ENABLED=1` only |

Server always sets amount from catalog; client-sent `amount` / `price` is rejected (`400 client_amount_not_allowed`). `/api/config` exposes `products[]` when paid flag is on.

## Business disclosure

Constants: `api/_lib/business-info.mjs` (`mailOrderReportNumber` placeholder `[신고번호]` until 통신판매업 신고 완료).

Footer HTML is injected client-side via `/js/business-footer.js` when `ENABLE_PAID_READING` or `SHOW_BUSINESS_INFO` is on.

## Database

1. `supabase/migrations/20261207_paid_readings.sql` — orders table  
2. `supabase/migrations/20261208_paid_readings_product_id.sql` — `product_id` column  

Apply manually in Supabase SQL editor (not auto-applied on deploy).

### Paid reading demand test (Dec 7–21, 2026 KST)

Unchanged: while `ENABLE_PAID_READING` is **off**, the result screen shows the paid-interest card (`paid-interest.js`). See previous migration `20261207_paid_interest.sql`.

## API routes (paid flag on)

| Method | Path | Role |
|--------|------|------|
| POST | `/api/paid/create-order` | Create pending order; `Idempotency-Key` / `idempotency_key` for safe retries |
| POST | `/api/paid/confirm` | Toss confirm + generate reading (idempotent if already paid) |
| GET | `/api/paid/reading?orderId=` | Fetch paid reading |
| POST | `/api/paid/cancel` | Full cancel/refund via Toss (Bearer `PAID_REFUND_SECRET`) |
| POST | `/api/paid/webhook` | Optional async confirm (signature if `TOSS_WEBHOOK_SECRET` set) |

## Legal pages (draft)

- `/terms/` — 이용약관 (paid clauses draft)  
- `/refund/` — 환불정책 (draft; legal review recommended)  
- `/privacy/` — PG processing section for Toss  

Checkout requires consent checkbox (digital content withdrawal limit).

## Coupang links

Edit `public/js/coupang-lucky-items.js` — set `url` on each product placeholder.

## Local preview (flags off)

- Paid upsell UI: `/?paid_preview=1` on Korean home after a result.
- Business footer: set `SHOW_BUSINESS_INFO=1` locally or use paid preview + mock config.
- Coupang lucky block: `?adpreview=1`
- **Play app (TWA) simulation:** `?twa_preview=1` — see below.

## Google Play app (TWA) — stage 1

Unchanged: `isInPlayApp()` hides upsell; `create-order` returns `403 play_app_checkout_blocked`.

## Go-live checklist

1. Apply Supabase migrations (`paid_readings` + `product_id`).
2. Toss live keys in Vercel; webhook URL optional → `https://hoadosa.com/api/paid/webhook`.
3. Set `mailOrderReportNumber` + `businessVerifyUrl` in `business-info.mjs` (or future env-driven config).
4. Set `ENABLE_PAID_READING=1` (and `SHOW_BUSINESS_INFO=1` if footer needed before paid).
5. Legal review of `/terms/`, `/refund/`, consent copy.

### Toss test card checklist (sandbox)

1. `ENABLE_PAID_READING=1`, test keys, service role on local `node tools/serve.mjs`.
2. Korean result → paid upsell → consent checked → pay.
3. Use Toss test card from docs (success / fail scenarios).
4. Success redirect → `/paid/success/` → `POST /api/paid/confirm` → reading HTML.
5. Repeat confirm same `orderId` → idempotent `paid` (no double charge).
6. `?twa_preview=1` → upsell hidden; `create-order` 403 with play markers.
7. Admin: `curl -X POST /api/paid/cancel -H "Authorization: Bearer $PAID_REFUND_SECRET" -d '{"orderId":"…"}'`.

## Owner checklist (manual)

1. **Toss Payments** — merchant signup & review; paste live/test keys into Vercel.
2. **Supabase** — apply migrations; store service role key in Vercel only.
3. **Coupang Partners** — signup, create links, fill `coupang-lucky-items.js`.
4. **Legal** — 통신판매업 신고번호 in `business-info.mjs`; counsel review drafts.
5. Set flags when ready.