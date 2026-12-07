import { paidPaymentsReady } from '../_lib/payments-ready.mjs';
import { paidRefundSecret } from '../_lib/env.mjs';
import { getOrderByOrderId, updateOrder } from '../_lib/supabase.mjs';
import { cancelTossPayment } from '../_lib/toss.mjs';

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function authorizeRefund(req) {
  const secret = paidRefundSecret();
  if (!secret) return false;
  const auth = req.headers.authorization || req.headers.Authorization || '';
  const m = /^Bearer\s+(.+)$/i.exec(auth);
  return m && m[1] === secret;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });

  const ready = paidPaymentsReady();
  if (ready.reason === 'disabled') return json(res, 404, { error: 'disabled' });
  if (!ready.ok) return json(res, 503, { error: 'payments_not_configured', missing: ready.missing });
  if (!authorizeRefund(req)) return json(res, 401, { error: 'unauthorized' });

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return json(res, 400, { error: 'invalid_json' });
  }

  const orderId = body?.orderId || body?.order_id;
  const cancelReason = body?.cancelReason || body?.reason || '운영자 환불';
  if (!orderId) return json(res, 400, { error: 'missing_orderId' });

  const order = await getOrderByOrderId(String(orderId));
  if (!order) return json(res, 404, { error: 'order_not_found' });
  if (order.status === 'cancelled') {
    return json(res, 200, { status: 'cancelled', orderId: order.order_id, idempotent: true });
  }
  if (order.status !== 'paid' || !order.toss_payment_key) {
    return json(res, 400, { error: 'not_refundable', status: order.status });
  }

  try {
    const toss = await cancelTossPayment({
      paymentKey: order.toss_payment_key,
      cancelReason,
      cancelAmount: order.amount,
    });
    await updateOrder(order.order_id, { status: 'cancelled' });
    json(res, 200, {
      status: 'cancelled',
      orderId: order.order_id,
      toss,
    });
  } catch (e) {
    console.error('cancel', e);
    json(res, e.status && e.status < 500 ? e.status : 502, {
      error: 'cancel_failed',
      message: e.message,
      code: e.data?.code,
    });
  }
}