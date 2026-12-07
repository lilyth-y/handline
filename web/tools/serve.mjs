// Static server + local Vercel-style API routes: node tools/serve.mjs [port]
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dir, '../public');
const apiRoot = path.join(__dir, '../api');
const port = Number(process.argv[2] || 8787);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.wasm': 'application/wasm',
  '.onnx': 'application/octet-stream',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.json': 'application/json',
};

const API_MAP = {
  '/api/config': 'config.js',
  '/api/paid/create-order': 'paid/create-order.js',
  '/api/paid/confirm': 'paid/confirm.js',
  '/api/paid/reading': 'paid/reading.js',
  '/api/paid/cancel': 'paid/cancel.js',
  '/api/paid/webhook': 'paid/webhook.js',
};

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  });
}

async function runApi(req, res, file) {
  const mod = await import(pathToFileURL(path.join(apiRoot, file)));
  const handler = mod.default;
  const url = new URL(req.url, `http://127.0.0.1:${port}`);
  const raw = req.method === 'GET' || req.method === 'HEAD' ? '' : await readBody(req);
  let body = raw;
  if (raw && (req.headers['content-type'] || '').includes('application/json')) {
    try { body = JSON.parse(raw); } catch { /* keep string */ }
  }
  const vercelRes = {
    statusCode: 200,
    headers: {},
    setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
    end(chunk) {
      const hs = { ...this.headers };
      if (!hs['content-type'] && chunk) hs['content-type'] = 'application/json; charset=utf-8';
      res.writeHead(this.statusCode || 200, hs);
      res.end(chunk);
    },
  };
  await handler({
    method: req.method,
    url: req.url,
    query: Object.fromEntries(url.searchParams.entries()),
    body,
    headers: req.headers,
  }, vercelRes);
}

function serveStatic(req, res, p) {
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404);
    return res.end('not found');
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}

http.createServer(async (req, res) => {
  try {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const apiFile = API_MAP[p];
    if (apiFile) return await runApi(req, res, apiFile);
    return serveStatic(req, res, p);
  } catch (e) {
    console.error(e);
    res.writeHead(500);
    res.end('error');
  }
}).listen(port, () => console.log('serving', root, '+ api on', port));