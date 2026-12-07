import { confirmPaidOrder } from '../_lib/confirm-order.mjs';
import { paidPaymentsReady } from '../_lib/payments-ready.mjs';

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });

  const ready = paidPaymentsReady();
  if (ready.reason === 'disabled') return json(res, 404, { error: 'disabled' });
  if (!ready.ok) {
    return json(res, 503, { error: 'payments_not_configured', missing: ready.missing });
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return json(res, 400, { error: 'invalid_json' });
  }

  const { paymentKey, orderId, amount } = body || {};
  if (!paymentKey || !orderId) return json(res, 400, { error: 'missing_fields' });

  try {
    const result = await confirmPaidOrder({ paymentKey, orderId, amountFromClient: amount });
    json(res, 200, result);
  } catch (e) {
    console.error('confirm', e);
    if (e.code === 'amount_mismatch') {
      return json(res, 400, { error: e.code, expected: e.expected, got: e.got });
    }
    const orderIdStr = String(orderId);
    if (e.code && e.status && e.status < 500) {
      try {
        const { updateOrder } = await import('../_lib/supabase.mjs');
        await updateOrder(orderIdStr, { status: 'failed' });
      } catch { /* ignore */ }
      return json(res, e.status, { error: e.code, message: e.message });
    }
    try {
      const { updateOrder } = await import('../_lib/supabase.mjs');
      await updateOrder(orderIdStr, { status: 'failed' });
    } catch { /* ignore */ }
    json(res, 502, {
      error: 'confirm_failed',
      message: e.message,
      code: e.data?.code,
    });
  }
}