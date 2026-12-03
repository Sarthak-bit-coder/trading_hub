// Shared helpers for the paper and backtest labs: plain-English text, price source and time, stale warnings, tabs.
// The pure functions are tested in node; the browser wiring at the bottom hooks the backtest lab.
(function (root) {
  const esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  const sign = n => (n > 0 ? '+' : n < 0 ? '−' : '');
  const usd = n => '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = n => sign(n) + usd(n);
  const pct = n => sign(n) + Math.abs(n * 100).toFixed(2) + '%';
  const utc = t => new Date(t).toISOString().slice(11, 16) + ' UTC';
  const ago = ms => ms < 90e3 ? 'just now' : ms < 5.4e6 ? Math.round(ms / 6e4) + ' minutes ago' : ms < 1.296e8 ? Math.round(ms / 36e5) + ' hours ago' : Math.round(ms / 864e5) + ' days ago';
  const QUOTE_STALE_MS = 20 * 60 * 1000;

  // Where a price came from and how old it is. A quote older than 20 minutes is flagged.
  function priceSource(q, now = Date.now()) {
    const t = q.time ? (typeof q.time === 'number' && q.time < 1e12 ? q.time * 1000 : +new Date(q.time)) : NaN;
    const age = Number.isFinite(t) ? now - t : null;
    return { text: age === null ? q.provider : `${q.provider}, ${utc(t)}, ${ago(age)}`, stale: age !== null && age > QUOTE_STALE_MS, age };
  }
  const quoteNote = (q, now) => { const s = priceSource(q, now); return esc(s.text) + (s.stale ? ' <span class="stale">This price is old. The market may be closed or the data delayed.</span>' : ''); };

  function backtestSummary(x) {
    const hold = x.lastClose / x.firstClose - 1, t = x.trades;
    return `On ${x.symbol} data (${x.source}), the rule closed ${t} trade${t === 1 ? '' : 's'} and ended ${x.netPnl >= 0 ? 'up' : 'down'} ${usd(x.netPnl)} after costs. Buying once and holding over the same bars would have changed the price by ${pct(hold)}. The worst fall from a peak was ${(Math.abs(x.maxDrawdown) * 100).toFixed(1)}%.`;
  }

  function orderPreview(o) {
    let s = `You would ${o.side === 'buy' ? 'buy' : 'sell'} ${o.qty} ${o.symbol} at about ${usd(o.price)}. That is about ${usd(o.qty * o.price)} plus ${usd(o.fee)} in fees.`;
    if (o.side === 'buy' && o.sl > 0 && o.sl < o.price) s += ` If the price falls to your stop at ${usd(o.sl)}, you would lose about ${usd((o.price - o.sl) * o.qty)}.`;
    if (o.side === 'buy' && o.tp > 0 && o.tp > o.price) s += ` If it rises to your target at ${usd(o.tp)}, you would gain about ${usd((o.tp - o.price) * o.qty)}.`;
    if (o.cashAfter !== undefined) s += ` Cash left after this order: ${usd(o.cashAfter)}.`;
    return s + ' This is a simulated fill.';
  }

  const NOT_PROVEN = {
    backtest: ['That the rule will work on future prices. It shows what it did on this data only.', 'That the result is not luck. One run on one data set cannot tell luck from skill.', 'That you could have traded this way. Real orders can fill at other prices, in other sizes, or not at all.', 'That the data is complete and correct for every date. Check the source and time shown above the chart.'],
    paper: ['The price you would really have got. Fills here are simulated at the price you entered or loaded.', 'That your real trading would go the same way. Real orders have delays, partial fills and different costs.', 'That a few good trades show skill. Keep a journal of your reasons, not only the results.'],
  };
  const notProven = kind => `<div class="card not-proven"><h2>What this does not prove</h2><ul>${NOT_PROVEN[kind].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;

  if (typeof module !== 'undefined') module.exports = { priceSource, quoteNote, backtestSummary, orderPreview, notProven, QUOTE_STALE_MS };
  if (typeof document === 'undefined') return;

  root.labMoney = n => `<span class="fig ${n > 0 ? 'gain' : n < 0 ? 'loss' : ''}">${money(n)}</span>`;
  root.labQuoteNote = quoteNote;
  root.labOrderPreview = o => esc(orderPreview(o));
  root.labNotProven = notProven;
  root.labBarsNote = (provider, fetchedAt, lastBar) => {
    const stale = root.Explorer?.isStale(lastBar, Date.now());
    return `Source: ${esc(provider)}, fetched ${utc(+new Date(fetchedAt))}. Last bar: ${new Date(lastBar).toISOString().slice(0, 10)}.` + (stale ? ` <span class="stale">This data is more than ${root.Explorer.STALE_DAYS} days old.</span>` : '');
  };

  // Tabs: root.labTabs builds the markup, root.labTab switches. The chosen tab survives a re-render.
  root.labTabSel = {};
  root.labTabs = (group, tabs) => {
    const sel = root.labTabSel[group] || tabs[0].id;
    return `<div class="lab-tabs" data-group="${group}"><div role="tablist" class="tablist">${tabs.map(t => `<button type="button" role="tab" data-tab="${t.id}" aria-selected="${t.id === sel}" onclick="labTab(this)">${t.label}</button>`).join('')}</div>${tabs.map(t => `<div role="tabpanel" data-tab="${t.id}" ${t.id === sel ? '' : 'hidden'}>${t.html}</div>`).join('')}</div>`;
  };
  root.labTab = btn => {
    const box = btn.closest('.lab-tabs');
    root.labTabSel[box.dataset.group] = btn.dataset.tab;
    box.querySelectorAll('[role=tab]').forEach(t => t.setAttribute('aria-selected', String(t === btn)));
    box.querySelectorAll('[role=tabpanel]').forEach(p => { p.hidden = p.dataset.tab !== btn.dataset.tab; });
  };

  // Backtest lab hooks. ui.js keeps its state in top-level lets, which are visible here by name at call time.
  root.btRangeDays = 0;
  root.btRange = days => {
    root.btRangeDays = days;
    document.querySelectorAll('.range-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.days === String(days))));
    root.renderBtChart?.();
  };

  // "How much do costs matter?": the same run with costs at 0x, 1x, 2x and 4x, in a small table with a plain sentence.
  const sweepCard = r => {
    if (!root.ValidationTools || !r.spec) return '';
    const rows = root.ValidationTools.costSweep(root.BacktestEngine.run, btBars, r.spec);
    return `<div class="card"><h2>How much do costs matter?</h2><p>${esc(root.ValidationTools.costSummary(rows))}</p><div class="table-wrap"><table><thead><tr><th>Costs</th><th>Fee and slippage (bps each)</th><th>Closed trades</th><th>Net result</th></tr></thead><tbody>${rows.map(x => `<tr><td>${x.multiplier}×${x.multiplier === 1 ? ' (yours)' : ''}</td><td class="fig">${x.feeBps}, ${x.slippageBps}</td><td class="fig">${x.trades}</td><td>${root.labMoney(x.netPnl)}</td></tr>`).join('')}</tbody></table></div></div>`;
  };
  const baseResults = root.btResultsPanel;
  if (baseResults) root.btResultsPanel = () => {
    const html = baseResults();
    if (!btResult || btMode === 'replay') return html;
    const r = btResult, summary = backtestSummary({ symbol: btMeta?.symbol || '', source: btSynthetic ? 'SYNTHETIC' : btLive?.provider || 'your file', trades: r.trades.length, netPnl: r.netPnl, maxDrawdown: r.metrics.maxDrawdown, firstClose: btBars[0].c, lastClose: btBars.at(-1).c });
    return `<div class="card plain-result"><h2>In plain English</h2><p>${esc(summary)}</p></div>` + sweepCard(r) + html + notProven('backtest');
  };

  const baseChart = root.renderBtChart;
  if (baseChart) root.renderBtChart = (...a) => {
    baseChart(...a);
    const card = document.querySelector('.lab-center .chart-card');
    if (!card) return;
    let el = card.querySelector('.price-source');
    if (!btBars.length) { el?.remove(); return; }
    if (!el) { el = document.createElement('div'); el.className = 'price-source'; (card.querySelector('.replay-controls') || card.lastElementChild).before(el); }
    const last = btBars.at(-1).time;
    el.innerHTML = btSynthetic ? `Source: SYNTHETIC sample data, not a real market. Last bar: ${new Date(last).toISOString().slice(0, 10)}.`
      : btLive ? root.labBarsNote(btLive.provider, btLive.fetchedAt, last) : `Source: your file${btFileLabel ? ' (' + esc(btFileLabel) + ')' : ''}. Last bar: ${new Date(last).toISOString().slice(0, 10)}.`;
  };

  root.btWatchQuotes = async () => {
    let oldest = null;
    for (const el of document.querySelectorAll('[data-quote]')) {
      try {
        const q = await root.MarketSymbols.quote(el.dataset.quote), s = priceSource(q);
        el.textContent = q.price >= 1000 ? q.price.toLocaleString(undefined, { maximumFractionDigits: 0 }) : q.price.toFixed(2);
        el.title = s.text;
        if (s.age !== null && (!oldest || s.age > oldest.age)) oldest = s;
      } catch { el.textContent = '—'; }
    }
    const note = document.getElementById('labQuoteNote');
    if (note) note.innerHTML = oldest ? 'Oldest price: ' + esc(oldest.text) + (oldest.stale ? ' <span class="stale">Some prices are old. The market may be closed.</span>' : '') : '';
  };
})(typeof window !== 'undefined' ? window : globalThis);
