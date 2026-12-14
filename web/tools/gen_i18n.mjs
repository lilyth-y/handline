// 다국어 정적 페이지 생성기 (빌드 단계 없는 사이트라 결과물 HTML 을 커밋한다).
//   node tools/gen_i18n.mjs            전체 생성 (홈·가이드·도감·소개·개인정보·약관 × ko/en/ja/zh-tw + sitemap)
//   node tools/gen_i18n.mjs --check    생성하지 않고 현재 파일과 같은지만 확인 (CI/테스트용)
// 문구: public/js/i18n/<lang>.js (앱+공용 사전), i18n/content.<lang>.mjs (가이드·도감·소개·약관 본문).
// 공유 랜딩(/s/…)과 OG 이미지는 tools/gen_share_og.mjs.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { LANGS, LANG_IDS, ORIGIN, pathFor, langsFor, GUIDE_ARTICLES } from '../public/js/i18n/langs.js';
import { makeT } from '../public/js/i18n/core.js';
import { RULES } from '../public/js/rules.js';
import { TYPE_EMOJI } from '../public/js/copy.js';
import { PALM_DIAGRAMS } from '../i18n/palm-diagrams.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const CHECK = process.argv.includes('--check');
const LASTMOD = '2026-11-19';
const LASTMOD_NEW = '2026-12-14';   // 본문을 보강한 페이지(ko/en)
const EXTRA_LANGS = ['ko', 'en'];   // i18n/extra.<lang>.mjs (애드센스 재심사용 보강 콘텐츠). ja/zh-tw 는 기존 그대로
const ARTICLE_DATE = '2026-12-02';  // 심층 가이드 12편 최초 작성일
const ARTICLE_UPDATED = '2026-12-14'; // 타이틀·CTA 갱신일 (dateModified)
const BATCH2_SLUGS = new Set([
  'beginner-guide', 'sun-line', 'marriage-line', 'mercury-line', 'bracelet-lines', 'girdle-of-venus',
  'intuition-line', 'palm-myths', 'palm-faq', 'children-line',
]);

const TYPE_IDS = RULES.types.map((x) => x.id);
const GUIDE_LINES = [['life', '🌿', 'life'], ['head', '⭐', 'head'], ['heart', '💕', 'heart'], ['fate', '🏆', 'fate']];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const escText = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

const GEN = (process.env.GEN_LANGS || LANG_IDS.join(',')).split(',');  // 개발용: GEN_LANGS=ko 처럼 일부만
const DICTS = {}, CONTENT = {}, T = {}, EXTRA = {}, ARTICLES = {};
for (const l of GEN) {
  DICTS[l] = (await import(`../public/js/i18n/${l}.js`)).default;
  CONTENT[l] = (await import(`../i18n/content.${l}.mjs`)).default;
  if (EXTRA_LANGS.includes(l)) {
    EXTRA[l] = (await import(`../i18n/extra.${l}.mjs`)).default;
    ARTICLES[l] = (await import(`../i18n/articles.${l}.mjs`)).default;
  }
  T[l] = makeT(DICTS[l], (k) => { throw new Error(`missing i18n key ${k} (${l})`); });
}

/** 본문 HTML 안의 사이트 내부 링크(/guide/ …, /#privacy)에 언어 접두어를 붙인다. 루트(/)·lang-menu 링크는 건드리지 않는다. */
const PAGE_HREF = /href="(\/(?:(?:guide|foxes|about|contact|faq|privacy|terms)(?:\/[^"]*)?|#[^"]+))"/g;
const localize = (html, lang) => (lang === 'ko' ? html : html.replace(PAGE_HREF, (m, p) => `href="${pathFor(lang, p)}"`));

const jsonLdTag = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
function webAppLd(lang) {
  const t = T[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: t('brand.title'),
    description: t('meta.desc'),
    url: `${ORIGIN}${pathFor(lang, '/')}`,
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}
function articleLd(lang, page, { title, desc, date, dateModified }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: desc,
    ...(date ? {
      inLanguage: LANGS[lang].html,
      datePublished: date,
      dateModified: dateModified || date,
      image: `${ORIGIN}/img/og.jpg`,
    } : {}),
    author: { '@type': 'Organization', name: 'mbox solutions' },
    publisher: { '@type': 'Organization', name: T[lang]('brand.title') },
    mainEntityOfPage: `${ORIGIN}${pathFor(lang, page)}`,
  };
}
function privacyFaqLd(lang) {
  const t = T[lang];
  const keys = ['photo', 'anon', 'visits', 'ads', ...(lang === 'ko' ? ['coupang', 'donate'] : []), 'none', 'store', 'off'];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: keys.map((k) => ({
      '@type': 'Question',
      name: t(`priv.${k}.h`).replace(/^[^\s]+\s*/, ''),
      acceptedAnswer: { '@type': 'Answer', text: k === 'anon' || k === 'ads' || k === 'none' ? stripHtml(t(`priv.${k}.p_html`)) : t(`priv.${k}.p`) },
    })),
  };
}
function faqLd(items) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: stripHtml(q), acceptedAnswer: { '@type': 'Answer', text: stripHtml(a) } })) };
}
const stripHtml = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// ---------- 공통 조각 ----------
function langSwitch(lang, page, cls = '') {
  const items = langsFor(page).map((l) => {
    const cur = l === lang;
    return `<li><a href="${pathFor(l, page)}" lang="${LANGS[l].html}" hreflang="${LANGS[l].hreflang[0]}" data-lang="${l}"${cur ? ' aria-current="true"' : ''}>${LANGS[l].label}</a></li>`;
  }).join('');
  return `<details class="lang-switch${cls ? ' ' + cls : ''}"><summary aria-label="Language">🌐 <span>${LANGS[lang].label}</span></summary><ul class="lang-menu">${items}</ul></details>`;
}
function hreflangs(page) {
  const out = [];
  for (const l of langsFor(page)) for (const h of LANGS[l].hreflang) out.push(`<link rel="alternate" hreflang="${h}" href="${ORIGIN}${pathFor(l, page)}">`);
  out.push(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}${pathFor('ko', page)}">`);
  return out.join('\n');
}
function head(lang, page, { title, desc, ogType, ogDesc, bodyClass, jsonLd }) {
  const t = T[lang];
  return `<!doctype html>
<html lang="${LANGS[lang].html}" data-lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0d1236">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${ORIGIN}${pathFor(lang, page)}">
${hreflangs(page)}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(t('brand.title'))}">
<meta property="og:locale" content="${LANGS[lang].og}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(ogDesc || desc)}">
<meta property="og:url" content="${ORIGIN}${pathFor(lang, page)}">
<meta property="og:image" content="${ORIGIN}/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icon-192.png">
<link rel="apple-touch-icon" href="/img/icon-192.png">
<link rel="stylesheet" href="/css/app.css">
<link rel="stylesheet" href="/css/site.css">
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
${lang === 'ko' ? '<script src="/js/langredirect.js"></script>\n' : ''}<script defer src="/_vercel/insights/script.js"></script>
<meta name="google-adsense-account" content="ca-pub-1321078614012821">
${page === '/' ? '<meta name="google-site-verification" content="WgO_zllcQj9byqFvfg0Bf2edykkxyrN8cIp4FZMo2D4" />\n' : ''}${(Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []).map(jsonLdTag).join('\n')}
</head>
`;
}
function footer(lang) {
  const t = T[lang];
  return localize(`<footer class="site-foot">
  <nav class="site-foot-nav">
    <a href="/guide/">${escText(t('nav.guide'))}</a>
    <a href="/foxes/">${escText(CONTENT[lang].labels.foxes)}</a>
    ${EXTRA[lang] ? `<a href="/faq/">${escText(EXTRA[lang].labels.faq)}</a>\n    ` : ''}<a href="/about/">${escText(t('nav.about'))}</a>
    <a href="/contact/">${escText(t('nav.contact'))}</a>
    <a href="/privacy/">${escText(t('nav.privacy'))}</a>
    <a href="/terms/">${escText(t('nav.terms'))}</a>
    ${lang === 'ko' ? '<a href="/refund/">환불정책</a>\n    ' : ''}</nav>
  <p class="site-foot-copy">${escText(t('foot.copy'))}</p>
  ${lang === 'ko' ? '<p class="site-foot-business fine" hidden></p>' : ''}
</footer>`, lang);
}
function sitePage(lang, page, meta, article, { ogType = 'website', articleClass = '' } = {}) {
  const jsonLd = meta.jsonLd;
  const t = T[lang];
  const header = localize(`  <header class="site-head">
    <a class="site-brand" href="/">${escText(t('brand.short'))}</a>
    <nav class="site-nav">
      <a href="/guide/">${escText(t('nav.guide'))}</a>
      <a href="/foxes/">${escText(t('nav.foxes_short'))}</a>
      <a href="/">${escText(t('nav.read'))}</a>
      ${langSwitch(lang, page)}
    </nav>
  </header>`, lang);
  return `${head(lang, page, { ...meta, ogType, jsonLd })}<body class="site-page">
<div id="app" class="site-app">
  <div class="stars-bg"></div>

${header}

  
  <article class="site-article card${articleClass}">
    ${localize(article, lang)}
  </article>


${footer(lang)}

</div>
<script defer src="/js/langbar.js"></script>
${lang === 'ko' ? '<script type="module" src="/js/business-footer.js"></script>\n' : ''}</body>
</html>
`;
}

// ---------- 페이지 본문 ----------
const crumb = (lang, ...rest) => {
  const c = CONTENT[lang].labels;
  const sep = c.crumb_sep || ' · ';
  return `<p class="crumb"><a href="/">${escText(c.home)}</a>${sep}${rest.join(sep)}</p>`;
};
const navBlock = (a, b) => `<p class="article-nav">
      ${a}
      ${b}
    </p>`;

/** 보강 콘텐츠 렌더링: [제목, [문단…]] 목록 -> <h2><p>… (문자열이 '<' 로 시작하면 그대로 넣는다: 목록 등) */
const renderSecs = (secs) => secs.map(([h, ps]) => `<h2>${h}</h2>\n    ${ps.map((p) => (p.startsWith('<') ? p : `<p>${p}</p>`)).join('\n    ')}`).join('\n    ');

/** 가이드 카드 정보: 4대 기본선(content) · 보강 글(extra) · 심층 글(articles) 을 한 곳에서 찾는다. */
function guideCardInfo(lang, id) {
  const c = CONTENT[lang], t = T[lang];
  const line = GUIDE_LINES.find(([x]) => x === id);
  if (line) return [line[1], t('line.' + line[2]), c.guide.index.small];
  const ex = EXTRA[lang]?.guideIndex?.cards.find(([x]) => x === id);
  if (ex) return [ex[1], ex[2], ex[3]];
  const a = ARTICLES[lang]?.articles[id];
  if (a) return [a.emo, a.card, a.small];
  throw new Error(`guide card ${id} missing (${lang})`);
}
const guideCard = (lang, id) => { const [emo, name, small] = guideCardInfo(lang, id); return `<a class="guide-card" href="/guide/${id}/"><span class="guide-emo">${emo}</span><b>${escText(name)}</b><small>${escText(small)}</small></a>`; };
function guideIndex(lang) {
  const c = CONTENT[lang], g = c.guide.index, t = T[lang];
  const ex = EXTRA[lang]?.guideIndex;
  const ai = ARTICLES[lang]?.index;
  if (ai) {   // ko/en: 주제별(기본선 심화 / 특수 손금 / 손 모양·언덕 / 활용·원리) 목차
    const toc = ai.cats.map(([id, h]) => `<li><a href="#cat-${id}">${escText(h)}</a></li>`).join('');
    const cats = ai.cats.map(([id, h, p, ids]) => `<h2 id="cat-${id}">${escText(h)}</h2>
    <p>${p}</p>
    <div class="guide-list">
      ${ids.map((x) => guideCard(lang, x)).join('')}
    </div>`).join('\n    ');
    return { title: ai.title || g.title, desc: ai.desc || g.desc, article: `${crumb(lang, escText(c.labels.guide))}
    <h1>${g.h1}</h1>
    <p class="bubble">${g.bubble}</p>
    <p>${ai.intro || g.intro}</p>
    <nav class="toc" aria-label="${esc(ai.h_cats)}"><b>${escText(ai.h_cats)}</b><ol>${toc}</ol></nav>
    <h2>${ex.h_how}</h2>
    ${ex.how.map((x) => (x.startsWith('<') ? x : `<p>${x}</p>`)).join('\n    ')}
    ${cats}
    <p class="fine">${g.fine}</p>
    <p><a class="btn primary" href="/">${escText(c.labels.cta_read)}</a></p>` };
  }
  const cards = GUIDE_LINES.map(([id, emo, line]) => `<a class="guide-card" href="/guide/${id}/"><span class="guide-emo">${emo}</span><b>${escText(t('line.' + line))}</b><small>${escText(g.small)}</small></a>`).join('')
    + (ex ? ex.cards.map(([id, emo, name, small]) => `<a class="guide-card" href="/guide/${id}/"><span class="guide-emo">${emo}</span><b>${escText(name)}</b><small>${escText(small)}</small></a>`).join('') : '');
  return { title: g.title, desc: g.desc, article: `${crumb(lang, escText(c.labels.guide))}
    <h1>${g.h1}</h1>
    <p class="bubble">${g.bubble}</p>
    <p>${g.intro}</p>
    ${ex ? `<h2>${ex.h_how}</h2>\n    ${ex.how.map((x) => (x.startsWith('<') ? x : `<p>${x}</p>`)).join('\n    ')}\n    <h2>${ex.h_list}</h2>\n    ` : ''}<div class="guide-list">
      ${cards}
    </div>
    <p class="fine">${g.fine}</p>
    <p><a class="btn primary" href="/">${escText(c.labels.cta_read)}</a></p>` };
}
function guideLine(lang, id) {
  const c = CONTENT[lang], g = c.guide[id], L = c.labels;
  const baseSecs = g.sections.map(([h, ps]) => `<h2>${h}</h2>\n    ${ps.map((p) => `<p>${p}</p>`).join('')}`);
  const exSecs = EXTRA[lang]?.guideLines?.[id];   // 보강 절은 '앱은 이렇게 봐요'(마지막 절) 앞에 넣는다
  const secs = (exSecs ? [...baseSecs.slice(0, -1), renderSecs(exSecs), baseSecs[baseSecs.length - 1]] : baseSecs).join('\n    ');
  const nm = T[lang]('line.' + id);
  const diagram = lang === 'ko' && PALM_DIAGRAMS[id] ? `\n    ${PALM_DIAGRAMS[id]}\n    ` : '';
  return { title: g.title, desc: g.desc, article: `${crumb(lang, `<a href="/guide/">${escText(L.guide)}</a>`, escText(nm))}
    <h1>${g.h1}</h1>
    <p class="bubble">${g.bubble}</p>${diagram}
    ${secs}
    <p class="fine">${g.fine}</p>
    ${navBlock(`<a href="/guide/">${escText(L.back_guide)}</a>`, `<a class="btn primary" href="/">${escText(L.cta_read)}</a>`)}` };
}
/** 보강 가이드 글(손 고르기·촬영, 보조선·오해, 분석 원리): ko/en 전용 */
function guideExtraPage(lang, key) {
  const c = CONTENT[lang], L = c.labels, g = EXTRA[lang].guidePages[key];
  return { title: g.title, desc: g.desc, article: `${crumb(lang, `<a href="/guide/">${escText(L.guide)}</a>`, escText(g.crumb))}
    <h1>${g.h1}</h1>
    <p class="bubble">${g.bubble}</p>
    ${renderSecs(g.sections)}
    <p class="fine">${g.fine}</p>
    ${navBlock(`<a href="/guide/">${escText(L.back_guide)}</a>`, `<a class="btn primary" href="/">${escText(L.cta_read)}</a>`)}` };
}
/** 심층 손금 가이드 12편 (ko/en 전용): 목차 · 작성/수정일 · Article JSON-LD · 함께 읽으면 좋은 글 · 분석 CTA */
function articlePage(lang, slug) {
  const c = CONTENT[lang], L = c.labels, A = ARTICLES[lang], al = A.labels, a = A.articles[slug];
  if (!a) throw new Error(`article ${slug} missing (${lang})`);
  const toc = a.sections.map(([id, h]) => `<li><a href="#${id}">${h.replace(/<[^>]+>/g, '')}</a></li>`).join('');
  const secs = a.sections.map(([id, h, ps]) => `<h2 id="${id}">${h}</h2>\n    ${ps.map((p) => (p.startsWith('<') ? p : `<p>${p}</p>`)).join('\n    ')}`).join('\n    ');
  if (a.related.length < 3 || a.related.length > 4 || a.related.includes(slug)) throw new Error(`article ${slug}: related must be 3~4 other guides`);
  const pubDate = a.date || (BATCH2_SLUGS.has(slug) ? LASTMOD_NEW : ARTICLE_DATE);
  const modDate = a.dateModified || a.date || (BATCH2_SLUGS.has(slug) ? LASTMOD_NEW : ARTICLE_UPDATED);
  const diagramKey = slug === 'beginner-guide' ? 'beginner' : slug;
  const diagramSvg = a.diagram || (lang === 'ko' ? PALM_DIAGRAMS[diagramKey] : '');
  const diagram = diagramSvg ? `\n    ${diagramSvg}\n    ` : '';
  const fine = a.fine || EXTRA[lang].guidePages.hands.fine;
  return { title: a.title, desc: a.desc, date: pubDate, dateModified: modDate, article: `${crumb(lang, `<a href="/guide/">${escText(L.guide)}</a>`, escText(a.crumb))}
    <h1>${a.h1}</h1>
    <p class="post-meta">${escText(al.published)} <time datetime="${pubDate}">${pubDate}</time> · ${escText(al.updated)} <time datetime="${modDate}">${modDate}</time> · mbox solutions</p>
    <p class="bubble">${a.bubble}</p>
    <p class="lead">${a.lead}</p>${diagram}
    <aside class="note"><b>${escText(al.note_h)}</b> ${a.note}</aside>
    <nav class="toc" aria-label="${esc(al.toc)}"><b>${escText(al.toc)}</b><ol>${toc}</ol></nav>
    ${secs}
    <section class="cta-box">
      <h2>${escText(al.cta_h)}</h2>
      <p>${escText(al.cta_p)}</p>
      <p><a class="btn primary" href="/">${escText(al.cta_btn)}</a></p>
    </section>
    <h2>${escText(al.related)}</h2>
    <div class="guide-list">
      ${a.related.map((x) => guideCard(lang, x)).join('')}
    </div>
    <p class="fine">${fine}</p>
    ${navBlock(`<a href="/guide/">${escText(L.back_guide)}</a>`, `<a class="btn primary" href="/">${escText(L.cta_read)}</a>`)}` };
}
const ARTICLE_SLUGS = GUIDE_ARTICLES;
function faqPage(lang) {
  const c = CONTENT[lang], L = c.labels, f = EXTRA[lang].faq;
  const items = f.items.map(([q, a]) => `<section class="faq-item">\n      <h2>${q}</h2>\n      <p>${a}</p>\n    </section>`).join('\n    ');
  return { title: f.title, desc: f.desc, jsonLd: faqLd(f.items), article: `${crumb(lang, escText(EXTRA[lang].labels.faq))}
    <h1>${f.h1}</h1>
    <p class="bubble">${f.bubble}</p>
    <p>${f.intro}</p>
    ${items}
    <p class="fine">${f.fine}</p>
    <p><a class="btn primary" href="/">${escText(L.cta_read)}</a></p>` };
}
function foxCard(lang, id) {
  const t = T[lang];
  return `<a class="fox-card" href="/foxes/${id}/"><span class="dg-emo">${TYPE_EMOJI[id]}</span><b>${escText(t(`type.${id}.name`))}</b><small>${escText(foxTag(lang, id, ' · '))}</small></a>`;
}
function foxTag(lang, id, sep) {
  const t = T[lang];
  const kw = '#' + t(`type.${id}.keyword`).split(/[·&]/).map((s) => s.trim()).join(' #');
  return `${kw}${sep}${t('result.element', { el: t(`type.${id}.element`) })}`;
}
function foxIndex(lang) {
  const c = CONTENT[lang], f = c.foxidx;
  return { title: f.title, desc: f.desc, article: `${crumb(lang, escText(c.labels.foxes))}
    <h1>${f.h1}</h1>
    <p class="bubble">${f.bubble}</p>
    <p>${f.intro}</p>
    <div class="fox-grid">
      ${TYPE_IDS.map((id) => foxCard(lang, id)).join('')}
    </div>
    ${EXTRA[lang] ? renderSecs(EXTRA[lang].foxIndex) + '\n    ' : ''}<p><a class="btn primary" href="/">${escText(c.labels.cta_fox)}</a></p>` };
}
/** 한국어 조사 자리표시자({은는} {이가} {을를})를 앞 글자의 받침에 맞게 고른다. 다른 언어 문구에는 없다. */
function josa(s) {
  const PAIRS = { '은는': ['은', '는'], '이가': ['이', '가'], '을를': ['을', '를'] };
  return s.replace(/(.)\{(은는|이가|을를)\}/gu, (m, ch, k) => {
    const c = ch.charCodeAt(0);
    const has = c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0;
    return ch + PAIRS[k][has ? 0 : 1];
  });
}
function foxExtra(lang, id) {
  const E = EXTRA[lang]; if (!E) return '';
  const x = E.foxes[id], H = E.foxHeads;
  return `<h2>${H.sig}</h2>
    <p>${x.sig}</p>
    <h2>${H.strengths}</h2>
    <ul class="trait-list">${x.strengths.map((s) => `<li>${s}</li>`).join('')}</ul>
    <h2>${H.work}</h2>
    <p>${x.work}</p>
    <h2>${H.advice}</h2>
    <p>${x.advice}</p>`;
}
function foxPage(lang, id) {
  const c = CONTENT[lang], L = c.labels, t = T[lang], f = c.foxes[id];
  const name = t(`type.${id}.name`), emo = TYPE_EMOJI[id];
  const title = `${emo} ${name}${L.fox_title_suffix}`;
  const desc = f.desc || josa(L.fox_desc.replace('{name}', name).replace('{el}', t(`type.${id}.element`)).replace('{kw}', t(`type.${id}.keyword`).split(/[·&]/).map((s) => s.trim()).join(L.fox_kw_sep || ', ')));
  const others = TYPE_IDS.filter((x) => x !== id).map((x) => `<a class="chip" href="/foxes/${x}/">${TYPE_EMOJI[x]} ${escText(t(`type.${x}.name`))}</a>`).join('');
  const compat = f.compat.map(([o, txt]) => `<li><a href="/foxes/${o}/">${TYPE_EMOJI[o]} ${escText(t(`type.${o}.name`))}</a> — ${txt}</li>`).join('');
  return { title, desc, article: `${crumb(lang, `<a href="/foxes/">${escText(L.foxes)}</a>`, escText(name))}
    <p class="fox-emo-lg">${emo}</p>
    <h1>${escText(name)}</h1>
    <p class="keyword">${escText(foxTag(lang, id, L.fox_tag_sep))}</p>
    <p class="bubble">${escText(t(`type.${id}.intro`))} ${escText(t(`type.${id}.charm`))}</p>
    <h2>${L.fox_h_what}</h2>
    <p>${f.intro}</p>
    <h2>${L.fox_h_traits}</h2>
    <ul class="trait-list">${f.traits.map((x) => `<li>${x}</li>`).join('')}</ul>
    ${foxExtra(lang, id)}${EXTRA[lang] ? '\n    ' : ''}<h2>${L.fox_h_compat}</h2>
    <p>${L.fox_compat_intro}</p>
    <ul class="compat-list">${compat}</ul>
    <h2>${L.fox_h_others}</h2>
    <p class="chip-row">${others}</p>
    ${navBlock(`<a href="/foxes/">${escText(L.back_foxes)}</a>`, `<a class="btn primary" href="/">${escText(L.cta_fox)}</a>`)}` };
}
function privacyPage(lang) {
  const c = CONTENT[lang], t = T[lang], ko = lang === 'ko';
  const sec = (k, body) => `<h2>${escText(t(`priv.${k}.h`))}</h2>\n    ${body}`;
  const p = (s) => `<p>${s}</p>`;
  const parts = [
    sec('photo', p(escText(t('priv.photo.p')))),
    sec('anon', `${p(t('priv.anon.p_html'))}
    <ul>
      ${[1, 2, 3, 4].map((i) => `<li>${escText(t('priv.anon.li' + i))}</li>`).join('\n      ')}
    </ul>`),
    sec('visits', p(escText(t('priv.visits.p')))),
    sec('ads', p(t('priv.ads.p_html'))),
    ...(ko ? [sec('coupang', p(escText(t('priv.coupang.p')))), sec('donate', p(escText(t('priv.donate.p'))))] : []),
    sec('none', p(t('priv.none.p_html'))),
    sec('store', p(escText(t('priv.store.p')))),
    sec('off', `${p(escText(t('priv.off.p')))}
    <p><a class="btn ghost" href="/#privacy">${escText(t('priv.off.btn'))}</a></p>
    <p class="fine">${t('priv.contact_html')}</p>`),
  ];
  return {
    title: `${t('priv.title')} · ${t('brand.title')}`,
    desc: c.privacy.desc,
    jsonLd: privacyFaqLd(lang),
    article: `${crumb(lang, escText(t('priv.title')))}
    <h1>${escText(t('priv.title'))}</h1>
    ${parts.join('\n    ')}`,
  };
}
const rawPage = (lang, k) => ({ title: CONTENT[lang][k].title, desc: CONTENT[lang][k].desc, article: CONTENT[lang][k].article });
function aboutPage(lang) {
  const m = rawPage(lang, 'about');
  const ex = EXTRA[lang]?.about;
  if (!ex) return m;
  const i = m.article.indexOf('<h2>', m.article.indexOf('<h2>') + 4);   // 두 번째 h2(운영) 앞에 보강 절을 넣는다
  if (i < 0) throw new Error('about: second <h2> not found (' + lang + ')');
  return { ...m, desc: ex.desc || m.desc, article: `${m.article.slice(0, i)}${renderSecs(ex.sections)}\n    ${m.article.slice(i)}` };
}

// ---------- 홈 (앱 화면) ----------
function privApp(lang) {
  const t = T[lang], ko = lang === 'ko';
  const sec = (k, body) => `      <h3>${escText(t(`priv.${k}.h`))}</h3>\n      ${body}`;
  const p = (s) => `<p>${s}</p>`;
  return [
    sec('photo', p(escText(t('priv.photo.p')))),
    sec('anon', `${p(t('priv.anon.p_html'))}
      <ul>
        ${[1, 2, 3, 4].map((i) => `<li>${escText(t('priv.anon.li' + i))}</li>`).join('\n        ')}
      </ul>`),
    sec('visits', p(escText(t('priv.visits.p')))),
    sec('ads', p(t('priv.ads.p_html'))),
    ...(ko ? [sec('coupang', p(escText(t('priv.coupang.p')))), sec('donate', p(escText(t('priv.donate.p'))))] : []),
    sec('none', p(t('priv.none.p_html'))),
    sec('store', p(escText(t('priv.store.p')))),
    sec('off', `<label class="switch-row">
        <span class="consent-text">${escText(t('consent.aria'))}</span>
        <input type="checkbox" class="collect-toggle" role="switch" aria-label="${esc(t('consent.aria'))}">
        <i class="switch" aria-hidden="true"></i>
      </label>
      <p class="consent-sub">${escText(t('priv.off.sub'))}</p>`),
  ].join('\n');
}
function homePage(lang) {
  const t = T[lang];
  const tpl = fs.readFileSync(path.join(root, 'i18n/index.body.html'), 'utf8');
  // 쿠팡·후원 슬롯은 한국어 페이지에만 둔다 (monetize.js 도 비한국어에서는 마운트하지 않는다).
  const src = lang === 'ko' ? tpl : tpl.replace(/^.*(?:r-donate|r-coupang|r-paid-upsell).*\n/gm, '');
  const body = src.replace(/\{\{([\w.]+)\}\}/g, (m, k) => {
    if (k === 'footer') return footer(lang).replace(/\n/g, '\n    ');
    if (k === 'home_featured') return (lang === 'ko' && EXTRA.ko?.homeFeatured) ? EXTRA.ko.homeFeatured : '';
    if (k === 'lang_switch_top') return langSwitch(lang, '/', 'top');
    if (k === 'priv_app') return privApp(lang);
    if (!t.has(k)) throw new Error(`template key ${k} missing (${lang})`);
    return k.endsWith('_html') ? t(k) : escText(t(k)).replace(/"/g, '&quot;');
  });
  return head(lang, '/', { title: t('meta.title'), desc: t('meta.desc'), ogDesc: t('meta.og_desc'), ogType: 'website', jsonLd: [webAppLd(lang)] }) + localize(body, lang);
}

// ---------- 출력 ----------
const files = new Map();
const put = (lang, page, html) => files.set(path.join(pub, pathFor(lang, page), 'index.html').replace(/\/\/+/g, '/'), html);
const PAGES = [
  ['/', null],
  ['/guide/', guideIndex], ...GUIDE_LINES.map(([id]) => [`/guide/${id}/`, (l) => guideLine(l, id)]),
  ['/foxes/', foxIndex], ...TYPE_IDS.map((id) => [`/foxes/${id}/`, (l) => foxPage(l, id)]),
  ['/guide/hands/', (l) => guideExtraPage(l, 'hands')], ['/guide/minor/', (l) => guideExtraPage(l, 'minor')], ['/guide/how/', (l) => guideExtraPage(l, 'how')],
  ...ARTICLE_SLUGS.map((slug) => [`/guide/${slug}/`, (l) => articlePage(l, slug)]),
  ['/faq/', faqPage],
  ['/about/', aboutPage], ['/contact/', (l) => rawPage(l, 'contact')], ['/privacy/', privacyPage], ['/terms/', (l) => rawPage(l, 'terms')],
  ['/refund/', (l) => rawPage(l, 'refund')],
];
for (const lang of GEN) {
  for (const [page, fn] of PAGES) {
    if (!langsFor(page).includes(lang)) continue;
    if (page === '/') { put(lang, page, homePage(lang)); continue; }
    const m = fn(lang);
    const isArticle = /^\/(foxes|guide)\/.+/.test(page);
    const jsonLd = m.jsonLd || (isArticle ? [articleLd(lang, page, m)] : []);
    put(lang, page, sitePage(lang, page, { title: m.title, desc: m.desc, jsonLd }, m.article, { ogType: isArticle ? 'article' : 'website', articleClass: page === '/privacy/' ? ' privacy' : '' }));
  }
}
// sitemap (hreflang 대체 주소 포함). 공유 랜딩(/s/…)은 noindex 라 넣지 않는다.
const BOOSTED = /^\/(guide|foxes|about|faq|contact)\//;   // 보강한 페이지(ko/en)의 lastmod 는 새 날짜
const urlset = PAGES.flatMap(([page]) => GEN.filter((lang) => langsFor(page).includes(lang)).map((lang) => {
  const lastmod = EXTRA[lang] && BOOSTED.test(page) ? LASTMOD_NEW : LASTMOD;
  const alts = langsFor(page).flatMap((l) => LANGS[l].hreflang.map((h) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${ORIGIN}${pathFor(l, page)}"/>`));
  alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${pathFor('ko', page)}"/>`);
  return `  <url>
    <loc>${ORIGIN}${pathFor(lang, page)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
${alts.join('\n')}
  </url>`;
}));
files.set(path.join(pub, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlset.join('\n')}
</urlset>
`);

let diff = 0;
for (const [file, html] of files) {
  if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) { diff++; console.log('DIFF', path.relative(pub, file)); } continue; }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
console.log(CHECK ? (diff ? `${diff} file(s) out of date` : `ok: ${files.size} files up to date`) : `wrote ${files.size} files`);
if (CHECK && diff) process.exit(1);
