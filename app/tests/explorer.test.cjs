const test = require('node:test');
const assert = require('node:assert/strict');
const { analyze, missingWeekdays, isStale } = require('../explorer.js');

const day = s => Date.parse(`${s}T00:00:00Z`);
const bars = (rows) => rows.map(([d, c]) => ({ time: day(d), o: c, h: c, l: c, c, v: null }));

test('a known close series gives the exact returns and drawdown', () => {
  // Closes chosen so every ratio is exact in binary floating point.
  const a = analyze(bars([['2026-01-05', 64], ['2026-01-06', 80], ['2026-01-07', 100], ['2026-01-08', 75]]));
  assert.deepEqual(a.returns.map(r => r.value), [0.25, 0.25, -0.25]);
  assert.equal(a.totalReturn, 0.171875);
  assert.equal(a.maxDrawdown, -0.25);
  assert.deepEqual(a.growth.map(g => g.value), [1, 1.25, 1.5625, 1.171875]);
});

test('a 2:1 split is a 0% return on adjusted closes and a -50% drop on raw closes', () => {
  const raw = bars([['2026-01-05', 100], ['2026-01-06', 100], ['2026-01-07', 50], ['2026-01-08', 50]]);
  const adjusted = bars([['2026-01-05', 50], ['2026-01-06', 50], ['2026-01-07', 50], ['2026-01-08', 50]]);
  assert.equal(analyze(adjusted).totalReturn, 0);
  assert.equal(analyze(adjusted).maxDrawdown, 0);
  assert.equal(analyze(raw).totalReturn, -0.5);
});

test('a zero, missing or non-numeric close is rejected, never charted as a price', () => {
  for (const bad of [0, -1, null, NaN, undefined]) {
    assert.throws(() => analyze([{ time: day('2026-01-05'), c: 10 }, { time: day('2026-01-06'), c: bad }]), /Unusable close on 2026-01-06/);
  }
  assert.throws(() => analyze([]), /at least two bars/);
});

test('missing weekdays are listed, weekends are not', () => {
  // Fri 2026-01-02, then Tue 2026-01-06: Mon 01-05 is missing, Sat/Sun are not.
  assert.deepEqual(missingWeekdays(bars([['2026-01-02', 1], ['2026-01-06', 1]])), ['2026-01-05']);
});

test('daily data older than four days is stale', () => {
  assert.equal(isStale(day('2026-11-20'), day('2026-11-23')), false);
  assert.equal(isStale(day('2026-11-20'), day('2026-11-25')), true);
  // A past range is not stale when its last bar is close to the requested end date.
  assert.equal(isStale(day('2022-12-30'), day('2023-01-02')), false);
});

test('identical inputs give identical outputs', () => {
  const input = bars([['2026-01-05', 10], ['2026-01-07', 11], ['2026-01-08', 9.5]]);
  assert.deepEqual(analyze(input), analyze(structuredClone(input)));
});
