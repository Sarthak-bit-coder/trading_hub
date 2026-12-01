const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..', '..');
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));

// Vercel serves a static app/index.html before any rewrite, which hid the landing page at "/".
test('no static index.html shadows the "/" rewrite', () => {
  assert.equal(fs.existsSync(path.join(root, 'app', 'index.html')), false);
});

test('every page rewrite points at a file that exists', () => {
  const pages = vercel.rewrites.filter(r => r.destination.endsWith('.html'));
  assert.deepEqual(pages.map(r => r.source), ['/', '/app']);
  for (const r of pages) assert.ok(fs.existsSync(path.join(root, 'app', r.destination)), r.destination);
});

test('local server routes "/" to the landing page and "/app" to the app', async () => {
  const { server } = require('../server.js');
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  // The local server only answers its own configured host:port, so call it through that Host header.
  const get = p => new Promise((resolve, reject) => require('node:http').get({ host: '127.0.0.1', port, path: p, headers: { Host: `127.0.0.1:${Number(process.env.PORT) || 8000}` } }, res => { let b = ''; res.on('data', d => b += d); res.on('end', () => resolve({ status: res.statusCode, body: b })); }).on('error', reject));
  try {
    const home = await get('/'), app = await get('/app');
    assert.equal(home.status, 200); assert.equal(app.status, 200);
    assert.ok(home.body.includes('class="brand"') && !home.body.includes('id="navigation"'));
    assert.ok(app.body.includes('id="navigation"'));
  } finally { server.close(); }
});
