import { readingToHtml } from '../../lib/detailed-reading.mjs';
import { paidReadingEnabled } from '../_lib/env.mjs';
import { getOrderByOrderId } from '../_lib/supabase.mjs';

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'GET') return json(res, 405, { error: 'method_not_allowed' });
  if (!paidReadingEnabled()) return json(res, 404, { error: 'disabled' });

  const orderId = req.query?.orderId || req.query?.order;
  if (!orderId) return json(res, 400, { error: 'missing_orderId' });

  const order = await getOrderByOrderId(String(orderId));
  if (!order) return json(res, 404, { error: 'order_not_found' });
  if (order.status !== 'paid' || !order.detailed_reading) {
    return json(res, 402, { error: 'not_paid', status: order.status });
  }

  const reading = order.detailed_reading;
  json(res, 200, {
    orderId: order.order_id,
    type_id: order.type_id,
    paid_at: order.paid_at,
    reading,
    html: reading.html || readingToHtml(reading),
  });
}