const test = require('node:test');
const assert = require('node:assert/strict');
require('../symbols.js');
const S = globalThis.MarketSymbols;

S._setPairs([
  { base: 'BTC', pair: 'XBTUSD', ws: 'BTC/USD' }, { base: 'SOL', pair: 'SOLUSD', ws: 'SOL/USD' },
  { base: 'DOGE', pair: 'XDGUSD', ws: 'DOGE/USD' }, { base: 'ZEC', pair: 'ZECUSD', ws: 'ZEC/USD' }, { base: 'META', pair: 'METAUSD', ws: 'META/USD' },
]);

test('what someone types becomes the symbol the app uses', () => {
  const cases = { btc: 'BTC-USD', BTCUSD: 'BTC-USD', 'xbt/usd': 'BTC-USD', 'eth-usd': 'ETH-USD', zec: 'ZEC-USD', 'ZEC-USD': 'ZEC-USD', xdg: 'DOGE-USD', aapl: 'AAPL', spy: 'SPY', ' msft ': 'MSFT', 'BRK.B': 'BRK.B' };
  for (const [typed, want] of Object.entries(cases)) assert.equal(S.resolve(typed), want, typed);
});

test('input that cannot be a symbol resolves to nothing', () => {
  for (const bad of ['', '   ', '!!', '1abc', null, undefined, 'a'.repeat(20)]) assert.equal(S.resolve(bad), null, String(bad));
});

test('a known stock beats a coin with the same letters', () => {
  assert.equal(S.resolve('META'), 'META'); // Meta Platforms, even though Kraken lists a META pair
  assert.equal(S.resolve('meta-usd'), 'META-USD');
});

test('every pair Kraken lists is searchable and carries the names the REST and websocket APIs need', () => {
  assert.ok(S.all().includes('ZEC-USD'));
  assert.equal(S.isCrypto('ZEC-USD'), true); assert.equal(S.isCrypto('AAPL'), false); assert.equal(S.isCrypto('QWE-USD'), false);
  assert.equal(S.krakenPair('ZEC-USD'), 'ZECUSD'); assert.equal(S.krakenPair('BTC-USD'), 'XBTUSD'); assert.equal(S.krakenPair('AAPL'), null);
  assert.equal(S.wsSymbol('ZEC-USD'), 'ZEC/USD'); assert.equal(S.wsSymbol('DOGE-USD'), 'DOGE/USD'); assert.equal(S.wsSymbol('BTC-USD'), 'BTC/USD');
  assert.equal(S.category('ZEC-USD'), 'Crypto'); assert.equal(S.category('SPY'), 'ETFs'); assert.equal(S.category('AAPL'), 'Stocks');
});

const withFetch = async (fn, body, status = 200) => {
  const real = globalThis.fetch; let url;
  globalThis.fetch = async u => { url = u; return { ok: status === 200, status, json: async () => body }; };
  try { return await fn(() => url); } finally { globalThis.fetch = real; }
};

test('a crypto quote is the newest one-minute Kraken close with its own time', async () => {
  const bars = [{ time: 1000, c: 59000 }, { time: 61000, c: 59010.55 }];
  const q = await withFetch(async url => { const r = await S.quote('BTC-USD'); assert.match(url(), /pair=XBTUSD/); assert.match(url(), /interval=1/); return r; }, { bars });
  assert.deepEqual([q.price, q.time, q.provider, q.category], [59010.55, 61000, 'Kraken', 'Crypto']);
});

test('a failed or empty crypto quote throws, it never becomes a price', async () => {
  await assert.rejects(withFetch(() => S.quote('BTC-USD'), { bars: [] }), /no price/);
  await assert.rejects(withFetch(() => S.quote('BTC-USD'), { bars: [{ time: 1, c: 0 }] }), /no price/);
  await assert.rejects(withFetch(() => S.quote('BTC-USD'), { error: 'Kraken provider error' }, 502), /Kraken provider error/);
});
