// Fetches server flags (paid reading, coupang lucky items). Cached per page load.

let cache = null;

export async function loadSiteConfig() {
  if (cache) return cache;
  try {
    const r = await fetch('/api/config', { credentials: 'omit', cache: 'no-store' });
    if (!r.ok) throw new Error(String(r.status));
    cache = await r.json();
  } catch {
    cache = {
      paidReading: false,
      coupangLucky: false,
      showBusinessInfo: false,
      paidAmountKrw: null,
      productId: 'detailed_reading',
      products: [],
      tossClientKey: null,
      businessFooterHtml: null,
      paymentsReady: false,
    };
  }
  return cache;
}

export function wantPaidPreview() {
  try {
    return new URLSearchParams(location.search).get('paid_preview') === '1';
  } catch {
    return false;
  }
}