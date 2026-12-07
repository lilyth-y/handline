import crypto from 'crypto';
import { paidAmountKrw, paidReadingEnabled, siteOrigin } from '../_lib/env.mjs';
import { insertOrder } from '../_lib/supabase.mjs';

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

  if (isPlayAppRequest(req, body)) {
    return json(res, 403, { error: 'play_app_checkout_blocked' });
  }

  const err = validateSnapshot(body?.analysis_snapshot);
  if (err) return json(res, 400, { error: err });

  const amount = paidAmountKrw();
  const orderId = `hoa_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  const isTest = Boolean(body?.is_test);

  try {
    const rows = await insertOrder({
      order_id: orderId,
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
      orderName: '호아 도사 심층 손금 풀이',
      customerName: '손금 이용자',
      successUrl: `${origin}/paid/success/?orderId=${encodeURIComponent(orderId)}`,
      failUrl: `${origin}/paid/fail/?orderId=${encodeURIComponent(orderId)}`,
      id: row?.id,
    });
  } catch (e) {
    console.error('create-order', e);
    json(res, e.status === 409 ? 409 : 500, { error: 'create_failed', message: e.message });
  }
}