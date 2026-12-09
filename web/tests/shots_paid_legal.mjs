// Screenshots for paid legal/checkout UI (flags forced via mock config route).
// Usage: OUT=/opt/cursor/artifacts ENABLE_PAID_READING=1 SHOW_BUSINESS_INFO=1 node tests/shots_paid_legal.mjs [baseURL]
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.OUT || path.join(root, '../web_screens/paid_legal');
const PORT = Number(process.env.MOCK_CONFIG_PORT || 8799);
const BASE = (process.argv[2] || `http://127.0.0.1:${PORT}`).replace(/\/$/, '');

fs.mkdirSync(OUT, { recursive: true });

const mockConfig = JSON.stringify({
  paidReading: true,
  coupangLucky: false,
  showBusinessInfo: true,
  paidAmountKrw: 3900,
  productId: 'detailed_reading',
  products: [{ id: 'detailed_reading', orderName: '호아 도사 상세 손금 풀이', amountKrw: 3900 }],
  tossClientKey: 'test_ck_docs_only',
  paymentsReady: true,
  businessFooterHtml:
    '상호 엠박스 주식회사 · 대표 손영민 · 사업자등록번호 475-88-03683 · 통신판매업신고번호 2026-경기오산-1107 · 주소 경기도 오산시 한신대길 137 창업보육센터 2층 9210호',
});

const server = http.createServer((req, res) => {
  const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
  if (u.pathname === '/api/config') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(mockConfig);
  }
  const rel = u.pathname === '/' ? '/index.html' : u.pathname;
  let f = path.join(root, 'public', rel);
  if (f.endsWith('/')) f += 'index.html';
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404);
    return res.end('not found');
  }
  const ext = path.extname(f);
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

await new Promise((r) => server.listen(PORT, r));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

const shots = [
  { url: `${BASE}/terms/`, name: 'terms.png' },
  { url: `${BASE}/refund/`, name: 'refund.png' },
  { url: `${BASE}/privacy/`, name: 'privacy_payment_section.png', scroll: true },
  { url: `${BASE}/`, name: 'footer_business.png', script: `document.documentElement.classList.add('show-business-info');` },
];

for (const s of shots) {
  await page.goto(s.url, { waitUntil: 'networkidle' });
  if (s.script) await page.evaluate(s.script);
  await page.waitForTimeout(400);
  if (s.scroll) await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.35));
  await page.screenshot({ path: path.join(OUT, s.name), fullPage: !!s.scroll });
}

// Checkout consent mock (static HTML snippet)
await page.setContent(`
<link rel="stylesheet" href="${BASE}/css/app.css">
<div class="modal-card" style="max-width:360px;margin:24px auto;padding:16px;background:#1a1f4a;color:#fff;border-radius:12px">
<h3>토스페이먼츠 결제</h3>
<div class="paid-consent">
<label><input type="checkbox" checked> <span>디지털 콘텐츠 특성상 결과 제공 후 청약철회가 제한됨에 동의합니다. (환불정책 · 이용약관)</span></label>
</div>
<button class="btn primary">결제하기</button>
</div>
`, { waitUntil: 'networkidle' });
await page.screenshot({ path: path.join(OUT, 'checkout_consent.png') });

await browser.close();
server.close();
console.log('OK shots ->', OUT);