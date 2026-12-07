import crypto from 'crypto';
import { siteOrigin } from '../_lib/env.mjs';
import { paidPaymentsReady } from '../_lib/payments-ready.mjs';
import {
  getProduct,
  rejectClientAmount,
  resolveProductId,
} from '../_lib/product-catalog.mjs';
import { getOrderByOrderId, insertOrder } from '../_lib/supabase.mjs';

const ALLOWED_TYPES = new Set([
  'gold', 'fire', 'moon', 'star', 'wind', 'sun', 'cloud', 'flower', 'rock', 'wave', 'lightning', 'galaxy',
]);

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function validateSnapshot(snap) {
  if (!snap || typeof snap !== 'object') return 'invalid snapshot';
  if (!ALLOWED_TYPES.has(snap.type_id)) return 'invalid type_id';
  if (!snap.features || typeof snap.features !== 'object') return 'invalid features';
  const raw = JSON.stringify(snap);
  if (raw.length > 16384) return 'snapshot too large';
  return null;
}

function isPlayAppRequest(req, body) {
  const h = req.headers['x-hoa-play-app'] || req.headers['X-Hoa-Play-App'];
  if (h === '1' || h === 'true') return true;
  return Boolean(body?.in_play_app);
}

function orderIdFromIdempotency(key) {
  const h = crypto.createHash('sha256').update(String(key)).digest('hex').slice(0, 24);
  return `hoa_idem_${h}`;
}

function newOrderId() {
  return `hoa_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });

  const ready = paidPaymentsReady();
  if (ready.reason === 'disabled') return json(res, 404, { error: 'disabled' });
  if (!ready.ok) {
    return json(res, 503, {
      error: 'payments_not_configured',
      missing: ready.missing,
    });
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return json(res, 400, { error: 'invalid_json' });
  }

  const amountRejected = rejectClientAmount(body);
  if (amountRejected) return json(res, 400, { error: amountRejected });

  if (isPlayAppRequest(req, body)) {
    return json(res, 403, { error: 'play_app_checkout_blocked' });
  }

  const err = validateSnapshot(body?.analysis_snapshot);
  if (err) return json(res, 400, { error: err });

  const productId = resolveProductId(body?.product_id);
  const product = getProduct(productId);
  if (!product) return json(res, 400, { error: 'invalid_product' });

  const amount = product.amountKrw;
  const idemKey = (body?.idempotency_key || req.headers['idempotency-key'] || '').trim();
  let orderId = idemKey ? orderIdFromIdempotency(idemKey) : newOrderId();
  const isTest = Boolean(body?.is_test);

  try {
    let existing = await getOrderByOrderId(orderId);
    if (existing) {
      if (existing.status === 'paid') {
        return json(res, 409, { error: 'order_already_paid', orderId: existing.order_id });
      }
      if (existing.status === 'pending') {
        if (existing.amount !== amount || existing.product_id !== productId) {
          return json(res, 409, { error: 'idempotency_product_mismatch' });
        }
        const origin = siteOrigin();
        return json(res, 200, {
          orderId: existing.order_id,
          amount: existing.amount,
          currency: 'KRW',
          productId: existing.product_id || productId,
          orderName: product.orderName,
          customerName: '손금 이용자',
          successUrl: `${origin}/paid/success/?orderId=${encodeURIComponent(existing.order_id)}`,
          failUrl: `${origin}/paid/fail/?orderId=${encodeURIComponent(existing.order_id)}`,
          reused: true,
        });
      }
      orderId = newOrderId();
    }

    const rows = await insertOrder({
      order_id: orderId,
      product_id: productId,
      amount,
      currency: 'KRW',
      status: 'pending',
      type_id: body.analysis_snapshot.type_id,
      analysis_snapshot: body.analysis_snapshot,
      is_test: isTest,
    });
    const row = Array.isArray(rows) ? rows[0] : rows;
    const origin = siteOrigin();
    json(res, 200, {
      orderId,
      amount,
      currency: 'KRW',
      productId,
      orderName: product.orderName,
      customerName: '손금 이용자',
      successUrl: `${origin}/paid/success/?orderId=${encodeURIComponent(orderId)}`,
      failUrl: `${origin}/paid/fail/?orderId=${encodeURIComponent(orderId)}`,
      id: row?.id,
    });
  } catch (e) {
    console.error('create-order', e);
    if (e.status === 409 && idemKey) {
      try {
        const again = await getOrderByOrderId(orderId);
        if (again?.status === 'pending') {
          const origin = siteOrigin();
          return json(res, 200, {
            orderId: again.order_id,
            amount: again.amount,
            currency: 'KRW',
            productId: again.product_id || productId,
            orderName: product.orderName,
            customerName: '손금 이용자',
            successUrl: `${origin}/paid/success/?orderId=${encodeURIComponent(again.order_id)}`,
            failUrl: `${origin}/paid/fail/?orderId=${encodeURIComponent(again.order_id)}`,
            reused: true,
          });
        }
      } catch { /* fall through */ }
    }
    json(res, e.status === 409 ? 409 : 500, { error: 'create_failed', message: e.message });
  }
}