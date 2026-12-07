import { isInPlayApp } from './app-context.js';
import { t } from './i18n/runtime.js';

const EN_FALLBACK =
  'Detailed reading checkout is not supported in the app yet. We\'ll be back soon!';

export function paidAppUnavailableText() {
  if (t.has('paid.app_unavailable')) return t('paid.app_unavailable');
  return EN_FALLBACK;
}

export function shouldBlockPaidCheckout() {
  return isInPlayApp();
}