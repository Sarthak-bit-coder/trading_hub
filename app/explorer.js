// Historical data explorer: daily bars, returns and drawdown. No signals, no forecasts.
(function (root) {
  const DAY = 86400000;
  const STALE_DAYS = 4; // a weekend plus one holiday; older daily data gets a warning

  function closes(bars) {
    if (!Array.isArray(bars) || bars.length < 2) throw new Error('Need at least two bars');
    return bars.map(b => {
      if (!Number.isFinite(b.c) || b.c <= 0) throw new Error(`Unusable close on ${new Date(b.time).toISOString().slice(0, 10)}`);
      return b.c;
    });
  }

  // Growth of 1 unit and drawdown from the running peak, both as {time, value}.
  function analyze(bars) {
    const c = closes(bars);
    let peak = c[0], maxDrawdown = 0;
    const growth = [], drawdown = [], returns = [];
    c.forEach((x, i) => {
      peak = Math.max(peak, x);
      const dd = x / peak - 1;
      maxDrawdown = Math.min(maxDrawdown, dd);
      growth.push({ time: bars[i].time, value: x / c[0] });
      drawdown.push({ time: bars[i].time, value: dd });
      if (i) returns.push({ time: bars[i].time, value: x / c[i - 1] - 1 });
    });
    return { totalReturn: c.at(-1) / c[0] - 1, maxDrawdown, growth, drawdown, returns, missing: missingWeekdays(bars) };
  }

  // shortcut: no exchange calendar, so weekday gaps include holidays; add a calendar when Stage 4 lands.
  function missingWeekdays(bars) {
    const have = new Set(bars.map(b => new Date(b.time).toISOString().slice(0, 10)));
    const out = [];
    for (let t = Date.parse(new Date(bars[0].time).toISOString().slice(0, 10)); t <= bars.at(-1).time; t += DAY) {
      const d = new Date(t), day = d.toISOString().slice(0, 10);
      if (d.getUTCDay() % 6 && !have.has(day)) out.push(day);
    }
    return out;
  }

  const isStale = (lastBarTime, now) => now - lastBarTime > STALE_DAYS * DAY;

  const api = { analyze, missingWeekdays, isStale, STALE_DAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Explorer = api;
})(typeof window !== 'undefined' ? window : globalThis);

if (typeof window !== 'undefined') {
  const EX_SYMBOLS = ['SPY', 'QQQ', 'IWM', 'TLT', 'AAPL', 'MSFT'];
  let exData = null, exError = '', exCharts = [], exForm = null;

  function explorer() {
    const d = exData, a = d && Explorer.analyze(d.bars), pct = x => `${(x * 100).toFixed(2)}%`;
    const day = t => new Date(t).toISOString().slice(0, 10);
    // Stale means old relative to what was asked for (end date or fetch time), not old relative to today.
    const stale = d && (d.stale || (d.staleRef != null && Explorer.isStale(d.bars.at(-1).time, d.staleRef)));
    const f = exForm || { source: 'adj', symbol: 'SPY', start: day(Date.now() - 365 * 864e5), end: day(Date.now()) };
    const opt = (v, label, cur) => `<option value="${v}"${v === cur ? ' selected' : ''}>${label}</option>`;
    app.innerHTML = `<div class="page-head"><div class="eyebrow">Research · data</div><h1>Historical data explorer</h1><p>Daily prices, returns and drawdowns for learning. No signals, no forecasts, no advice.</p></div>
    <div class="card"><div class="form-grid">
      <label>Source<select id="exSource">${opt('adj', 'Tiingo · adjusted for splits and dividends', f.source)}${opt('raw', 'Tiingo · raw prices', f.source)}${opt('lab', 'Dataset loaded in the backtesting lab (CSV or SYNTHETIC)', f.source)}</select></label>
      <label>Symbol<select id="exSymbol">${EX_SYMBOLS.map(s => opt(s, s, f.symbol)).join('')}</select></label>
      <label>Start<input id="exStart" type="date" value="${f.start}"></label>
      <label>End<input id="exEnd" type="date" value="${f.end}"></label>
    </div><div class="actions"><button class="button" onclick="exLoad()">Load</button></div>
    <p class="muted small">Tiingo is limited to the site owner (its free plan is personal use). Anyone can import a CSV or load SYNTHETIC data in the <a href="#backtest">backtesting lab</a> and view it here. Start and End apply to Tiingo; a lab dataset is shown in full.</p>
    <p id="exStatus" class="muted" aria-live="polite"></p></div>
    ${exError ? `<div class="notice warning" role="alert">${esc(exError)} No prices are shown.</div>` : ''}
    ${d ? `<div class="assumptions"><span><b>Source:</b> ${esc(d.provider)}</span><span><b>Symbol:</b> ${esc(d.symbol)}</span><span><b>Retrieved:</b> ${esc(d.fetchedAt || 'unknown')}${d.cached ? ' (cached copy)' : ''}</span><span><b>Prices:</b> ${esc(d.adjustedLabel)}</span><span><b>Bars:</b> ${d.bars.length}, ${day(d.bars[0].time)} to ${day(d.bars.at(-1).time)}</span></div>
    ${stale ? `<div class="notice warning" role="alert">Stale data: the last bar is ${day(d.bars.at(-1).time)}${d.stale ? ' and the provider could not be reached, so this is an older saved copy' : ''}.</div>` : ''}
    <div class="result-grid"><div class="card"><div class="metric">${pct(a.totalReturn)}</div><div class="metric-label">Total return, first to last close</div></div><div class="card"><div class="metric">${pct(a.maxDrawdown)}</div><div class="metric-label">Largest drop from a previous high</div></div><div class="card"><div class="metric">${a.missing.length}</div><div class="metric-label">Missing weekdays</div></div></div>
    <div class="grid grid-2"><div class="card"><h3>Growth of $1</h3><canvas id="exGrowth" class="academy-chart" aria-label="Growth of one dollar chart"></canvas></div><div class="card"><h3>Drawdown</h3><canvas id="exDrawdown" class="academy-chart" aria-label="Drawdown chart"></canvas></div></div>
    <div class="card"><h3>Missing weekdays</h3><p class="muted small">Weekdays with no bar. Missing bars are not filled in. Some are exchange holidays: this check does not use an exchange calendar.</p><p>${a.missing.length ? esc(a.missing.slice(0, 40).join(', ')) + (a.missing.length > 40 ? ` and ${a.missing.length - 40} more` : '') : 'None'}</p></div>
    <p class="muted small">Past prices say nothing certain about future prices. Total return uses closes only${d.adjustedLabel.startsWith('Adjusted') ? ', adjusted for splits and dividends' : '; raw closes ignore dividends and show splits as drops'}.</p>` : ''}`;
    exCharts.forEach(c => c.destroy()); exCharts = [];
    if (a) for (const [id, pts] of [['exGrowth', a.growth], ['exDrawdown', a.drawdown]]) {
      const el = document.getElementById(id);
      if (el) exCharts.push(AcademyChart.create(el, { bars: pts.map(p => ({ time: p.time, o: p.value, h: p.value, l: p.value, c: p.value, v: null })) }));
    }
  }

  async function exLoad() {
    const source = $('#exSource').value, symbol = $('#exSymbol').value, start = $('#exStart').value, end = $('#exEnd').value;
    exError = ''; exForm = { source, symbol, start, end };
    try {
      if (source === 'lab') {
        if (!btBars.length) throw new Error('No dataset is loaded in the backtesting lab.');
        exData = { staleRef: btLive?.fetchedAt ? Date.parse(btLive.fetchedAt) : null, provider: btSynthetic ? 'SYNTHETIC generated bars' : btLive ? btLive.provider : (btMeta?.provider || 'User CSV'), symbol: btMeta?.symbol || 'unknown', fetchedAt: btSynthetic ? 'generated in this browser' : btLive?.fetchedAt || btMeta?.retrievedAt, cached: !!btLive?.cached, stale: !!btLive?.stale, adjustedLabel: btSynthetic ? 'Synthetic (no corporate actions)' : `User-stated: ${btMeta?.adjustment || 'unknown'}`, bars: btBars };
      } else {
        $('#exStatus').textContent = 'Loading…';
        const r = await fetch(`/api/market/tiingo?symbol=${encodeURIComponent(symbol)}&start=${start}&end=${end}${source === 'adj' ? '&adjusted=1' : ''}`);
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !Array.isArray(j.bars)) throw new Error(j.error || `Request failed (${r.status}).`);
        exData = { ...j, staleRef: Math.min(Date.parse(end) || Infinity, Date.parse(j.fetchedAt) || Infinity), adjustedLabel: j.adjusted ? 'Adjusted for splits and dividends' : 'Raw (not adjusted)' };
      }
      Explorer.analyze(exData.bars); // throws on any unusable close before anything is drawn
    } catch (e) { exData = null; exError = e.message; }
    explorer();
  }

  Object.assign(window, { explorer, exLoad });
}
