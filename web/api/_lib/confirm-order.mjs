import { generateDetailedReading, readingToHtml } from '../../lib/detailed-reading.mjs';
import { getProduct } from './product-catalog.mjs';
import { getOrderByOrderId, updateOrder } from './supabase.mjs';
import { confirmTossPayment } from './toss.mjs';

/**
 * Idempotent server-side payment confirm + detailed reading generation.
 * @returns {Promise<{ status: 'paid', orderId: string, reading: object, html: string }>}
 */
export async function confirmPaidOrder({ paymentKey, orderId, amountFromClient }) {
  const order = await getOrderByOrderId(String(orderId));
  if (!order) {
    const err = new Error('order_not_found');
    err.code = 'order_not_found';
    err.status = 404;
    throw err;
  }

  if (order.status === 'paid' && order.detailed_reading) {
    const reading = order.detailed_reading;
    return {
      status: 'paid',
      orderId: order.order_id,
      reading,
      html: reading.html || readingToHtml(reading),
      idempotent: true,
    };
  }

  if (order.status === 'cancelled') {
    const err = new Error('order_cancelled');
    err.code = 'order_cancelled';
    err.status = 400;
    throw err;
  }

  const expected = order.amount;
  if (amountFromClient != null && Number(amountFromClient) !== expected) {
    const err = new Error('amount_mismatch');
    err.code = 'amount_mismatch';
    err.status = 400;
    err.expected = expected;
    err.got = Number(amountFromClient);
    throw err;
  }

  const product = getProduct(order.product_id || 'detailed_reading');
  if (product && product.amountKrw !== expected) {
    const err = new Error('catalog_amount_mismatch');
    err.code = 'catalog_amount_mismatch';
    err.status = 500;
    throw err;
  }

  const payment = await confirmTossPayment({
    paymentKey: String(paymentKey),
    orderId: String(orderId),
    amount: expected,
  });
  if (payment?.totalAmount != null && Number(payment.totalAmount) !== expected) {
    const err = new Error('toss_amount_mismatch');
    err.code = 'toss_amount_mismatch';
    err.status = 400;
    throw err;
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

  return { status: 'paid', orderId: order.order_id, reading: payload, html };
}