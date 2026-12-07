import { tossSecretKey } from './env.mjs';

export async function confirmTossPayment({ paymentKey, orderId, amount }) {
  const secret = tossSecretKey();
  if (!secret) throw new Error('TOSS_SECRET_KEY not configured');
  const auth = Buffer.from(`${secret}:`).toString('base64');
  const r = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ paymentKey, orderId, amount }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(data?.message || data?.code || `Toss confirm ${r.status}`);
    err.status = r.status;
    err.data = data;
    throw err;
  }
  return data;
}

export async function cancelTossPayment({ paymentKey, cancelReason, cancelAmount }) {
  const secret = tossSecretKey();
  if (!secret) throw new Error('TOSS_SECRET_KEY not configured');
  const auth = Buffer.from(`${secret}:`).toString('base64');
  const body = { cancelReason: String(cancelReason || '구매자 요청') };
  if (cancelAmount != null) body.cancelAmount = Number(cancelAmount);
  const r = await fetch(`https://api.tosspayments.com/v1/payments/${encodeURIComponent(paymentKey)}/cancel`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(data?.message || data?.code || `Toss cancel ${r.status}`);
    err.status = r.status;
    err.data = data;
    throw err;
  }
  return data;
}

export async function getTossPayment(paymentKey) {
  const secret = tossSecretKey();
  if (!secret) throw new Error('TOSS_SECRET_KEY not configured');
  const auth = Buffer.from(`${secret}:`).toString('base64');
  const r = await fetch(`https://api.tosspayments.com/v1/payments/${encodeURIComponent(paymentKey)}`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(data?.message || data?.code || `Toss get ${r.status}`);
    err.status = r.status;
    err.data = data;
    throw err;
  }
  return data;
}