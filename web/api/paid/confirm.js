import { generateDetailedReading, readingToHtml } from '../../lib/detailed-reading.mjs';
import { paidAmountKrw, paidReadingEnabled } from '../_lib/env.mjs';
import { getOrderByOrderId, updateOrder } from '../_lib/supabase.mjs';
import { confirmTossPayment } from '../_lib/toss.mjs';

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });
  if (!paidReadingEnabled()) return json(res, 404, { error: 'disabled' });

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return json(res, 400, { error: 'invalid_json' });
  }

  const { paymentKey, orderId, amount } = body || {};
  if (!paymentKey || !orderId || amount == null) return json(res, 400, { error: 'missing_fields' });

  const order = await getOrderByOrderId(String(orderId));
  if (!order) return json(res, 404, { error: 'order_not_found' });
  if (order.status === 'paid' && order.detailed_reading) {
    return json(res, 200, {
      status: 'paid',
      orderId: order.order_id,
      reading: order.detailed_reading,
      html: order.detailed_reading.html || readingToHtml(order.detailed_reading),
    });
  }

  const expected = order.amount;
  const got = Number(amount);
  if (got !== expected) {
    return json(res, 400, { error: 'amount_mismatch', expected, got });
  }

  try {
    const payment = await confirmTossPayment({
      paymentKey: String(paymentKey),
      orderId: String(orderId),
      amount: expected,
    });
    if (payment?.totalAmount != null && Number(payment.totalAmount) !== expected) {
      return json(res, 400, { error: 'toss_amount_mismatch' });
    }

    const reading = generateDetailedReading(order.analysis_snapshot);
    const html = readingToHtml(reading);
    const payload = { ...reading, html };

    await updateOrder(order.order_id, {
      status: 'paid',
      toss_payment_key: String(paymentKey),
      toss_order_id: payment?.orderId || String(orderId),
      detailed_reading: payload,
      paid_at: new Date().toISOString(),
    });

    json(res, 200, { status: 'paid', orderId: order.order_id, reading: payload, html });
  } catch (e) {
    console.error('confirm', e);
    try {
      await updateOrder(order.order_id, { status: 'failed' });
    } catch { /* ignore */ }
    json(res, e.status && e.status < 500 ? e.status : 502, {
      error: 'confirm_failed',
      message: e.message,
      code: e.data?.code,
    });
  }
}