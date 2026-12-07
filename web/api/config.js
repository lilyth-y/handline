import { BUSINESS_INFO, formatBusinessFooterHtml } from './_lib/business-info.mjs';
import {
  coupangLuckyEnabled,
  paidReadingEnabled,
  showBusinessInfo,
  tossClientKey,
} from './_lib/env.mjs';
import { listSellableProducts } from './_lib/product-catalog.mjs';
import { paidPaymentsReady } from './_lib/payments-ready.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'method_not_allowed' }));
    return;
  }
  const paid = paidReadingEnabled();
  const coupang = coupangLuckyEnabled();
  const showBiz = paid || showBusinessInfo();
  const products = paid ? listSellableProducts().map(({ id, orderName, amountKrw }) => ({
    id,
    orderName,
    amountKrw,
  })) : [];
  const detailed = products.find((p) => p.id === 'detailed_reading');
  const ready = paidPaymentsReady();

  res.statusCode = 200;
  res.end(JSON.stringify({
    paidReading: paid,
    coupangLucky: coupang,
    showBusinessInfo: showBiz,
    businessFooterHtml: showBiz ? formatBusinessFooterHtml(BUSINESS_INFO) : null,
    businessInfo: showBiz ? BUSINESS_INFO : null,
    products,
    paidAmountKrw: detailed?.amountKrw ?? null,
    productId: detailed?.id ?? 'detailed_reading',
    tossClientKey: paid && ready.ok ? (tossClientKey() || null) : null,
    paymentsReady: paid ? ready.ok : false,
    paymentsConfigMissing: paid && !ready.ok ? ready.missing : null,
  }));
}