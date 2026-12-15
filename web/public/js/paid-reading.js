// Paid detailed reading (Toss Payments). Korea + KRW only; behind ENABLE_PAID_READING.

import { buildRow } from './collect.js';
import { loadSiteConfig, wantPaidPreview } from './site-config.js';
import { isKo, t } from './i18n/runtime.js';
import { TYPE_EMOJI } from './copy.js';
import { isInPlayApp, playAppClientMarkers } from './app-context.js';

let tossScriptPromise = null;

function loadTossSdk() {
  if (tossScriptPromise) return tossScriptPromise;
  tossScriptPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://js.tosspayments.com/v2/standard';
    s.async = true;
    s.onload = () => resolve(window.TossPayments);
    s.onerror = () => reject(new Error('toss_sdk'));
    document.head.appendChild(s);
  });
  return tossScriptPromise;
}

function upsellRoot() {
  return document.getElementById('r-paid-upsell');
}

export async function mountPaidUpsell(state) {
  const root = upsellRoot();
  if (!root || !state?.result) return;
  if (isInPlayApp()) {
    root.hidden = true;
    root.replaceChildren();
    return;
  }
  if (!isKo) {
    root.hidden = true;
    root.replaceChildren();
    return;
  }

  const cfg = await loadSiteConfig();
  const preview = wantPaidPreview();
  if (!cfg.paidReading && !preview) {
    root.hidden = true;
    root.replaceChildren();
    return;
  }

  const res = state.result.res;
  const feat = state.result.feat;
  const amount = cfg.paidAmountKrw || 2900;
  const productId = cfg.productId || 'detailed_reading';
  const fox = `${TYPE_EMOJI[res.type.id] || '🦊'} ${res.type.name || ''}`.trim();

  root.replaceChildren();
  root.hidden = false;

  const card = document.createElement('div');
  card.className = 'card paid-upsell';
  card.innerHTML = `
    <p class="paid-kicker">${t('paid.kicker')}</p>
    <h3 class="paid-title">${t('paid.title')}</h3>
    <p class="paid-desc">${t('paid.desc', { fox })}</p>
    <ul class="paid-bullets">
      <li>${t('paid.b1')}</li>
      <li>${t('paid.b2')}</li>
      <li>${t('paid.b3')}</li>
    </ul>
    <p class="paid-price"><b>${amount.toLocaleString('ko-KR')}</b>원</p>
    <button type="button" class="btn primary" id="btn-paid-start">${t('paid.cta')}</button>
    <p class="fine paid-legal">${t('paid.legal_html')}</p>
  `;
  root.appendChild(card);

  const btn = card.querySelector('#btn-paid-start');
  btn.addEventListener('click', async () => {
    if (preview && !cfg.paidReading) {
      alert(t('paid.preview_only'));
      return;
    }
    btn.disabled = true;
    try {
      await startCheckout({ feat, res, cfg, amount, productId });
    } catch (e) {
      console.error(e);
      alert(t('paid.error'));
    } finally {
      btn.disabled = false;
    }
  });
}

function idempotencyKey() {
  try {
    const k = `hoa_paid_idem_${Date.now()}`;
    sessionStorage.setItem('hoa_paid_checkout_idem', k);
    return sessionStorage.getItem('hoa_paid_checkout_idem') || k;
  } catch {
    return `hoa_paid_idem_${Date.now()}`;
  }
}

async function startCheckout({ feat, res, cfg, amount, productId }) {
  if (isInPlayApp()) return;

  const snapshot = buildRow(feat, res);
  delete snapshot.is_test;
  snapshot.stars = Object.fromEntries(Object.entries(res.lucks).map(([k, v]) => [k, v.stars]));

  const markers = playAppClientMarkers();
  const cr = await fetch('/api/paid/create-order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Idempotency-Key': idempotencyKey(),
      ...markers.headers,
    },
    body: JSON.stringify({
      product_id: productId,
      analysis_snapshot: snapshot,
      is_test: new URLSearchParams(location.search).get('paid_test') === '1',
      ...markers.bodyFields,
    }),
  });
  const data = await cr.json();
  if (!cr.ok) throw new Error(data.error || 'create-order');

  const clientKey = cfg.tossClientKey;
  if (!clientKey) throw new Error('no_client_key');
  const payAmount = Number(data.amount);
  if (!Number.isFinite(payAmount) || payAmount <= 0) throw new Error('invalid_amount');

  const TossPayments = await loadTossSdk();
  const anon = TossPayments.ANONYMOUS || 'ANONYMOUS';
  const widgets = TossPayments(clientKey).widgets({ customerKey: anon });
  await widgets.setAmount({ currency: 'KRW', value: payAmount });

  let modal = document.getElementById('paid-checkout-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'paid-checkout-modal';
    modal.className = 'modal hidden';
    modal.innerHTML = `
      <div class="modal-card">
        <button type="button" class="modal-close" id="paid-checkout-close" aria-label="close">×</button>
        <h3>${t('paid.checkout_title')}</h3>
        <div id="paid-toss-methods"></div>
        <div id="paid-toss-agreement"></div>
        <div class="paid-consent">
          <label>
            <input type="checkbox" id="paid-digital-consent" required>
            <span>${t('paid.consent_html')}</span>
          </label>
        </div>
        <button type="button" class="btn primary" id="paid-toss-pay">${t('paid.pay_btn')}</button>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#paid-checkout-close').addEventListener('click', () => modal.classList.add('hidden'));
  }
  modal.querySelector('#paid-toss-methods').replaceChildren();
  modal.querySelector('#paid-toss-agreement').replaceChildren();
  await widgets.renderPaymentMethods({ selector: '#paid-toss-methods', variantKey: 'DEFAULT' });
  await widgets.renderAgreement({ selector: '#paid-toss-agreement', variantKey: 'AGREEMENT' });
  modal.classList.remove('hidden');

  const payBtn = modal.querySelector('#paid-toss-pay');
  const consent = modal.querySelector('#paid-digital-consent');
  const onPay = async () => {
    if (consent && !consent.checked) {
      alert(t('paid.consent_required'));
      return;
    }
    payBtn.disabled = true;
    try {
      await widgets.requestPayment({
        orderId: data.orderId,
        orderName: data.orderName,
        successUrl: data.successUrl,
        failUrl: data.failUrl,
        customerEmail: 'user@example.com',
        customerName: data.customerName,
      });
    } finally {
      payBtn.disabled = false;
    }
  };
  payBtn.replaceWith(payBtn.cloneNode(true));
  modal.querySelector('#paid-toss-pay').addEventListener('click', onPay);
}