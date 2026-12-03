const test = require('node:test');
const assert = require('node:assert/strict');
const { parseOhlc, parseTicker, mergeBar, isStale, subscribe, STALE_MS } = require('../feed.js');

const ohlc = (d, extra = {}) => ({ channel: 'ohlc', type: 'update', data: [{ symbol: 'BTC/USD', open: '100', high: '110', low: '95', close: '105', volume: '2.5', interval_begin: '2026-12-02T10:05:00.000000Z', interval: 1, ...d }], ...extra });

test('ohlc messages become candles with numeric prices and a millisecond time', () => {
  const [b] = parseOhlc(ohlc());
  assert.deepEqual([b.time, b.o, b.h, b.l, b.c, b.v], [Date.UTC(2026, 11, 2, 10, 5), 100, 110, 95, 105, 2.5]);
});

test('a candle with a zero, negative, missing or non-numeric price is dropped, never drawn', () => {
  for (const bad of [{ close: '0' }, { open: '-1' }, { high: null }, { low: 'abc' }, { interval_begin: 'not a date' }]) assert.deepEqual(parseOhlc(ohlc(bad)), [], JSON.stringify(bad));
  assert.deepEqual(parseOhlc({ channel: 'heartbeat' }), []);
  assert.deepEqual(parseOhlc(null), []);
});

test('ticker messages give the last price, or null when it is unusable', () => {
  const ok = parseTicker({ channel: 'ticker', data: [{ symbol: 'BTC/USD', last: 59005, bid: 59004.9, ask: 59005.1, timestamp: '2026-12-02T10:05:03.200Z' }] });
  assert.equal(ok.last, 59005); assert.equal(ok.bid, 59004.9); assert.equal(ok.time, Date.UTC(2026, 11, 2, 10, 5, 3, 200));
  for (const bad of [{ last: 0 }, { last: null }, { last: 'x' }]) assert.equal(parseTicker({ channel: 'ticker', data: [{ symbol: 'BTC/USD', ...bad }] }), null);
  assert.equal(parseTicker({ channel: 'ticker', data: [] }), null);
});

test('mergeBar replaces the forming candle, appends a new one and ignores an older one', () => {
  const a = { time: 1000, o: 1, h: 2, l: 1, c: 2 }, b = { time: 2000, o: 2, h: 3, l: 2, c: 3 };
  assert.deepEqual(mergeBar([a], { ...a, c: 5 }), [{ ...a, c: 5 }]);
  assert.deepEqual(mergeBar([a], b), [a, b]);
  assert.deepEqual(mergeBar([a, b], { time: 500, o: 1, h: 1, l: 1, c: 1 }), [a, b]);
  assert.deepEqual(mergeBar([], a), [a]);
});

test('a price is stale after 45 seconds of silence, and unknown before the first message', () => {
  assert.equal(isStale(null, 1000), true);
  assert.equal(isStale(1000, 1000 + STALE_MS), false);
  assert.equal(isStale(1000, 1000 + STALE_MS + 1), true);
});

class FakeSocket {
  static all = [];
  constructor(url) { this.url = url; this.sent = []; FakeSocket.all.push(this); }
  send(s) { this.sent.push(JSON.parse(s)); }
  close() { this.closed = true; this.onclose?.(); }
}

test('subscribe sends ticker and ohlc subscriptions and reports live data', () => {
  FakeSocket.all = [];
  const states = [], ticks = [], bars = [];
  const feed = subscribe({ ws: 'BTC/USD', interval: '5m' }, { onStatus: s => states.push(s), onTick: t => ticks.push(t), onBar: b => bars.push(b) }, FakeSocket);
  const s = FakeSocket.all[0];
  assert.equal(s.url, 'wss://ws.kraken.com/v2'); assert.deepEqual(states, ['connecting']);
  s.onopen();
  assert.deepEqual(s.sent.map(m => [m.params.channel, m.params.interval ?? null]), [['ticker', null], ['ohlc', 5]]);
  s.onmessage({ data: JSON.stringify({ channel: 'heartbeat' }) });
  assert.deepEqual(states, ['connecting']); // a heartbeat is not data
  s.onmessage({ data: 'not json' });
  s.onmessage({ data: JSON.stringify({ channel: 'ticker', data: [{ symbol: 'BTC/USD', last: 100 }] }) });
  s.onmessage({ data: JSON.stringify(ohlc()) });
  assert.deepEqual(states, ['connecting', 'live', 'live']); assert.equal(ticks[0].last, 100); assert.equal(bars[0].c, 105);
  assert.ok(feed.lastAt() > 0);
  feed.close(); assert.equal(s.closed, true);
});

test('subscribe refuses a bad symbol or interval without opening a socket', () => {
  FakeSocket.all = [];
  const states = [];
  for (const arg of [{ ws: 'BTCUSD', interval: '1m' }, { ws: 'BTC/USD', interval: '7m' }, { ws: 'BTC/EUR', interval: '1m' }]) subscribe(arg, { onStatus: s => states.push(s) }, FakeSocket);
  assert.deepEqual(states, ['failed', 'failed', 'failed']); assert.equal(FakeSocket.all.length, 0);
});

test('subscribe reconnects, then gives up and says failed instead of pretending to be live', async () => {
  FakeSocket.all = [];
  const states = [];
  const realSetTimeout = global.setTimeout; global.setTimeout = (fn) => realSetTimeout(fn, 0);
  try {
    const feed = subscribe({ ws: 'ETH/USD', interval: '1m' }, { onStatus: s => states.push(s) }, FakeSocket);
    for (let i = 0; i < 6; i++) { FakeSocket.all.at(-1).onclose(); await new Promise(r => realSetTimeout(r, 5)); }
    assert.equal(states.at(-1), 'failed'); assert.ok(states.includes('reconnecting')); assert.ok(!states.includes('live'));
    const n = FakeSocket.all.length; await new Promise(r => realSetTimeout(r, 20)); assert.equal(FakeSocket.all.length, n); // no more attempts
    feed.close();
  } finally { global.setTimeout = realSetTimeout; }
});

test('a subscription Kraken refuses is reported as failed, never as live', () => {
  FakeSocket.all = [];
  const states = [];
  const feed = subscribe({ ws: 'BTC/USD', interval: '1m' }, { onStatus: s => states.push(s) }, FakeSocket);
  const s = FakeSocket.all[0]; s.onopen();
  s.onmessage({ data: JSON.stringify({ method: 'subscribe', success: false, error: 'Currency pair not supported', req_id: 1 }) });
  assert.deepEqual(states, ['connecting', 'failed']);
  feed.close(); // stop the watchdog timer so the test process can exit
});
