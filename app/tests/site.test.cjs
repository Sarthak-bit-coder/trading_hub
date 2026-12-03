const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');

const app = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(app, f), 'utf8');
const png = f => { const b = fs.readFileSync(path.join(app, f)); assert.equal(b.subarray(1, 4).toString(), 'PNG', f + ' is a PNG'); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

test('legal pages exist, say they are drafts, and carry no personal email', () => {
  for (const [file, heading] of [['disclaimer.html', /Disclaimer/], ['privacy.html', /Privacy/], ['terms.html', /Terms of use/]]) {
    const html = read(file);
    assert.match(html, heading); assert.match(html, /<b>Draft\.<\/b>/); assert.match(html, /not legal advice/);
    assert.doesNotMatch(html, /[\w.+-]+@[\w-]+\.[\w.]+/, file + ' must not contain an email address');
  }
  assert.match(read('disclaimer.html'), /No real money moves/);
  assert.match(read('privacy.html'), /sets no cookies/);
});

test('the landing page and the app link to the legal pages', () => {
  for (const f of ['home.html', 'app.html']) for (const p of ['/disclaimer.html', '/privacy.html', '/terms.html']) assert.ok(read(f).includes(`href="${p}"`), `${f} links ${p}`);
});

test('icons have the right sizes and the manifest points at files that exist', () => {
  assert.deepEqual(png('favicon-32.png'), [32, 32]);
  assert.deepEqual(png('apple-touch-icon.png'), [180, 180]);
  assert.deepEqual(png('icon-192.png'), [192, 192]);
  assert.deepEqual(png('icon-512.png'), [512, 512]);
  assert.deepEqual(png('og-image.png'), [1200, 630]);
  const manifest = JSON.parse(read('site.webmanifest'));
  assert.equal(manifest.start_url, '/app');
  for (const icon of manifest.icons) assert.ok(fs.existsSync(path.join(app, icon.src.slice(1))), icon.src);
});

test('the landing page and the app carry icon and social preview tags', () => {
  for (const f of ['home.html', 'app.html']) {
    const html = read(f);
    for (const tag of ['rel="icon" href="/icon.svg"', 'rel="apple-touch-icon"', 'rel="manifest"', 'name="description"', 'property="og:image" content="https://', 'name="twitter:card" content="summary_large_image"']) assert.ok(html.includes(tag), `${f}: ${tag}`);
  }
});

test('an unknown path gets the not-found page with a 404 status', async () => {
  const { server } = require('../server.js');
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const get = p => new Promise((resolve, reject) => http.get({ host: '127.0.0.1', port, path: p, headers: { Host: `127.0.0.1:${Number(process.env.PORT) || 8000}` } }, res => { let b = ''; res.on('data', d => b += d); res.on('end', () => resolve({ status: res.statusCode, body: b })); }).on('error', reject));
  try {
    const missing = await get('/no-such-page');
    assert.equal(missing.status, 404); assert.match(missing.body, /We can't find that page/); assert.match(missing.body, /href="\/app#home"/);
    const real = await get('/privacy.html');
    assert.equal(real.status, 200);
  } finally { server.close(); }
});
