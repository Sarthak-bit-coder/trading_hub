// Popular symbols for the pickers, and real-price lookups through the app's market API.
(function (root) {
  const STOCKS = {
    AAPL: 'Apple', MSFT: 'Microsoft', NVDA: 'NVIDIA', AMZN: 'Amazon', GOOGL: 'Alphabet', META: 'Meta Platforms', TSLA: 'Tesla',
    AVGO: 'Broadcom', 'BRK.B': 'Berkshire Hathaway', JPM: 'JPMorgan Chase', V: 'Visa', MA: 'Mastercard', UNH: 'UnitedHealth',
    LLY: 'Eli Lilly', JNJ: 'Johnson & Johnson', XOM: 'Exxon Mobil', WMT: 'Walmart', PG: 'Procter & Gamble', HD: 'Home Depot',
    COST: 'Costco', NFLX: 'Netflix', AMD: 'AMD', INTC: 'Intel', KO: 'Coca-Cola', PEP: 'PepsiCo', DIS: 'Disney', BA: 'Boeing',
    CRM: 'Salesforce', ORCL: 'Oracle', ADBE: 'Adobe', PLTR: 'Palantir', UBER: 'Uber',
  };
  const ETFS = {
    SPY: 'S&P 500 ETF', QQQ: 'Nasdaq-100 ETF', DIA: 'Dow Jones ETF', IWM: 'Russell 2000 ETF', VTI: 'Total US market ETF',
    VOO: 'Vanguard S&P 500 ETF', TLT: '20+ year Treasury ETF', SHY: '1-3 year Treasury ETF', GLD: 'Gold ETF', XLK: 'Tech sector ETF',
  };
  // Crypto symbol -> CoinPaprika id (quotes) and Kraken pair (daily bars).
  const CRYPTO = {
    'BTC-USD': ['btc-bitcoin', 'XBTUSD', 'Bitcoin'], 'ETH-USD': ['eth-ethereum', 'ETHUSD', 'Ethereum'], 'SOL-USD': ['sol-solana', 'SOLUSD', 'Solana'],
    'XRP-USD': ['xrp-xrp', 'XRPUSD', 'XRP'], 'ADA-USD': ['ada-cardano', 'ADAUSD', 'Cardano'], 'DOGE-USD': ['doge-dogecoin', 'XDGUSD', 'Dogecoin'],
    'AVAX-USD': ['avax-avalanche', 'AVAXUSD', 'Avalanche'], 'LINK-USD': ['link-chainlink', 'LINKUSD', 'Chainlink'],
    'LTC-USD': ['ltc-litecoin', 'LTCUSD', 'Litecoin'], PEPE: ['pepe-pepe', 'PEPEUSD', 'Pepe'],
  };
  // Every online USD pair on Kraken, loaded once from the app's server: base ('BTC') -> { pair: 'XBTUSD', ws: 'BTC/USD' }.
  let PAIRS = {}, pairsLoaded = null;
  const setPairs = list => { PAIRS = Object.fromEntries((list || []).map(p => [p.base, { pair: p.pair, ws: p.ws }])); };
  async function loadPairs() {
    pairsLoaded ||= fetch('/api/market/crypto/kraken/pairs').then(r => r.ok ? r.json() : null).then(j => { if (j?.pairs?.length) setPairs(j.pairs); return Object.keys(PAIRS).length; }).catch(() => 0);
    return pairsLoaded;
  }
  const baseOf = s => String(s).toUpperCase().replace(/-USD$/, '');
  const isCrypto = s => Object.hasOwn(CRYPTO, s) || (/-USD$/.test(String(s)) && Object.hasOwn(PAIRS, baseOf(s)));
  const krakenPair = s => CRYPTO[String(s).toUpperCase()]?.[1] || PAIRS[baseOf(s)]?.pair || null;
  const wsSymbol = s => PAIRS[baseOf(s)]?.ws || (CRYPTO[String(s).toUpperCase()] ? baseOf(s).replace('XBT', 'BTC') + '/USD' : null);
  // Crypto first: it is live and free for everyone, so it leads the picker. Stocks and ETFs follow.
  const all = () => [...new Set([...Object.keys(CRYPTO), ...Object.keys(PAIRS).map(b => b + '-USD')]), ...Object.keys(STOCKS), ...Object.keys(ETFS)];
  const label = s => STOCKS[s] || ETFS[s] || CRYPTO[s]?.[2] || (PAIRS[baseOf(s)] ? baseOf(s) : '');
  const category = s => isCrypto(s) ? 'Crypto' : ETFS[s] ? 'ETFs' : 'Stocks';
  // What someone typed -> the symbol the app uses. 'btc', 'BTCUSD', 'XBT/USD' all give BTC-USD; a plain ticker stays a stock.
  function resolve(text) {
    const t = String(text || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!t) return null;
    if (Object.hasOwn(STOCKS, t) || Object.hasOwn(ETFS, t)) return t; // a known stock wins over a coin with the same letters
    const crypto = t.replace(/[\/_-]?USD$/, '').replace(/^XBT$/, 'BTC').replace(/^XDG$/, 'DOGE');
    for (const c of [crypto, t]) { if (Object.hasOwn(CRYPTO, c + '-USD')) return c + '-USD'; if (Object.hasOwn(PAIRS, c)) return c + '-USD'; }
    if (Object.hasOwn(CRYPTO, t)) return t;
    return /^[A-Z][A-Z0-9.]{0,9}$/.test(t) ? t : null;
  }

  const round = p => p >= 1 ? Math.round(p * 100) / 100 : +Number(p).toPrecision(6);
  async function get(url) {
    const r = await fetch(url), j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) throw new Error(j.error || 'HTTP ' + r.status);
    return j;
  }
  // Latest price: Finnhub quote for stocks/ETFs, CoinPaprika for listed crypto.
  async function quote(symbol) {
    const s = String(symbol).toUpperCase();
    if (/-USD$/.test(s) && !isCrypto(s)) await loadPairs();
    if (isCrypto(s)) { // the newest one-minute candle from Kraken: its close is the latest trade price and its start is the time
      const j = await get('/api/market/crypto/kraken?interval=1&pair=' + encodeURIComponent(krakenPair(s))), b = j.bars?.at(-1);
      if (!b || !(b.c > 0)) throw new Error('Kraken returned no price for ' + s);
      return { price: round(b.c), time: b.time, provider: 'Kraken', category: 'Crypto' };
    }
    if (/-USD$/.test(s)) throw new Error('Kraken does not list ' + s + '.');
    const j = await get('/api/market/finnhub?symbol=' + encodeURIComponent(s));
    return { price: round(j.quote.c), time: j.quote.time, provider: 'Finnhub', category: category(s) };
  }
  root.MarketSymbols = { all, label, category, isCrypto, quote, krakenPair, wsSymbol, resolve, loadPairs, _setPairs: setPairs, stocks: () => [...Object.keys(STOCKS), ...Object.keys(ETFS)] };
})(typeof window !== 'undefined' ? window : globalThis);
