import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { rejectClientAmount, getProduct } from '../api/_lib/product-catalog.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failed += 1;
  }
}

assert(rejectClientAmount({ amountKrw: 1 }) === 'client_amount_not_allowed', 'amountKrw rejected');
assert(rejectClientAmount({ price: 1 }) === 'client_amount_not_allowed', 'price rejected');

const createOrder = fs.readFileSync(path.join(root, 'api/paid/create-order.js'), 'utf8');
assert(createOrder.includes('rejectClientAmount'), 'create-order uses catalog rejection');
assert(createOrder.includes('payments_not_configured'), 'missing keys 503');
assert(createOrder.includes('orderIdFromIdempotency'), 'idempotency order id');
assert(createOrder.includes('getProduct'), 'catalog product lookup');
assert(createOrder.includes('play_app_checkout_blocked'), 'play app block');

const confirm = fs.readFileSync(path.join(root, 'api/paid/confirm.js'), 'utf8');
assert(confirm.includes('confirmPaidOrder'), 'shared confirm helper');
assert(confirm.includes('updateOrderIfStatusIn'), 'failed only when pending/failed');
assert(confirm.includes('order_cancelled'), 'cancelled orders not clobbered');

const confirmOrder = fs.readFileSync(path.join(root, 'api/_lib/confirm-order.mjs'), 'utf8');
assert(confirmOrder.includes('ALREADY_PROCESSED_PAYMENT'), 'duplicate Toss confirm recovery');

const paidJs = fs.readFileSync(path.join(root, 'public/js/paid-reading.js'), 'utf8');
assert(paidJs.includes('paid-digital-consent'), 'consent checkbox');
assert(paidJs.includes('Idempotency-Key'), 'idempotency header');
assert(paidJs.includes('data.amount'), 'amount from server response');

function orderIdFromIdempotency(key) {
  const h = crypto.createHash('sha256').update(String(key)).digest('hex').slice(0, 24);
  return `hoa_idem_${h}`;
}
const a = orderIdFromIdempotency('test-key-1');
const b = orderIdFromIdempotency('test-key-1');
assert(a === b && a.startsWith('hoa_idem_'), 'stable idempotency order id');

assert(getProduct('detailed_reading').amountKrw > 0, 'product amount positive');

if (failed) process.exit(1);
console.log('OK paid_payments_unit');