/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Tiny zero-dependency static server. Run with: node server.js (or npm start)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url)), port = process.env.PORT || 8080;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ico': 'image/x-icon' };
const allowed = /^(index\.html|css\/|js\/|vendor\/|assets\/)/; // only serve site files, never server.js or package.json

const notFound = res => { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Not found'); };

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { return notFound(res); } // malformed %-escapes used to crash the server
  if (p === '/') p = '/index.html';
  // Check the path after it is resolved, so tricks like /js/..%2Fserver.js cannot leave the allowed folders.
  const file = path.resolve(root, '.' + p), rel = path.relative(root, file).split(path.sep).join('/');
  if (rel.startsWith('..') || path.isAbsolute(rel) || !allowed.test(rel)) return notFound(res);
  fs.readFile(file, (err, data) => {
    if (err) return notFound(res);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
  });
}).listen(port, () => console.log(`Linux Lab running at http://localhost:${port}`));
