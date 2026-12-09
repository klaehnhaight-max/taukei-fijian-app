// Runs test.html in headless Chromium and exits non-zero if any test fails.
// Usage: node scripts/run-browser-tests.js   (needs the `playwright` package)
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json',
  '.png': 'image/png', '.css': 'text/css', '.md': 'text/plain' };

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, body) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(body);
  });
});

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/test.html`;
  const browser = await chromium.launch();
  let code = 1;
  try {
    const page = await browser.newPage();
    await page.goto(url);
    await page.waitForFunction(() => {
      const t = document.getElementById('summary').textContent;
      return /passed$/.test(t) || t.startsWith('Error running tests');
    }, null, { timeout: 120000 });
    const summary = await page.textContent('#summary');
    const failures = await page.$$eval('#results .fail', els => els.map(e => e.textContent));
    failures.forEach(f => console.log('FAIL ' + f));
    console.log(summary);
    const m = summary.match(/^(\d+)\/(\d+) passed$/);
    code = m && m[1] === m[2] ? 0 : 1;
  } catch (err) {
    console.error('Test run failed: ' + err.message);
  } finally {
    await browser.close();
    server.close();
  }
  process.exit(code);
})();
