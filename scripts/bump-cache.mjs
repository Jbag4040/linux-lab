#!/usr/bin/env node
/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Bumps the site's cache-busting version: run this once before you commit a deploy
// (`npm run bump-version`). It generates a new version string, writes it to
// js/version.js, and rewrites every `?v=...` query on:
//   - the <script type="module"> tag in index.html
//   - every relative `from './x.js'` import between files in js/
// so that when a browser has an old copy of a module cached, a changed version
// string gives it a different URL and forces a real fetch instead of a stale hit.
// This is a plain string-rewrite over static files, not a build step: the site
// still runs as-is straight from the repo, with or without ever running this script.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsDir = path.join(root, 'js');
const indexPath = path.join(root, 'index.html');
const versionPath = path.join(jsDir, 'version.js');

// A version string that changes every time this is run and sorts/reads sensibly: an UTC timestamp.
const now = new Date();
const pad = n => String(n).padStart(2, '0');
const VERSION = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`;

// 1. js/version.js
writeFileSync(versionPath, readFileSync(versionPath, 'utf8').replace(/VERSION = '[^']*'/, `VERSION = '${VERSION}'`));

// 2. index.html's module script tag
let html = readFileSync(indexPath, 'utf8');
const before = html;
html = html.replace(
  /(<script type="module" src="js\/app\.js)(\?v=[^"]*)?(")/,
  (_m, pre, _old, post) => `${pre}?v=${VERSION}${post}`
);
if (html === before) throw new Error('bump-cache: could not find the app.js script tag in index.html');
html = html.replace(/(href="css\/styles\.css)(\?v=[^"]*)?(")/, (_m, pre, _old, post) => `${pre}?v=${VERSION}${post}`); // the style sheet changes together with the scripts
writeFileSync(indexPath, html);

// 3. every relative import between files in js/
const jsFiles = readdirSync(jsDir).filter(f => f.endsWith('.js'));
const names = new Set(jsFiles);
let changedFiles = 0;
for (const file of jsFiles) {
  const full = path.join(jsDir, file);
  const src = readFileSync(full, 'utf8');
  const out = src.replace(/from\s+(['"])\.\/([\w.-]+?)\.js(?:\?v=[^'"]*)?\1/g, (m, q, name) => {
    if (!names.has(`${name}.js`)) return m; // not a local module (shouldn't happen, but be conservative)
    return `from ${q}./${name}.js?v=${VERSION}${q}`;
  });
  const all = out.replace(/import\((['"])\.\/([\w.-]+?)\.js(?:\?v=[^'"]*)?\1\)/g, (m, q, name) => names.has(`${name}.js`) ? `import(${q}./${name}.js?v=${VERSION}${q})` : m); // files fetched only when needed
  if (all !== src) { writeFileSync(full, all); changedFiles++; }
}

console.log(`bump-cache: version is now ${VERSION} (index.html + ${changedFiles} js file(s) updated)`);
