import crypto from 'crypto';
import { tossWebhookSecret } from '../_lib/env.mjs';
import { paidPaymentsReady } from '../_lib/payments-ready.mjs';
import { confirmPaidOrder } from '../_lib/confirm-order.mjs';

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function verifySignature(rawBody, signatureHeader, secret) {
  if (!secret || !signatureHeader) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('base64');
  try {
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(String(signatureHeader)));
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });

  const ready = paidPaymentsReady();
  if (ready.reason === 'disabled') return json(res, 404, { error: 'disabled' });
  if (!ready.ok) return json(res, 503, { error: 'payments_not_configured' });

  const secret = tossWebhookSecret();
  const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {});
  const sig = req.headers['toss-signature'] || req.headers['Toss-Signature'];
  if (secret && !verifySignature(raw, sig, secret)) {
    return json(res, 401, { error: 'invalid_signature' });
  }

  let event;
  try {
    event = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return json(res, 400, { error: 'invalid_json' });
  }

  const data = event?.data;
  const paymentKey = data?.paymentKey;
  const orderId = data?.orderId;
  const totalAmount = data?.totalAmount;

  if (!paymentKey || !orderId) {
    return json(res, 200, { ok: true, ignored: true });
  }

  try {
    const result = await confirmPaidOrder({
      paymentKey,
      orderId,
      amountFromClient: totalAmount,
    });
    json(res, 200, { ok: true, status: result.status, orderId: result.orderId });
  } catch (e) {
    console.error('webhook confirm', e);
    if (e.code === 'order_not_found') return json(res, 404, { error: e.code });
    if (e.status && e.status < 500) return json(res, e.status, { error: e.code || 'webhook_failed' });
    json(res, 502, { error: 'webhook_failed', message: e.message });
  }
}