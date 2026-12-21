const test = require('node:test');
const assert = require('node:assert/strict');
const { search, legendText, liveLabel, fmtPrice } = require('../chartbar.js');

const names = { 'BTC-USD': 'Bitcoin', 'ETH-USD': 'Ethereum', AAPL: 'Apple', AMZN: 'Amazon', SPY: 'S&P 500 ETF', 'WBTC-USD': '' };
const list = Object.keys(names), label = s => names[s] || '';

test('an exact ticker ranks first, then starts-with, then a name match', () => {
  assert.deepEqual(search('btc', list, label), ['BTC-USD', 'WBTC-USD']);
  assert.deepEqual(search('a', list, label), ['AAPL', 'AMZN']);
  assert.equal(search('s', list, label)[0], 'SPY'); // a ticker that starts with S ranks first
  assert.deepEqual(search('bitcoin', list, label), ['BTC-USD']);
  assert.deepEqual(search('apple', list, label), ['AAPL']);
});

test('the search ignores case and spaces, and an empty query lists the first symbols', () => {
  assert.deepEqual(search(' e t h ', list, label), ['ETH-USD']);
  assert.deepEqual(search('', list, label, 3), ['BTC-USD', 'ETH-USD', 'AAPL']);
  assert.deepEqual(search('zzz', list, label), []);
});

test('search never returns more than the limit', () => {
  const many = Array.from({ length: 50 }, (_, i) => 'C' + i + '-USD');
  assert.equal(search('c', many, () => '', 12).length, 12);
});

test('the legend shows open, high, low, close and the change against the previous close', () => {
  const l = legendText({ o: 100, h: 110, l: 95, c: 105 }, 100);
  assert.equal(l.text, 'O 100.00  H 110.00  L 95.00  C 105.00'); assert.equal(l.change, '+5.00%'); assert.equal(l.up, true);
  const d = legendText({ o: 100, h: 101, l: 90, c: 95 }, 100);
  assert.equal(d.change, '−5.00%'); assert.equal(d.up, false);
  assert.equal(legendText({ o: 100, h: 101, l: 99, c: 101 }, null).change, '+1.00%'); // no previous close: change against the open
  assert.equal(legendText(null, 1), '');
});

test('prices format with thousands separators above 1000 and keep precision for small coins', () => {
  assert.equal(fmtPrice(59444.5), '59,444.50'); assert.equal(fmtPrice(12.3456), '12.35'); assert.equal(fmtPrice(0.00001234), '0.00001234');
  assert.equal(fmtPrice(NaN), '—');
});

test('each feed state has a plain-words badge, and an unknown state falls back to history', () => {
  assert.deepEqual(liveLabel('live'), ['live', 'Live']);
  assert.match(liveLabel('stale')[1], /may be old/);
  assert.match(liveLabel('failed')[1], /unavailable/);
  assert.deepEqual(liveLabel('closed'), ['stale', 'Market closed or quote delayed']);
  assert.deepEqual(liveLabel('nonsense'), liveLabel('history'));
});
