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

## Owner checklist (manual)

1. **Toss Payments** — merchant signup & review; paste live/test keys into Vercel.
2. **Supabase** — apply migration; store service role key in Vercel only.
3. **Coupang Partners** — signup, create links, fill `coupang-lucky-items.js`.
4. **Legal** — fill business placeholders in terms/footer (`[사업자등록번호…]`); **통신판매업 신고** if required.
5. Set flags to `1` when ready.