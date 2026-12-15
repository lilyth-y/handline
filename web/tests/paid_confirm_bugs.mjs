/**
 * B1/B2 regression: duplicate confirm + cancelled order revisit must not mark paid/cancelled as failed.
 * In-memory Supabase + Toss stubs via global.fetch (no real network).
 */
import confirmHandler from '../api/paid/confirm.js';
import { confirmPaidOrder } from '../api/_lib/confirm-order.mjs';

const SB = 'https://mock.supabase.test';
const orders = new Map();

function snap() {
  return {
    type_id: 'gold',
    stars: { wealth: 4, love: 3, health: 5, career: 4 },
    features: { lines: { heart: { present: true, length: 0.8 }, life: { present: true, length: 0.7 } } },
  };
}

function row(orderId, overrides = {}) {
  return {
    order_id: orderId,
    amount: 3900,
    product_id: 'detailed_reading',
    status: 'pending',
    analysis_snapshot: snap(),
    detailed_reading: null,
    toss_payment_key: null,
    paid_at: null,
    ...overrides,
  };
}

function parsePatchFilter(url) {
  const u = new URL(url);
  const orderEq = u.searchParams.get('order_id') || '';
  const m = /^eq\.(.+)$/.exec(orderEq);
  const orderId = m ? decodeURIComponent(m[1]) : null;
  const statusIn = u.searchParams.get('status') || '';
  const sm = /^in\.\((.+)\)$/.exec(statusIn);
  const statuses = sm ? sm[1].split(',').map((s) => decodeURIComponent(s)) : null;
  return { orderId, statuses };
}

function mockFetchImpl(url, opts = {}) {
  const u = String(url);

  if (u.startsWith(`${SB}/rest/v1/paid_readings`)) {
    const method = (opts.method || 'GET').toUpperCase();
    if (method === 'GET') {
      const { orderId } = parsePatchFilter(u);
      const o = orders.get(orderId);
      return Promise.resolve(new Response(JSON.stringify(o ? [o] : []), { status: 200 }));
    }
    if (method === 'PATCH') {
      const body = JSON.parse(opts.body || '{}');
      const { orderId, statuses } = parsePatchFilter(u);
      const o = orders.get(orderId);
      if (!o) return Promise.resolve(new Response('[]', { status: 200 }));
      if (statuses && !statuses.includes(o.status)) {
        return Promise.resolve(new Response('[]', { status: 200 }));
      }
      Object.assign(o, body);
      orders.set(orderId, o);
      return Promise.resolve(new Response(JSON.stringify([o]), { status: 200 }));
    }
  }

  if (u.includes('tosspayments.com/v1/payments/confirm')) {
    const body = JSON.parse(opts.body || '{}');
    const key = body.paymentKey;
    if (!globalThis.__tossOrderByKey) globalThis.__tossOrderByKey = new Map();
    globalThis.__tossOrderByKey.set(key, body.orderId);
    if (!globalThis.__tossConfirm) globalThis.__tossConfirm = new Map();
    const n = (globalThis.__tossConfirm.get(key) || 0) + 1;
    globalThis.__tossConfirm.set(key, n);
    if (n > 1) {
      return Promise.resolve(
        new Response(
          JSON.stringify({ code: 'ALREADY_PROCESSED_PAYMENT', message: 'already processed' }),
          { status: 400 },
        ),
      );
    }
    return Promise.resolve(
      new Response(
        JSON.stringify({
          orderId: body.orderId,
          totalAmount: body.amount,
          status: 'DONE',
        }),
        { status: 200 },
      ),
    );
  }

  if (u.includes('tosspayments.com/v1/payments/')) {
    const key = decodeURIComponent(u.split('/v1/payments/')[1].split('/')[0] || '');
    const oid = globalThis.__tossOrderByKey?.get(key);
    const o = oid ? orders.get(oid) : [...orders.values()].find((r) => r.toss_payment_key === key);
    return Promise.resolve(
      new Response(
        JSON.stringify({
          orderId: o?.order_id || oid || 'unknown',
          totalAmount: o?.amount ?? 3900,
          status: 'DONE',
        }),
        { status: 200 },
      ),
    );
  }

  return Promise.resolve(new Response('{}', { status: 404 }));
}

function installEnv() {
  process.env.ENABLE_PAID_READING = '1';
  process.env.SUPABASE_URL = SB;
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key';
  process.env.TOSS_SECRET_KEY = 'test_sk';
  process.env.TOSS_CLIENT_KEY = 'test_ck';
}

function mockRes() {
  const res = {
    statusCode: 200,
    headers: {},
    setHeader(k, v) {
      this.headers[k.toLowerCase()] = v;
    },
    body: '',
    end(chunk) {
      this.body = chunk;
    },
  };
  return res;
}

async function handlerJson(handler, body) {
  const res = mockRes();
  await handler({ method: 'POST', body, headers: {} }, res);
  return { status: res.statusCode, json: JSON.parse(res.body || '{}') };
}

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failed += 1;
  }
}

async function testB1ConcurrentConfirm() {
  orders.clear();
  globalThis.__tossConfirm = new Map();
  const orderId = 'hoa_b1_test';
  const paymentKey = 'pay_b1_key';
  orders.set(orderId, row(orderId));

  const [a, b] = await Promise.all([
    confirmPaidOrder({ paymentKey, orderId, amountFromClient: 3900 }),
    confirmPaidOrder({ paymentKey, orderId, amountFromClient: 3900 }),
  ]);

  const final = orders.get(orderId);
  assert(final.status === 'paid', 'B1: order stays paid after concurrent confirm');
  assert(Boolean(final.detailed_reading), 'B1: detailed_reading saved');
  assert(a.status === 'paid' && b.status === 'paid', 'B1: both confirms return paid');
  assert(a.reading && b.reading, 'B1: reading present on both responses');
}

async function testB2CancelledRevisit() {
  orders.clear();
  globalThis.__tossConfirm = new Map();
  const orderId = 'hoa_b2_test';
  const paymentKey = 'pay_b2_key';
  orders.set(
    orderId,
    row(orderId, {
      status: 'cancelled',
      toss_payment_key: paymentKey,
      paid_at: '2026-01-01T00:00:00.000Z',
    }),
  );

  const { status, json } = await handlerJson(confirmHandler, { paymentKey, orderId, amount: 3900 });
  const final = orders.get(orderId);

  assert(status === 400 && json.error === 'order_cancelled', 'B2: confirm returns order_cancelled');
  assert(final.status === 'cancelled', 'B2: status remains cancelled (not failed)');
}

async function main() {
  installEnv();
  const orig = global.fetch;
  global.fetch = mockFetchImpl;
  try {
    await testB1ConcurrentConfirm();
    await testB2CancelledRevisit();
  } finally {
    global.fetch = orig;
  }
  if (failed) process.exit(1);
  console.log('OK paid_confirm_bugs');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});