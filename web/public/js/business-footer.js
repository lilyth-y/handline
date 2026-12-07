// Shows e-commerce business block when ENABLE_PAID_READING or SHOW_BUSINESS_INFO is on.
import { loadSiteConfig } from './site-config.js';

function apply() {
  const blocks = document.querySelectorAll('.site-foot-business');
  if (!blocks.length) return;
  loadSiteConfig().then((cfg) => {
    const show = cfg.showBusinessInfo || cfg.paidReading;
    for (const el of blocks) {
      if (!show) {
        el.hidden = true;
        continue;
      }
      el.hidden = false;
      if (cfg.businessFooterHtml) el.innerHTML = cfg.businessFooterHtml;
    });
    if (show) document.documentElement.classList.add('show-business-info');
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
else apply();