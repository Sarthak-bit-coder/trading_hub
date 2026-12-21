const test = require('node:test');
const assert = require('node:assert/strict');
const { run } = require('./engine.js');
const strategies = require('./strategies.js');
const { generateBars } = require('./synthetic.js');
const { costSweep, costSummary, walkForward } = require('./validation.js');

const bars = generateBars({ seed: 7, count: 700 }).bars;
const def = strategies.all.find(x => x.id === 'bollinger-reentry');
const defaults = Object.fromEntries(Object.entries(def.schema).map(([k, s]) => [k, s.default]));
const spec = { strategy: Object.assign(Object.create(def), { params: defaults }), startEquity: 10000, allocationPct: 25, feeBps: 5, slippageBps: 5, stopLossPct: null, targetPct: null, annualizationFactor: 252, seed: 1 };

test('the cost sweep scales fees and slippage and never improves as costs rise', () => {
  const rows = costSweep(run, bars, spec);
  assert.deepEqual(rows.map(r => r.multiplier), [0, 1, 2, 4]);
  assert.deepEqual(rows.map(r => r.feeBps), [0, 5, 10, 20]);
  assert.deepEqual(rows.map(r => r.slippageBps), [0, 5, 10, 20]);
  for (let i = 1; i < rows.length; i++) assert.ok(rows[i].netPnl <= rows[i - 1].netPnl + 1e-9, `net result at ${rows[i].multiplier}x is not above ${rows[i - 1].multiplier}x`);
  assert.ok(rows[0].trades > 0, 'the rule trades on this data');
  assert.equal(rows[1].netPnl, run({ bars, ...spec }).netPnl, 'the 1x row is the normal run');
});

test('the cost summary is plain English and says when heavy costs turn the result negative', () => {
  const text = costSummary([{ multiplier: 0, netPnl: 500 }, { multiplier: 1, netPnl: 300 }, { multiplier: 2, netPnl: 100 }, { multiplier: 4, netPnl: -250 }]);
  assert.match(text, /With no costs the rule would have ended up \$500\.00/);
  assert.match(text, /costs took \$200\.00/);
  assert.match(text, /At 4× your costs the result turns negative/);
});

test('walk-forward windows are ordered, never overlap train with test, and pick parameters from the grid', () => {
  const grid = [{ length: 10, k: 2 }, { length: 20, k: 2 }, { length: 30, k: 1.5 }];
  const wf = walkForward(run, bars, def, spec, grid, { trainBars: 200, testBars: 100 });
  assert.equal(wf.windows.length, Math.floor((bars.length - 200 - 100) / 100) + 1);
  wf.windows.forEach((w, i) => {
    assert.ok(w.trainFrom < w.trainTo && w.trainTo < w.testFrom && w.testFrom < w.testTo, `window ${i} is in order`);
    if (i) assert.ok(w.testFrom > wf.windows[i - 1].testTo, 'test windows do not overlap');
    assert.ok(grid.some(g => g.length === w.bestParams.length && g.k === w.bestParams.k), 'best parameters come from the grid');
  });
  assert.equal(wf.windows.reduce((a, w) => a + w.testNet, 0), wf.totalTestNet);
});

test('walk-forward is deterministic and measures the test bars only', () => {
  const grid = [{ length: 20, k: 2 }, { length: 30, k: 2 }];
  const a = walkForward(run, bars, def, spec, grid, { trainBars: 250, testBars: 125 });
  const b = walkForward(run, bars, def, spec, grid, { trainBars: 250, testBars: 125 });
  assert.deepEqual(a, b);
  const w = a.windows[0], joint = run({ bars: bars.slice(0, 375), ...spec, strategy: Object.assign(Object.create(def), { params: w.bestParams }) }).equity;
  assert.equal(w.testNet, joint[374].value - joint[249].value);
});

test('walk-forward refuses data that is too short or an empty grid', () => {
  assert.throws(() => walkForward(run, bars.slice(0, 100), def, spec, [defaults], { trainBars: 200, testBars: 100 }), /Need at least 300 bars/);
  assert.throws(() => walkForward(run, bars, def, spec, [], { trainBars: 200, testBars: 100 }), /grid is empty/);
});
