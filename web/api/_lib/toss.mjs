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