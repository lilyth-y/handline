import {
  coupangLuckyEnabled,
  paidAmountKrw,
  paidReadingEnabled,
  tossClientKey,
} from './_lib/env.mjs';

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
  res.statusCode = 200;
  res.end(JSON.stringify({
    paidReading: paid,
    coupangLucky: coupang,
    paidAmountKrw: paid ? paidAmountKrw() : null,
    tossClientKey: paid ? (tossClientKey() || null) : null,
  }));
}