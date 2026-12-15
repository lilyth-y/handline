import { generateDetailedReading, readingToHtml } from '../../lib/detailed-reading.mjs';
import { getProduct } from './product-catalog.mjs';
import { getOrderByOrderId, updateOrder } from './supabase.mjs';
import { confirmTossPayment, getTossPayment } from './toss.mjs';

function paidIdempotentResponse(order) {
  const reading = order.detailed_reading;
  return {
    status: 'paid',
    orderId: order.order_id,
    reading,
    html: reading.html || readingToHtml(reading),
    idempotent: true,
  };
}

function cancelledError() {
  const err = new Error('order_cancelled');
  err.code = 'order_cancelled';
  err.status = 400;
  return err;
}

async function finalizePaidOrder(order, paymentKey, payment) {
  const reading = generateDetailedReading(order.analysis_snapshot);
  const html = readingToHtml(reading);
  const payload = { ...reading, html };

  await updateOrder(order.order_id, {
    status: 'paid',
    toss_payment_key: String(paymentKey),
    toss_order_id: payment?.orderId || String(order.order_id),
    detailed_reading: payload,
    paid_at: order.paid_at || new Date().toISOString(),
  });

  return { status: 'paid', orderId: order.order_id, reading: payload, html };
}

function assertTossAmount(payment, expected) {
  if (payment?.totalAmount != null && Number(payment.totalAmount) !== expected) {
    const err = new Error('toss_amount_mismatch');
    err.code = 'toss_amount_mismatch';
    err.status = 400;
    throw err;
  }
}

function assertTossOrderId(payment, orderId) {
  if (payment?.orderId && String(payment.orderId) !== String(orderId)) {
    const err = new Error('toss_order_mismatch');
    err.code = 'toss_order_mismatch';
    err.status = 400;
    throw err;
  }
}

async function loadTossPaymentAfterDuplicate({ paymentKey, orderId, expected }) {
  const payment = await getTossPayment(String(paymentKey));
  assertTossOrderId(payment, orderId);
  assertTossAmount(payment, expected);
  return payment;
}

/**
 * Idempotent server-side payment confirm + detailed reading generation.
 * @returns {Promise<{ status: 'paid', orderId: string, reading: object, html: string }>}
 */
export async function confirmPaidOrder({ paymentKey, orderId, amountFromClient }) {
  const orderIdStr = String(orderId);
  let order = await getOrderByOrderId(orderIdStr);
  if (!order) {
    const err = new Error('order_not_found');
    err.code = 'order_not_found';
    err.status = 404;
    throw err;
  }

  if (order.status === 'paid') {
    if (order.detailed_reading) return paidIdempotentResponse(order);
    return finalizePaidOrder(
      order,
      order.toss_payment_key || String(paymentKey),
      { orderId: orderIdStr, totalAmount: order.amount },
    );
  }

  if (order.status === 'cancelled') {
    throw cancelledError();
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

  let payment;
  try {
    payment = await confirmTossPayment({
      paymentKey: String(paymentKey),
      orderId: orderIdStr,
      amount: expected,
    });
  } catch (e) {
    if (e.data?.code === 'ALREADY_PROCESSED_PAYMENT') {
      payment = await loadTossPaymentAfterDuplicate({
        paymentKey: String(paymentKey),
        orderId: orderIdStr,
        expected,
      });
      const afterDuplicate = await getOrderByOrderId(orderIdStr);
      if (afterDuplicate?.status === 'paid' && afterDuplicate?.detailed_reading) {
        return paidIdempotentResponse(afterDuplicate);
      }
      if (afterDuplicate?.status === 'cancelled') throw cancelledError();
      order = afterDuplicate || order;
    } else {
      throw e;
    }
  }

  assertTossAmount(payment, expected);

  const latest = await getOrderByOrderId(orderIdStr);
  if (latest?.status === 'paid' && latest?.detailed_reading) {
    return paidIdempotentResponse(latest);
  }
  if (latest?.status === 'cancelled') throw cancelledError();

  return finalizePaidOrder(latest || order, paymentKey, payment);
}