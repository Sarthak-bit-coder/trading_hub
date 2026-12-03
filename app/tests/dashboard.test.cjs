const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const app = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(app, f), 'utf8');

// Run home() against a fake page and saved state, and return the HTML it writes.
function render(state, lessons = [{ n: 1, title: 'One' }, { n: 2, title: 'Two' }, { n: 3, title: 'Three' }]) {
  const out = { innerHTML: '' };
  const ctx = vm.createContext({
    app: out, state, LESSONS: lessons, esc: s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';'),
    cash: n => '$' + n.toFixed(2), lessonByN: n => lessons.find(l => l.n === +n),
    dueItems: () => ({ questions: [], misconceptions: [], total: 0 }), BacktestStrategies: { all: [{ id: 'sma-cross', name: 'SMA crossover' }] },
  });
  vm.runInContext(read('stages.js').replace('if (typeof module', '//'), ctx);
  vm.runInContext(read('tracks.js').replace('if (typeof module', '//'), ctx);
  vm.runInContext(read('dashboard.js'), ctx);
  ctx.home();
  return out.innerHTML;
}

test('the path has the ten requested stages in order', () => {
  const STAGES = require('../stages.js');
  assert.deepEqual(STAGES.map(s => s.title), ['Money foundations', 'Markets and asset classes', 'Investing vs trading', 'Maths and probability',
    'Data skills with Python', 'Backtesting', 'Is it luck?', 'Paper trading', 'Capstone', 'Advanced electives']);
  const all = STAGES.flatMap(s => s.lessons).sort((a, b) => a - b);
  assert.deepEqual(all, Array.from({ length: 29 }, (_, i) => i + 1), 'every lesson sits in exactly one stage');
});

test('a new learner is told to start, with no invented numbers', () => {
  const html = render({ read: [], mastered: [] });
  assert.match(html, /Start here/);
  assert.match(html, /No paper trades yet/);
  assert.match(html, /No backtests yet/);
  assert.match(html, /No lessons yet/);
  assert.doesNotMatch(html, /streak|XP/i);
});

test('resume points at the lesson the learner reopened', () => {
  const html = render({ read: [1, 2], mastered: [1], lesson: 2 });
  assert.match(html, /Continue where you left off/);
  assert.match(html, /Lesson 2: Two/);
  assert.match(html, /href="#lesson\/2"/);
});

test('backtest result is signed and coloured as gain or loss', () => {
  const win = render({ read: [], mastered: [], experiments: [{ rule: 'sma-cross', bars: 250, netPnl: 120.5, date: new Date().toISOString() }] });
  assert.match(win, /gain">\+\$120\.50/);
  assert.match(win, /SMA crossover/);
  const loss = render({ read: [], mastered: [], experiments: [{ rule: 'sma-cross', bars: 250, netPnl: -40, date: new Date().toISOString() }] });
  assert.match(loss, /loss">−\$40\.00/);
});

test('last paper trade shows side, size and price from saved state', () => {
  const html = render({ read: [], mastered: [], paperTrades: [{ side: 'buy', symbol: 'AAPL', qty: 10, price: 190.12, at: new Date().toISOString() }] });
  assert.match(html, /Bought <span class="fig">10<\/span> AAPL at <span class="fig">\$190\.12/);
});
