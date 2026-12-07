import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  PLAY_APP_REFERRER_PREFIX,
  computeInPlayApp,
  queryIndicatesTwa,
  referrerIndicatesTwa,
  wantTwaPreview,
} from '../public/js/app-context.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failed += 1;
  }
}

assert(referrerIndicatesTwa(`${PLAY_APP_REFERRER_PREFIX}/`), 'android-app referrer');
assert(!referrerIndicatesTwa('https://hoadosa.com/'), 'https referrer not app');

assert(queryIndicatesTwa('?src=twa'), 'src=twa');
assert(queryIndicatesTwa('?utm_source=twa'), 'utm_source=twa');
assert(queryIndicatesTwa('?utm_source=Play_App'), 'utm_source case');
assert(!queryIndicatesTwa('?utm_source=web'), 'other utm');

assert(wantTwaPreview('?twa_preview=1'), 'preview on');
assert(!wantTwaPreview('?twa_preview=0'), 'preview off');

assert(
  computeInPlayApp({ referrer: `${PLAY_APP_REFERRER_PREFIX}/` }),
  'compute referrer',
);
assert(computeInPlayApp({ stored: true }), 'compute stored');
assert(computeInPlayApp({ preview: true }), 'compute preview');
assert(
  computeInPlayApp({
    referrer: `${PLAY_APP_REFERRER_PREFIX}/`,
    displayStandalone: true,
  }),
  'standalone + app referrer',
);
assert(
  !computeInPlayApp({ displayStandalone: true, referrer: 'https://example.com/' }),
  'standalone alone not enough',
);

const paidJs = fs.readFileSync(path.join(root, 'public/js/paid-reading.js'), 'utf8');
assert(paidJs.includes('isInPlayApp()'), 'paid-reading checks isInPlayApp');
const upsellGuard = paidJs.indexOf('export async function mountPaidUpsell');
const inAppEarly = paidJs.indexOf('if (isInPlayApp())', upsellGuard);
assert(inAppEarly > upsellGuard, 'mountPaidUpsell exits early in play app');
assert(paidJs.includes('if (isInPlayApp()) return;'), 'startCheckout blocked in play app');
assert(paidJs.includes('playAppClientMarkers'), 'create-order sends play-app markers');

const createOrder = fs.readFileSync(path.join(root, 'api/paid/create-order.js'), 'utf8');
assert(createOrder.includes('play_app_checkout_blocked'), 'server blocks play app orders');

if (failed) process.exit(1);
console.log('OK app_context_unit');