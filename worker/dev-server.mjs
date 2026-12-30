/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Runs the account API on your own machine, with the real worker code and an in-memory database,
// so you can try registration and cross-device sync before deploying anything to Cloudflare.
//
//   node worker/dev-server.mjs            # listens on http://127.0.0.1:8787
//
// Then open the site and point it at this server from the browser console:
//
//   localStorage.setItem('linuxlab-dev-api', 'http://127.0.0.1:8787')   // then reload
//
// or add  window.LINUXLAB_API = 'http://127.0.0.1:8787'  before js/app.js loads.
//
// Accounts live in memory only and vanish when this process stops; that is on purpose, so testing
// never leaves a half-made account lying around. For a real database use wrangler (see README.md).

import http from 'node:http';
import { handle } from './src/worker.js';
import { memStore } from './src/store.js';

const port = process.env.PORT || 8787;
const store = memStore();

http.createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const request = new Request(`http://${req.headers.host || '127.0.0.1'}${req.url}`, {
    method: req.method,
    headers: req.headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
  });

  // '*' here, in a development server only: the deployed Worker takes its allowed origins from
  // ALLOWED_ORIGINS in wrangler.toml and should never be opened up like this.
  // The admin key for development. Set ADMIN_KEY in the environment to use a different one; the
  // deployed Worker reads it from a real secret and never from a default like this.
  const adminKey = process.env.ADMIN_KEY || 'dev-admin-key';
  const out = await handle(request, store, Date.now(), ['*'], adminKey, process.env.LAB_SIGNING_KEY || '');
  const text = await out.text();
  res.writeHead(out.status, Object.fromEntries(out.headers));
  res.end(text);
  console.log(`${req.method} ${req.url} -> ${out.status}   (${store._users.size} account(s) in memory)`);
}).listen(port, () => console.log(`Linux Lab account API (in memory) on http://127.0.0.1:${port}`));
