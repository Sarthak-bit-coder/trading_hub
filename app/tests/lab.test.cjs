const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { priceSource, quoteNote, backtestSummary, orderPreview, notProven, QUOTE_STALE_MS } = require('../lab.js');

const now = Date.parse('2026-12-02T15:00:00Z');

test('a price shows its source and time, and is flagged once older than 20 minutes', () => {
  const fresh = priceSource({ provider: 'Finnhub', time: now - 5 * 60e3 }, now);
  assert.equal(fresh.text, 'Finnhub, 14:55 UTC, 5 minutes ago');
  assert.equal(fresh.stale, false);
  const old = priceSource({ provider: 'Finnhub', time: Math.floor((now - 3 * 36e5) / 1000) }, now); // epoch seconds work too
  assert.match(old.text, /12:00 UTC, 3 hours ago/);
  assert.equal(old.stale, true);
  assert.ok(QUOTE_STALE_MS === 20 * 60 * 1000);
  assert.match(quoteNote({ provider: 'CoinPaprika', time: now - 2 * 36e5 }, now), /class="stale"/);
  assert.doesNotMatch(quoteNote({ provider: 'CoinPaprika', time: now - 60e3 }, now), /stale/);
});

test('the backtest summary is plain English with the real figures', () => {
  const text = backtestSummary({ symbol: 'SPY', source: 'Tiingo', trades: 1, netPnl: -312.4, maxDrawdown: -0.123, firstClose: 100, lastClose: 125 });
  assert.match(text, /closed 1 trade and ended down \$312\.40 after costs/);
  assert.match(text, /changed the price by \+25\.00%/);
  assert.match(text, /worst fall from a peak was 12\.3%/);
});

test('the order preview says what the order does in dollars', () => {
  const text = orderPreview({ symbol: 'AAPL', side: 'buy', qty: 10, price: 190, fee: 1, sl: 185, tp: 200, cashAfter: 8099 });
  assert.match(text, /buy 10 AAPL at about \$190\.00/);
  assert.match(text, /about \$1,900\.00 plus \$1\.00 in fees/);
  assert.match(text, /stop at \$185\.00, you would lose about \$50\.00/);
  assert.match(text, /target at \$200\.00, you would gain about \$100\.00/);
  assert.match(text, /simulated fill/);
});

test('both labs carry a "what this does not prove" box', () => {
  assert.match(notProven('backtest'), /What this does not prove[\s\S]*future prices/);
  assert.match(notProven('paper'), /What this does not prove[\s\S]*simulated/);
});

test('the labs are laid out with watchlist, chart, tabs and a right-hand panel', () => {
  const ui = fs.readFileSync(path.join(__dirname, '..', 'backtest', 'ui.js'), 'utf8'), paper = fs.readFileSync(path.join(__dirname, '..', 'paper.js'), 'utf8');
  for (const src of [ui, paper]) for (const part of ['class="lab"', 'lab-left', 'lab-center', 'lab-right', 'labTabs(']) assert.ok(src.includes(part), part);
  for (const tab of ["id:'results'", "id:'data'", "id:'history'"]) assert.ok(ui.includes(tab), tab);
  assert.ok(ui.includes('btRange('), 'range buttons');
});
