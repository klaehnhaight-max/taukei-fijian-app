// Keeps the Content-Security-Policy <meta> in index.html in step with the
// page's inline <script> blocks. The policy allows inline scripts only by
// their SHA-256 hash, so any edit to an inline script changes its hash.
//   node scripts/update-csp.js           rewrite the hashes in index.html
//   node scripts/update-csp.js --check   exit 1 if they are out of date (CI)
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const file = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(file, 'utf8');
const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m => `'sha256-${crypto.createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
const META = /(<meta http-equiv="Content-Security-Policy" content="[^"]*script-src 'self' )((?:'sha256-[A-Za-z0-9+/=]+' ?)*)/;
const m = html.match(META);
if (!m) { console.error('index.html: Content-Security-Policy meta not found'); process.exit(1); }
const want = hashes.join(' ') + ' ';
if (m[2] === want) { console.log(`CSP hashes up to date (${hashes.length} inline scripts).`); process.exit(0); }
if (process.argv.includes('--check')) {
  console.error('CSP hashes in index.html are out of date: run node scripts/update-csp.js');
  process.exit(1);
}
fs.writeFileSync(file, html.replace(META, `$1${want}`));
console.log(`Updated CSP hashes (${hashes.length} inline scripts).`);
