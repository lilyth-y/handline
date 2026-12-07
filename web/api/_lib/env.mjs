const truthy = (v) => /^(1|true|yes|on)$/i.test(String(v || '').trim());

export function paidReadingEnabled() {
  return truthy(process.env.ENABLE_PAID_READING);
}

export function coupangLuckyEnabled() {
  return truthy(process.env.ENABLE_COUPANG_LUCKY_ITEMS);
}

export function showBusinessInfo() {
  return truthy(process.env.SHOW_BUSINESS_INFO);
}

/** @deprecated Prefer product-catalog getProduct('detailed_reading') */
export function paidAmountKrw() {
  const n = Number(process.env.PAID_READING_AMOUNT_KRW || 3900);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 3900;
}

export function paidRefundSecret() {
  return (process.env.PAID_REFUND_SECRET || process.env.PAID_ADMIN_SECRET || '').trim();
}

export function tossWebhookSecret() {
  return (process.env.TOSS_WEBHOOK_SECRET || '').trim();
}

export function tossClientKey() {
  return (process.env.TOSS_CLIENT_KEY || process.env.TOSS_PAYMENTS_CLIENT_KEY || '').trim();
}

export function tossSecretKey() {
  return (process.env.TOSS_SECRET_KEY || process.env.TOSS_PAYMENTS_SECRET_KEY || '').trim();
}

export function supabaseUrl() {
  return (process.env.SUPABASE_URL || 'https://fxyffslmgnxznptbobee.supabase.co').trim();
}

export function supabaseServiceKey() {
  return (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
}

export function siteOrigin() {
  return (process.env.SITE_ORIGIN || 'https://hoadosa.com').replace(/\/$/, '');
}