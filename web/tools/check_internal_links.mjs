#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const pub = path.join(import.meta.dirname, '../public');
const origins = new Set(['https://hoadosa.com', 'http://hoadosa.com']);

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

function resolve(fromFile, href) {
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return null;
  if (href.startsWith('javascript:')) return null;
  let u;
  try {
    u = new URL(href, 'https://hoadosa.com/');
  } catch {
    return { err: `bad url ${href}` };
  }
  if (!origins.has(u.origin)) return null;
  let p = u.pathname;
  if (!p.endsWith('/')) {
    if (path.extname(p)) return null;
    p += '/';
  }
  const file = path.join(pub, p === '/' ? 'index.html' : `${p.slice(1)}index.html`);
  return { file, href: u.pathname };
}

const missing = [];
const files = walk(pub);
const hrefRe = /href=["']([^"'#][^"']*)["']/gi;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  let m;
  while ((m = hrefRe.exec(html))) {
    const r = resolve(f, m[1]);
    if (!r) continue;
    if (r.err) {
      missing.push(`${path.relative(pub, f)}: ${r.err}`);
      continue;
    }
    if (!fs.existsSync(r.file)) missing.push(`${path.relative(pub, f)} -> ${r.href} (${r.file})`);
  }
}

if (missing.length) {
  console.error('Missing internal targets:\n' + missing.join('\n'));
  process.exit(1);
}
console.log(`ok: ${files.length} html files, no broken internal hrefs`);