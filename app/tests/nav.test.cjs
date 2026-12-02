const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(app, 'app.html'), 'utf8');
const views = fs.readFileSync(path.join(app, 'views.js'), 'utf8');
const labels = name => [...html.match(new RegExp(`<div class="nav-title">${name}</div>([\\s\\S]*?)</div>`))[1].matchAll(/<span>([^<]+)<\/span>/g)].map(m => m[1]);

test('sidebar groups match the requested layout', () => {
  assert.deepEqual(labels('Learn'), ['Dashboard', 'Course', 'Glossary', 'Review', 'Study planner']);
  assert.deepEqual(labels('Practice'), ['Paper trading', 'Order practice', 'Risk calculators', 'Journal']);
  assert.deepEqual(labels('Research'), ['Backtest lab', 'Data explorer', 'Strategy library', 'Resources']);
  const nav = html.slice(html.indexOf('id="navigation"'), html.indexOf('</nav>'));
  const last = [...nav.matchAll(/data-view="([^"]+)"/g)].pop()[1];
  assert.equal(last, 'settings');
});

test('every nav and tab link opens a registered view', () => {
  const registry = views.match(/const views=\{([^}]*)\}/)[1];
  const found = [...html.matchAll(/data-view="([^"]+)"/g)].map(m => m[1]);
  assert.ok(found.length >= 18);
  for (const v of found) assert.match(registry, new RegExp(`(^|,)'?${v}'?(:|,|$)`), v);
});

test('phone tab bar has four views and a menu button', () => {
  const bar = html.match(/<nav class="tabbar"[\s\S]*?<\/nav>/)[0];
  assert.equal([...bar.matchAll(/<a /g)].length, 4);
  assert.ok(bar.includes('id="tabMenu"'));
});
