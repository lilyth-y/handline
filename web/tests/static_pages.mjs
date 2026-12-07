// 정적 페이지 검사 (의존성 없음): node tests/static_pages.mjs
//  - 모든 index.html: 고유 <title>, meta description, canonical(자기 주소), og:title/description/url/image, h1 1개, 애드센스 메타 유지
//  - 내부 링크(href/src)가 public/ 안의 실제 파일·폴더로 이어지는지 (앵커·쿼리 제외, 외부 URL 제외)
//  - sitemap.xml 의 모든 <loc> 이 실제 페이지이고, 공유 랜딩(/s/…)은 색인에서 빠져 있는지 / 색인 대상 페이지가 sitemap 에 모두 있는지
//  - robots.txt 가 사이트맵을 가리키는지, ads.txt 가 있는지
//  - 보강 페이지(FAQ·가이드·소개·도감)의 푸터/본문 내비 링크, 영어 페이지에 한글이 없는지, 공개 페이지에 3D 문구가 없는지
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const pub = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public');
const ORIGIN = 'https://hoadosa.com';
const pages = [];
const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (['model', 'vendor'].includes(f.name)) continue; const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (f.name === 'index.html') pages.push(p); } };
walk(pub);
const errs = [];
const bad = (m) => errs.push(m);
const titles = new Map();
const HANGUL = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/;
const exists = (u) => { const f = path.join(pub, u); return fs.existsSync(f) && (!fs.statSync(f).isDirectory() || fs.existsSync(path.join(f, 'index.html'))); };
const relOf = (f) => '/' + path.relative(pub, f).replace(/index\.html$/, '').replace(/\\/g, '/');
for (const f of pages) {
  const rel = relOf(f), html = fs.readFileSync(f, 'utf8');
  const isShare = /\/s\/[a-z]+\/$/.test(rel);
  const isPaid = /^\/paid\//.test(rel);
  const isLoose = isShare || isPaid;
  const get = (re) => (re.exec(html) || [])[1];
  const title = get(/<title>([^<]*)<\/title>/);
  if (!title) bad(`${rel}: no <title>`); else if (!isLoose && rel !== '/') { if (titles.has(title)) bad(`${rel}: duplicate title with ${titles.get(title)}`); titles.set(title, rel); }
  if (!isLoose) {
    if (!get(/<meta name="description" content="([^"]+)"/)) bad(`${rel}: no meta description`);
    if (!html.includes(`<link rel="canonical" href="${ORIGIN}${rel}">`)) bad(`${rel}: canonical`);
    for (const k of ['og:title', 'og:description', 'og:url', 'og:image']) if (!new RegExp(`<meta property="${k}" content="[^"]+"`).test(html)) bad(`${rel}: ${k}`);
    if (!html.includes('name="google-adsense-account" content="ca-pub-1321078614012821"')) bad(`${rel}: adsense account meta missing`);
    if (rel !== '/' && !/^\/(en|ja|zh-tw)\/$/.test(rel) && (html.match(/<h1[ >]/g) || []).length !== 1) bad(`${rel}: h1 count`);
    if (/3d|three\.js|webgl/i.test(html.replace(/https?:\/\/[^\s"']+/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/[a-z0-9_-]*3d[a-z0-9_-]*\.(?:png|jpg)/gi, ''))) bad(`${rel}: mentions 3D`);
  }
  if (/^\/en\//.test(rel)) { const body = html.replace(/<details class="lang-switch.*?<\/details>/gs, '').replace(/<link rel="alternate"[^>]*>/g, ''); if (HANGUL.test(body)) bad(`${rel}: hangul in English page`); }
  for (const m of html.matchAll(/\s(?:href|src)="([^"#?]+)(?:[?#][^"]*)?"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(u)) continue;
    if (u.startsWith('/_vercel/')) continue;   // Vercel 이 배포 시 제공
    const abs = u.startsWith('/') ? u : path.posix.join(rel, u);
    if (!exists(abs)) bad(`${rel}: broken link ${u}`);
  }
}
// sitemap
const sm = fs.readFileSync(path.join(pub, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const l of locs) { const p = l.replace(ORIGIN, ''); if (!exists(p)) bad(`sitemap: ${l} has no page`); if (/\/s\/[a-z]+\//.test(p)) bad(`sitemap: share landing ${l}`); }
for (const m of sm.matchAll(/href="([^"]+)"/g)) if (!exists(m[1].replace(ORIGIN, ''))) bad(`sitemap alt: ${m[1]} has no page`);
for (const f of pages) { const rel = relOf(f); if (isLoosePath(rel)) continue; if (!locs.includes(ORIGIN + rel)) bad(`${rel}: not in sitemap`); }
function isLoosePath(rel) { return /\/s\/[a-z]+\/$/.test(rel) || /^\/paid\//.test(rel); }
// robots / ads.txt
const robots = fs.readFileSync(path.join(pub, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) bad('robots.txt: sitemap line');
if (/Disallow:\s*\/\s*$/m.test(robots)) bad('robots.txt: disallows everything');
if (!fs.existsSync(path.join(pub, 'ads.txt'))) bad('ads.txt missing');
// 내비 링크: ko/en 푸터에 FAQ·가이드·도감·소개·개인정보
for (const [lang, pre] of [['ko', ''], ['en', '/en']]) {
  const html = fs.readFileSync(path.join(pub, pre, 'index.html'), 'utf8');
  for (const p of ['/guide/', '/foxes/', '/faq/', '/about/', '/privacy/']) if (!html.includes(`href="${pre}${p}"`)) bad(`${lang} home: missing nav link ${pre}${p}`);
}
console.log(`pages: ${pages.length}, sitemap urls: ${locs.length}`);
if (errs.length) { console.log(errs.slice(0, 60).join('\n')); console.log(`FAIL (${errs.length})`); process.exit(1); }
console.log('OK');
