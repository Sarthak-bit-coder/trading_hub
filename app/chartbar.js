// The bar above a price chart, modelled on TradingView: a symbol picker with search, interval buttons,
// a live/history badge, and an OHLC legend that follows the crosshair. Used by the paper and backtest labs.
// search, legendText and liveLabel are pure and tested in node; mount builds the DOM in the browser.
(function (root) {
  const esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  const fmtPrice = p => !Number.isFinite(p) ? '—' : p >= 1000 ? p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : p >= 1 ? p.toFixed(2) : String(+p.toPrecision(4));

  // Rank symbols for a query: starts-with beats name match beats contains. An empty query lists the first few.
  function search(query, list, labelOf = () => '', limit = 12) {
    const q = String(query || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!q) return list.slice(0, limit);
    const scored = [];
    for (const s of list) {
      const base = s.replace(/-USD$/, ''), name = String(labelOf(s) || '').toUpperCase();
      const score = base === q ? 0 : base.startsWith(q) ? 1 : name.startsWith(q) ? 2 : name.includes(q) ? 3 : s.includes(q) ? 4 : -1;
      if (score >= 0) scored.push([score, s]);
    }
    return scored.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1])).slice(0, limit).map(x => x[1]);
  }

  // "O 100.00  H 110.00  L 95.00  C 105.00  +5.00%". The change is against the previous close, or the open when there is none.
  function legendText(bar, prevClose) {
    if (!bar) return '';
    const base = prevClose > 0 ? prevClose : bar.o, ch = base > 0 ? (bar.c / base - 1) * 100 : 0;
    return { parts: [['O', fmtPrice(bar.o)], ['H', fmtPrice(bar.h)], ['L', fmtPrice(bar.l)], ['C', fmtPrice(bar.c)]], text: `O ${fmtPrice(bar.o)}  H ${fmtPrice(bar.h)}  L ${fmtPrice(bar.l)}  C ${fmtPrice(bar.c)}`, change: `${ch >= 0 ? '+' : '−'}${Math.abs(ch).toFixed(2)}%`, up: ch >= 0 };
  }

  const LIVE = { live: ['live', 'Live'], connecting: ['wait', 'Connecting…'], reconnecting: ['wait', 'Reconnecting…'], stale: ['stale', 'No update for a while. The price may be old.'], closed: ['stale', 'Market closed or quote delayed'], failed: ['off', 'Live feed unavailable. Showing the last loaded candles.'], history: ['off', 'Historical data'] };
  const liveLabel = state => LIVE[state] || LIVE.history;

  let uid = 0;
  function mount(host, { symbol = '', intervals = [], interval = '', live = false, onSelect, onInterval } = {}) {
    const id = 'cb' + ++uid, S = () => root.MarketSymbols;
    host.innerHTML = `<div class="chartbar"><div class="sym-wrap"><button type="button" class="sym-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list"><b class="sym-code"></b><span class="sym-name"></span><span class="sym-caret" aria-hidden="true">▾</span></button>
      <div class="sym-pop" hidden><input class="sym-input" type="search" role="combobox" aria-expanded="true" aria-controls="${id}-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Search a symbol, e.g. ETH or AAPL" aria-label="Search symbols"><ul id="${id}-list" role="listbox" class="sym-list"></ul><p class="sym-hint"></p></div></div>
      <div class="iv-group" role="group" aria-label="Interval">${intervals.map(v => `<button type="button" class="iv-btn" data-iv="${esc(v)}" aria-pressed="${v === interval}">${esc(v)}</button>`).join('')}</div>
      <span class="live-badge" data-state="${live ? 'connecting' : 'history'}" role="status" aria-live="polite"></span></div>
      <div class="chart-legend fig" aria-live="off"></div>`;
    const q = sel => host.querySelector(sel), btn = q('.sym-btn'), pop = q('.sym-pop'), input = q('.sym-input'), list = q('.sym-list'), hint = q('.sym-hint'), badge = q('.live-badge'), legend = q('.chart-legend');
    let active = -1, options = [];

    function setSymbol(sym) {
      symbol = sym; q('.sym-code').textContent = sym || 'Choose a symbol';
      q('.sym-name').textContent = (S() && S().label(sym)) || '';
    }
    function render() {
      const m = S(), typed = input.value, found = search(typed, m ? m.all() : [], m ? m.label : undefined);
      const resolved = m && typed.trim() ? m.resolve(typed) : null;
      if (resolved && !found.includes(resolved)) found.unshift(resolved); // a ticker we do not list can still be tried
      options = found;
      list.innerHTML = found.map((s, i) => `<li role="option" id="${id}-o${i}" data-sym="${esc(s)}" aria-selected="${i === active}"><b>${esc(s)}</b><span>${esc((m && m.label(s)) || '')}</span><em>${esc(m ? m.category(s) : '')}</em></li>`).join('') || '<li class="sym-none" aria-disabled="true">No match. Try a ticker like AAPL or a coin like ETH.</li>';
      hint.textContent = 'Crypto: any USD pair on Kraken, live and with history. Stocks: signed-in owner only.';
      input.setAttribute('aria-activedescendant', active >= 0 ? `${id}-o${active}` : '');
    }
    function open() {
      pop.hidden = false; btn.setAttribute('aria-expanded', 'true'); input.value = ''; active = 0; render(); input.focus();
      S()?.loadPairs?.().then(n => { if (n && !pop.hidden) render(); }); // fills in the full Kraken list the first time
    }
    function close(refocus) { pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (refocus) btn.focus(); }
    function choose(sym) { if (!sym) return; close(true); setSymbol(sym); onSelect?.(sym); }

    btn.addEventListener('click', () => pop.hidden ? open() : close(true));
    input.addEventListener('input', () => { active = 0; render(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); active = options.length ? (active + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length : -1; render(); list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(options[Math.max(active, 0)]); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); }
    });
    list.addEventListener('mousedown', e => e.preventDefault()); // keep focus in the input until the click lands
    list.addEventListener('click', e => choose(e.target.closest('[data-sym]')?.dataset.sym));
    const away = e => { if (!pop.hidden && !host.contains(e.target)) close(false); };
    document.addEventListener('mousedown', away);
    host.querySelectorAll('.iv-btn').forEach(b => b.addEventListener('click', () => { setIv(b.dataset.iv); onInterval?.(b.dataset.iv); }));

    function setIv(iv) { interval = iv; host.querySelectorAll('.iv-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.iv === iv))); }
    function setLive(state, extra = '') { const [cls, text] = liveLabel(state); badge.dataset.state = cls; badge.textContent = (state === 'live' ? '● ' : '') + text + (extra ? ' ' + extra : ''); }
    function setLegend(bar, prevClose) { const l = legendText(bar, prevClose); legend.innerHTML = l ? l.parts.map(([k, v]) => `<span class="lg"><i>${k}</i> ${esc(v)}</span>`).join('') + `<span class="lg ${l.up ? 'up' : 'down'}">${esc(l.change)}</span>` : ''; }
    setSymbol(symbol); setLive(live ? 'connecting' : 'history');
    return { setSymbol, setInterval: setIv, setLive, setLegend, destroy() { document.removeEventListener('mousedown', away); host.innerHTML = ''; } };
  }

  const api = { search, legendText, liveLabel, fmtPrice, mount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ChartBar = api;
})(typeof window !== 'undefined' ? window : globalThis);
