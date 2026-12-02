const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const app = path.resolve(__dirname, '..');
const theme = fs.readFileSync(path.join(app, 'theme.css'), 'utf8');

// Load motion.js into a fake window so revealOnce can be driven without a browser.
function load({ reduced = false } = {}) {
  const listeners = {}, clock = { t: 1000 };
  const win = { location: { hash: '#backtest' }, addEventListener: (e, f) => { listeners[e] = f; }, matchMedia: () => ({ matches: reduced }), performance: { now: () => clock.t } };
  vm.runInNewContext(fs.readFileSync(path.join(app, 'motion.js'), 'utf8'), win);
  const el = id => { const cls = new Set(); return { id, style: {}, offsetWidth: 0, classList: { add: c => cls.add(c), remove: c => cls.delete(c), has: c => cls.has(c) } }; };
  return { win, listeners, clock, el };
}

test('a chart draws in once per page visit, not on every redraw', () => {
  const { win, listeners, clock, el } = load();
  const first = el('btChart'); win.revealOnce(first);
  assert.ok(first.classList.has('chart-reveal'));
  clock.t += 300; // a page re-render swaps the element mid-draw: it carries on from where it was
  const swapped = el('btChart'); win.revealOnce(swapped);
  assert.ok(swapped.classList.has('chart-reveal'));
  assert.equal(swapped.style.animationDelay, '-300ms');
  clock.t += 2000;
  const redraw = el('btChart'); win.revealOnce(redraw);
  assert.ok(!redraw.classList.has('chart-reveal'), 'same chart, same page, after it has drawn: no replay');
  listeners.hashchange(); // leaving and coming back is a new visit
  const again = el('btChart'); win.revealOnce(again);
  assert.ok(again.classList.has('chart-reveal'));
});

test('reduced motion turns the chart reveal off', () => {
  const { win, el } = load({ reduced: true });
  const chart = el('btChart'); win.revealOnce(chart);
  assert.ok(!chart.classList.has('chart-reveal'));
});

test('page entrance stays within 200 to 300 ms and reduced motion switches animations off', () => {
  const ms = Number(theme.match(/animation:tra-fade-up \.(\d+)s/)[1]) * 10;
  assert.ok(ms >= 200 && ms <= 300, `entrance is ${ms} ms`);
  assert.match(theme, /@media \(prefers-reduced-motion:reduce\)\{[^}]*\.chart-reveal\{animation:none\}/);
});
