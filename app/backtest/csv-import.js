// CSV file import for the backtest lab: preview, delimiter note, and the Adj Close choice.
// Loaded after ui.js, which keeps btPendingBars and btFileLabel. Parsing itself lives in BacktestEngine.parseCSV.
let btCsvText = '', btUseAdj = false;
const BT_DELIMITERS = { ',': 'comma', ';': 'semicolon', '\t': 'tab' };

function btShowPreview() {
  try {
    btPendingBars = MarketDataProviders.load('user-csv', btCsvText, { useAdjClose: btUseAdj });
    const m = btPendingBars.meta || {};
    const adj = m.hasAdjClose ? `<div class="notice">This file has an Adj Close column. The lab is using <b>${btUseAdj ? 'Adj Close (adjusted for splits and dividends; Open, High and Low are scaled to match)' : 'Close (not adjusted for splits and dividends)'}</b>. <button type="button" class="button secondary small" onclick="btToggleAdj()">${btUseAdj ? 'Use Close instead' : 'Use Adj Close instead'}</button></div>` : '';
    $('#btPreview').innerHTML = `<div class="notice"><b>Preview ready:</b> ${btPendingBars.length} bars · ${new Date(btPendingBars[0].time).toISOString()} to ${new Date(btPendingBars.at(-1).time).toISOString()} · volume ${btPendingBars.every(b => b.v !== null) ? 'present' : 'missing'} · ${BT_DELIMITERS[m.delimiter] || 'comma'}-separated. Sorted chronologically; invalid OHLC and duplicates are rejected. <button class="button small" onclick="btAcceptDataset()">Use this dataset</button></div>${adj}<div class="table-wrap"><table><thead><tr><th>Timestamp</th><th>Open</th><th>High</th><th>Low</th><th>Close</th><th>Volume</th></tr></thead><tbody>${btPendingBars.slice(0, 5).map(b => `<tr><td>${new Date(b.time).toISOString()}</td><td>${b.o}</td><td>${b.h}</td><td>${b.l}</td><td>${b.c}</td><td>${b.v ?? '—'}</td></tr>`).join('')}</tbody></table></div>`;
  } catch (err) { btPendingBars = null; $('#btPreview').innerHTML = `<div class="notice warning">${esc(err.message)}</div>`; }
}

// Switching to Adj Close also sets the adjustment policy to total-return, because Adj Close includes dividends.
function btToggleAdj() {
  btUseAdj = !btUseAdj;
  const policy = $('#btAdjustment'); if (policy) policy.value = btUseAdj ? 'total-return' : 'unknown';
  btShowPreview();
}

function btLoadFile(e) {
  const f = e.target.files?.[0]; if (!f) return;
  if (f.size > 15 * 1024 * 1024) { $('#btPreview').innerHTML = '<div class="notice warning">File exceeds the 15 MB limit.</div>'; return; }
  const rd = new FileReader();
  rd.onload = () => { btCsvText = String(rd.result); btUseAdj = false; btFileLabel = f.name; btShowPreview(); };
  rd.readAsText(f);
}
