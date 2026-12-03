// Live prices from Kraken's public websocket (v2). No key is needed and nothing private is sent.
// History comes from the app's own /api/market route; this file only adds the live part on top.
// The pure helpers are tested in node; the socket wiring below them runs in the browser.
(function (root) {
  const WS_URL = 'wss://ws.kraken.com/v2';
  const INTERVAL_MINUTES = { '1m': 1, '5m': 5, '15m': 15, '1h': 60, '1d': 1440 };
  const STALE_MS = 45000; // no message for this long means the price may be old

  const positive = (...n) => n.every(x => Number.isFinite(x) && x > 0);

  // One ohlc message -> candles. Anything with a missing, zero or negative price is dropped, never drawn.
  function parseOhlc(msg) {
    if (msg?.channel !== 'ohlc' || !Array.isArray(msg.data)) return [];
    return msg.data.map(d => ({ time: Date.parse(d.interval_begin), o: +d.open, h: +d.high, l: +d.low, c: +d.close, v: Number.isFinite(+d.volume) ? +d.volume : null, symbol: d.symbol }))
      .filter(b => Number.isFinite(b.time) && positive(b.o, b.h, b.l, b.c));
  }

  // One ticker message -> the latest trade price with its time. Returns null for anything unusable.
  function parseTicker(msg) {
    if (msg?.channel !== 'ticker' || !Array.isArray(msg.data) || !msg.data[0]) return null;
    const d = msg.data[0], last = +d.last, t = d.timestamp ? Date.parse(d.timestamp) : NaN;
    return positive(last) ? { symbol: d.symbol, last, bid: positive(+d.bid) ? +d.bid : null, ask: positive(+d.ask) ? +d.ask : null, time: Number.isFinite(t) ? t : null } : null;
  }

  // Fold a live candle into the loaded history: same start time replaces the last candle, a later one appends, an older one is ignored.
  function mergeBar(bars, bar) {
    if (!bars.length) return [bar];
    const last = bars[bars.length - 1];
    if (bar.time === last.time) return [...bars.slice(0, -1), bar];
    if (bar.time > last.time) return [...bars, bar];
    return bars;
  }

  const isStale = (lastAt, now = Date.now(), limit = STALE_MS) => lastAt == null || now - lastAt > limit;

  // Open a socket for one symbol and interval. Callbacks: onTick(ticker), onBar(candle), onStatus(state).
  // States: connecting, live, stale, reconnecting, failed. After 4 failed reconnects it stops and says so.
  function subscribe({ ws, interval = '1m' }, { onTick, onBar, onStatus } = {}, WS = root.WebSocket) {
    const minutes = INTERVAL_MINUTES[interval];
    if (!WS || !minutes || !/^[A-Z0-9]{2,12}\/USD$/.test(ws)) { onStatus?.('failed'); return { close() {}, lastAt: () => null }; }
    let sock, closed = false, tries = 0, lastAt = null, timer;
    const status = s => { if (!closed) onStatus?.(s); };
    function open() {
      status(tries ? 'reconnecting' : 'connecting');
      sock = new WS(WS_URL);
      sock.onopen = () => {
        tries = 0;
        sock.send(JSON.stringify({ method: 'subscribe', params: { channel: 'ticker', symbol: [ws] } }));
        sock.send(JSON.stringify({ method: 'subscribe', params: { channel: 'ohlc', symbol: [ws], interval: minutes, snapshot: false } }));
      };
      sock.onmessage = ev => {
        let m; try { m = JSON.parse(ev.data); } catch { return; }
        if (m?.method === 'subscribe' && m.success === false) { status('failed'); return; } // Kraken refused a subscription: do not claim to be live
        const t = parseTicker(m), bars = parseOhlc(m);
        if (!t && !bars.length) return; // heartbeats, acks and status messages
        lastAt = Date.now(); status('live');
        if (t) onTick?.(t);
        for (const b of bars) onBar?.(b);
      };
      sock.onclose = () => { if (closed) return; if (++tries > 4) return status('failed'); status('reconnecting'); timer = setTimeout(open, Math.min(1000 * 2 ** tries, 15000)); };
      sock.onerror = () => { try { sock.close(); } catch {} };
    }
    open();
    const watchdog = setInterval(() => { if (!closed && lastAt != null && isStale(lastAt)) status('stale'); }, 5000);
    return { close() { closed = true; clearTimeout(timer); clearInterval(watchdog); try { sock?.close(); } catch {} }, lastAt: () => lastAt };
  }

  const api = { WS_URL, INTERVAL_MINUTES, STALE_MS, parseOhlc, parseTicker, mergeBar, isStale, subscribe };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.LiveFeed = api;
})(typeof window !== 'undefined' ? window : globalThis);
