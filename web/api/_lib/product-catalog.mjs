/**
 * Paid products — single source of truth for order name, amount, and feature flags.
 * Env overrides: PAID_PRODUCT_<ID>_KRW (e.g. PAID_PRODUCT_DETAILED_READING_KRW).
 * Legacy: PAID_READING_AMOUNT_KRW applies to detailed_reading when product override unset.
 */

function envProductAmount(productId, defaultKrw) {
  const specific = process.env[`PAID_PRODUCT_${productId.toUpperCase()}_KRW`];
  if (specific != null && String(specific).trim() !== '') {
    const n = Number(specific);
    if (Number.isFinite(n) && n > 0) return Math.round(n);
  }
  if (productId === 'detailed_reading') {
    const legacy = process.env.PAID_READING_AMOUNT_KRW;
    if (legacy != null && String(legacy).trim() !== '') {
      const n = Number(legacy);
      if (Number.isFinite(n) && n > 0) return Math.round(n);
    }
  }
  return defaultKrw;
}

function truthy(v) {
  return /^(1|true|yes|on)$/i.test(String(v || '').trim());
}

/** @typedef {{ id: string, orderName: string, amountKrw: number, enabled: boolean, delivers: 'detailed_reading' }} Product */

/** @type {Record<string, Omit<Product, 'amountKrw'> & { defaultAmountKrw: number }>} */
const CATALOG_DEF = {
  detailed_reading: {
    id: 'detailed_reading',
    orderName: '호아 도사 상세 손금 풀이',
    defaultAmountKrw: 2900,
    enabled: true,
    delivers: 'detailed_reading',
  },
  bundle_compatibility: {
    id: 'bundle_compatibility',
    orderName: '호아 도사 상세 풀이 + 궁합 패키지',
    defaultAmountKrw: 5900,
    enabled: truthy(process.env.PAID_BUNDLE_ENABLED),
    delivers: 'detailed_reading',
  },
};

/** @returns {Product[]} */
export function listSellableProducts() {
  return Object.values(CATALOG_DEF)
    .filter((p) => p.enabled)
    .map((p) => ({
      id: p.id,
      orderName: p.orderName,
      amountKrw: envProductAmount(p.id, p.defaultAmountKrw),
      enabled: true,
      delivers: p.delivers,
    }));
}

/** @returns {Product | null} */
export function getProduct(productId) {
  const def = CATALOG_DEF[productId];
  if (!def || !def.enabled) return null;
  return {
    id: def.id,
    orderName: def.orderName,
    amountKrw: envProductAmount(def.id, def.defaultAmountKrw),
    enabled: true,
    delivers: def.delivers,
  };
}

export function resolveProductId(raw) {
  const id = String(raw || 'detailed_reading').trim();
  if (!id) return 'detailed_reading';
  return id;
}

export function rejectClientAmount(body) {
  if (body?.amount != null || body?.amountKrw != null || body?.price != null) {
    return 'client_amount_not_allowed';
  }
  return null;
}