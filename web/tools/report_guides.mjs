#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { GUIDE_ARTICLES } from '../public/js/i18n/langs.js';

const pub = path.join(import.meta.dirname, '../public');
const diagramSlugs = new Set([
  'life', 'head', 'heart', 'fate', 'beginner-guide', 'sun-line', 'marriage-line', 'mercury-line', 'mounts',
]);

function bodyChars(html) {
  const art = html.match(/<article class="site-article[^"]*">([\s\S]*?)<\/article>/);
  if (!art) return 0;
  let t = art[1]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return t.length;
}

const rows = [];
for (const slug of GUIDE_ARTICLES) {
  const p = path.join(pub, 'guide', slug, 'index.html');
  if (!fs.existsSync(p)) continue;
  const html = fs.readFileSync(p, 'utf8');
  const title = (html.match(/<h1>([^<]+)<\/h1>/) || [])[1] || slug;
  const chars = bodyChars(html);
  const diagram = diagramSlugs.has(slug) && html.includes('class="palm-diagram"') ? 'y' : 'n';
  rows.push({ path: `/guide/${slug}/`, title: title.replace(/\s+/g, ' ').trim(), chars, diagram });
}

console.log('| path | title | body chars | diagram |');
console.log('|------|-------|------------|---------|');
for (const r of rows) {
  const ok = r.chars >= 1500 ? '' : ' **LOW**';
  console.log(`| ${r.path} | ${r.title.slice(0, 48)} | ${r.chars}${ok} | ${r.diagram} |`);
}
const low = rows.filter((r) => r.chars < 1500);
if (low.length) {
  console.error('\nBelow 1500 chars:', low.map((r) => r.path).join(', '));
  process.exit(1);
}