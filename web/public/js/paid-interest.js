// Demand test: notify-me card while paid reading flag is OFF (no payment, no PII).

import { COLLECT, collectTestMode } from './collect.js';
import { loadSiteConfig, wantPaidPreview } from './site-config.js';
import { LANG, t } from './i18n/runtime.js';
import { isInPlayApp } from './app-context.js';
import { track } from './share.js';
import { isDemandTestActive } from './paid-interest-window.js';

const REST = COLLECT.url.replace('/palm_features', '/paid_interest_events');

export { isDemandTestActive, DEMAND_TEST_START_MS, DEMAND_TEST_END_MS } from './paid-interest-window.js';

const AID_KEY = 'hoa_paid_interest_aid';
const CLICKED_KEY = 'hoa_paid_interest_clicked';
const IMP_PREFIX = 'hoa_paid_interest_imp_';

export function interestAnalyticsTest() {
  try {
    if (new URLSearchParams(location.search).get('test') === '1') return true;
  } catch { /* ignore */ }
  return collectTestMode();
}

function kstDateKey(now = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

function readAid() {
  try {
    let id = localStorage.getItem(AID_KEY);
    if (!id) {
      id = typeof crypto?.randomUUID === 'function' ? crypto.randomUUID() : `a${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem(AID_KEY, id);
    }
    return id;
  } catch {
    return 'ephemeral';
  }
}

function hasClicked() {
  try {
    return localStorage.getItem(CLICKED_KEY) === '1';
  } catch {
    return false;
  }
}

function markClicked() {
  try {
    localStorage.setItem(CLICKED_KEY, '1');
  } catch { /* ignore */ }
}

function impressionLoggedToday() {
  try {
    return localStorage.getItem(IMP_PREFIX + kstDateKey()) === '1';
  } catch {
    return false;
  }
}

function markImpressionToday() {
  try {
    localStorage.setItem(IMP_PREFIX + kstDateKey(), '1');
  } catch { /* ignore */ }
}

function referrerHost() {
  try {
    const u = document.referrer;
    if (!u) return null;
    return new URL(u).hostname || null;
  } catch {
    return null;
  }
}

function sendEvent(event, typeId) {
  const row = {
    event,
    type_id: typeId || null,
    lang: LANG,
    in_play_app: isInPlayApp(),
    anon_id: readAid(),
    referrer_host: referrerHost(),
    is_test: interestAnalyticsTest(),
  };
  fetch(REST, {
    method: 'POST',
    headers: {
      apikey: COLLECT.key,
      Authorization: `Bearer ${COLLECT.key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  }).catch(() => {});
}

function upsellRoot() {
  return document.getElementById('r-paid-upsell');
}

function renderCard(root, { thanked, typeId }) {
  root.replaceChildren();
  const card = document.createElement('div');
  card.className = 'card paid-interest';
  if (thanked) {
    card.innerHTML = `<p class="paid-interest-thanks">${t('paid_interest.thanks')}</p>`;
    root.appendChild(card);
    root.hidden = false;
    return;
  }
  card.innerHTML = `
    <p class="paid-interest-body">${t('paid_interest.body')}</p>
    <button type="button" class="btn secondary paid-interest-btn" id="btn-paid-interest">${t('paid_interest.cta')}</button>
  `;
  root.appendChild(card);
  root.hidden = false;
  const btn = card.querySelector('#btn-paid-interest');
  btn.addEventListener('click', () => {
    if (hasClicked()) return;
    markClicked();
    sendEvent('click', typeId);
    track('paid_interest_click', { type_id: typeId });
    renderCard(root, { thanked: true, typeId });
  });
}

export async function mountPaidInterest(state) {
  const root = upsellRoot();
  if (!root || !state?.result) return;

  const cfg = await loadSiteConfig();
  if (cfg.paidReading) {
    return;
  }
  if (wantPaidPreview()) {
    return;
  }
  if (!isDemandTestActive()) {
    root.hidden = true;
    root.replaceChildren();
    return;
  }

  try {
    root.setAttribute('aria-label', t('paid_interest.aria'));
  } catch { /* ignore */ }

  const typeId = state.result.res?.type?.id;
  const thanked = hasClicked();
  renderCard(root, { thanked, typeId });

  if (!impressionLoggedToday()) {
    markImpressionToday();
    sendEvent('impression', typeId);
  }
}