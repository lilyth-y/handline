#!/usr/bin/env node
/**
 * Copy web/public into android-app/www and inject the Android shell script.
 * Does not modify files under web/. Run from android-app/ (npm run sync-www).
 */
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const appRoot = join(here, '..');
const repoRoot = join(appRoot, '..');
const src = join(repoRoot, 'web', 'public');
const dest = join(appRoot, 'www');
const shellSrc = join(appRoot, 'shell', 'android-shell.js');

if (!existsSync(src)) {
  console.error('Missing web/public at', src);
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });

const jsDir = join(dest, 'js');
mkdirSync(jsDir, { recursive: true });
cpSync(shellSrc, join(jsDir, 'android-shell.js'));

const FLAG = '<script>window.HOA_ANDROID_APP=true;</script>\n<script src="/js/android-shell.js" defer></script>\n';
const STRIP = [
  /<script defer src="\/_vercel\/insights\/script\.js"><\/script>\s*/g,
  /<script>window\.va\s*=[\s\S]*?<\/script>\s*/g,
  /<script>window\.va=window\.va\|\|function\(\)\{\(window\.vaq=window\.vaq\|\|\[\]\)\.push\(arguments\);\};<\/script>\s*/g,
  /<meta name="google-adsense-account"[^>]*>\s*/g,
];

function inject(file) {
  let html = readFileSync(file, 'utf8');
  if (html.includes('HOA_ANDROID_APP')) return false;
  if (!/<head>/i.test(html)) return false;
  html = html.replace(/<head>/i, '<head>\n' + FLAG);
  for (const re of STRIP) html = html.replace(re, '');
  writeFileSync(file, html);
  return true;
}

function walkHtml(dir, acc) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walkHtml(p, acc);
    else if (name.endsWith('.html')) {
      if (inject(p)) acc.push(relative(dest, p));
    }
  }
}

const injected = [];
walkHtml(dest, injected);
console.log('Synced', relative(repoRoot, src), '->', relative(repoRoot, dest));
console.log('Injected Android shell into', injected.length, 'HTML files');
