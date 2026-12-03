(function(root){
  function create({getState,save,toast,esc,cash,fmt,fmtPrice}){
    const state=getState();
    function render(){
      const starting=state.equityCents??AcademyMath.cents(state.equity),ledger=AcademyMath.paperLedger(state.paperTrades,state.watchlist,starting),positions=ledger.positions,draft=state.ticketDraft||{};
      const symbols=state.watchlist.map(x=>x.symbol),allSymbols=[...new Set([...symbols,...(root.MarketSymbols?.all()||[])])],cur=draft.symbol||(symbols.includes('BTC-USD')?'BTC-USD':symbols[0]); // crypto first: it is live and free for everyone;
      return `<div class="page-head"><h1>Paper trading</h1><p>Practise with simulated money. Nothing here places a real order.</p></div>
      <div class="lab"><aside class="lab-left"><div class="card"><h2>Watchlist</h2>${state.watchlist.map(x=>`<button type="button" class="watch-row${x.symbol===cur?' is-selected':''}" data-sym="${esc(x.symbol)}" onclick="paperPick('${esc(x.symbol)}')"><b>${esc(x.symbol)}</b><span class="fig">${fmtPrice(x.price)}</span></button>`).join('')}<small class="muted">Prices in this list are examples until you pick a symbol. Pick one to chart it. Crypto is live from Kraken for everyone; stock prices need the site owner's data key.</small></div></aside>
      <div class="lab-center"><div class="card chart-card"><div id="paperBar"></div><div id="paperChart" class="chart-empty">Loading ${esc(cur)}…</div><p id="paperChartNote" class="chart-note" aria-live="polite"></p></div>
      ${labTabs('paper',[{id:'positions',label:'Positions',html:`<div class="card">${positions.length?positions.map(p=>`<p>${esc(p.symbol)}: <span class="fig">${fmt(p.qty,4)}</span> units, average cost <span class="fig">${cash(p.avg)}</span>, now <span class="fig">${cash(p.price)}</span>, open result ${labMoney(p.unrealized)}</p>`).join(''):'<p>No open positions.</p>'}</div>`},{id:'fills',label:'Fills',html:`<div class="card">${ledger.orders.slice().reverse().map(t=>`<p>${t.side==='sell'?'Sold':'Bought'} ${esc(t.symbol)}: <span class="fig">${fmt(t.qty,4)}</span> at <span class="fig">${fmtPrice(t.price)}</span>, fee <span class="fig">${cash(t.fee)}</span> <span class="muted">(simulated)</span></p>`).join('')||'<p>No fills yet.</p>'}</div>`},{id:'account',label:'Account',html:`<div class="card"><p>Paper account value: <span class="fig">${cash(ledger.equityCents/100)}</span></p><p>Open result: ${labMoney(positions.totalUnrealized||0)}</p><div class="field"><label for="paperEquity">Starting equity (USD)</label><input id="paperEquity" type="number" min="0.01" step="0.01" value="${starting/100}"></div><div class="actions"><button class="button small" onclick="paperSetEquity()">Set starting equity</button></div></div>`}])}
      ${labNotProven('paper')}</div>
      <aside class="lab-right"><div class="card"><h2>Order ticket</h2><form onsubmit="paperSubmit(event)"><div class="form-grid"><label>Symbol<input id="paperSymbol" list="paperSymbolList" value="${esc(cur)}" maxlength="15" autocomplete="off" spellcheck="false" onchange="paperSymbolChange()" placeholder="e.g. ETH-USD or AAPL"><datalist id="paperSymbolList">${allSymbols.map(s=>`<option value="${esc(s)}">${esc(root.MarketSymbols?.label(s)||'')}</option>`).join('')}</datalist></label><label>Price<span class="input-with-button"><input id="paperPrice" type="number" min="0.00000001" step="any" value="${state.watchlist.find(x=>x.symbol===cur)?.price||1}" oninput="paperPreview()"><button type="button" class="button secondary small" onclick="paperLoadQuote()">Use live price</button></span><small id="paperQuoteStatus" class="muted" aria-live="polite"></small></label><label>Side<select id="paperSide" onchange="paperPreview()"><option value="buy" ${draft.side==='buy'?'selected':''}>Buy</option><option value="sell" ${draft.side==='sell'?'selected':''}>Sell</option></select></label><label>Quantity<input id="paperQty" type="number" min="0.000001" step="any" value="${draft.qty||1}" oninput="paperPreview()"></label><label>Stop loss (optional)<input id="paperSl" type="number" min="0.00000001" step="any" value="${esc(draft.sl||'')}" oninput="paperPreview()"></label><label>Take profit (optional)<input id="paperTp" type="number" min="0.00000001" step="any" value="${esc(draft.tp||'')}" oninput="paperPreview()"></label></div><div id="paperPreview" class="notice" aria-live="polite">Enter a price and quantity to see what this order would do.</div><div class="actions"><button class="button">Record simulated order</button><button type="button" class="button secondary" onclick="paperReset()">Reset paper ledger</button></div></form></div></aside></div>`;
    }
    function preview(){const price=+document.querySelector('#paperPrice')?.value,qty=+document.querySelector('#paperQty')?.value,side=document.querySelector('#paperSide')?.value,out=document.querySelector('#paperPreview');if(!out)return;if(!(price>0&&qty>0)){out.textContent='Enter a price and quantity to see what this order would do.';return}const f=AcademyMath.calcTradeFriction({price,qty,side}),ledger=AcademyMath.paperLedger(state.paperTrades,state.watchlist,state.equityCents??AcademyMath.cents(state.equity));out.innerHTML=root.labOrderPreview({symbol:document.querySelector('#paperSymbol').value.trim().toUpperCase(),side,qty,price,fee:f.fee,sl:+document.querySelector('#paperSl').value||0,tp:+document.querySelector('#paperTp').value||0,cashAfter:(ledger.cashCents+(side==='buy'?-1:1)*(AcademyMath.cents(f.executedPrice*qty)+AcademyMath.cents(f.fee)))/100})}
    // ---- Chart bar, candles and live price. Crypto: Kraken history over our server, then Kraken's websocket for live candles and ticks.
    // Stocks: daily bars and a quote every 15 seconds, both only for the signed-in owner (their data keys are personal-use).
    let paperChart=null,ctl=null,feed=null,poll=null,bars=[],follow=true,lastSave=0,curIv='5m';
    const $=q=>document.querySelector(q),enc=encodeURIComponent,IV={'1m':1,'5m':5,'15m':15,'1h':60,'1d':1440},sym=()=>($('#paperSymbol')?.value||'').trim().toUpperCase();
    const stopFeed=()=>{feed?.close();feed=null;clearInterval(poll);poll=null};
    root.addEventListener('hashchange',()=>{if(!/^#paper/.test(root.location.hash)){stopFeed();paperChart?.destroy();paperChart=null;ctl?.destroy();ctl=null}});
    const legendFor=b=>{const i=bars.findIndex(x=>x.time===b.time);ctl?.setLegend(b,i>0?bars[i-1].c:null)};
    function onTick(t,source){
      const w=state.watchlist.find(x=>x.symbol===sym());if(w)w.price=t.last;
      const row=document.querySelector(`.watch-row[data-sym="${CSS.escape(sym())}"] .fig`);if(row)row.textContent=fmtPrice(t.last);
      if(follow&&$('#paperPrice')){$('#paperPrice').value=t.last;preview()}
      const st=$('#paperQuoteStatus'),stock=source!=='Kraken live';if(st&&stock)st.innerHTML=(follow?'Following the last price: ':'Latest price (not used, you typed your own): ')+fmtPrice(t.last)+' · '+root.labQuoteNote({provider:source,time:t.time}); // names the source, the time, and warns when the quote is old
      else if(st)st.textContent=(follow?'Following the live price: ':'Latest price (not used, you typed your own): ')+fmtPrice(t.last)+' · '+source+' · '+new Date(t.time||Date.now()).toISOString().slice(11,19)+' UTC';
      if(Date.now()-lastSave>10000){lastSave=Date.now();save()}
    }
    function start(){
      stopFeed();const S=root.MarketSymbols;if(!$('#paperBar')||!S||!root.ChartBar)return;
      const cur=sym(),crypto=S.isCrypto(cur),ivs=crypto||/-USD$/.test(cur)?['1m','5m','15m','1h','1d']:['1d'];
      if(!ivs.includes(curIv))curIv=ivs.includes('5m')?'5m':'1d';
      ctl?.destroy();ctl=root.ChartBar.mount($('#paperBar'),{symbol:cur,intervals:ivs,interval:curIv,live:true,onSelect:pick,onInterval:iv=>{curIv=iv;loadChart()}});
      $('#paperPrice')?.addEventListener('input',e=>{if(e.isTrusted){follow=false;const st=$('#paperQuoteStatus');if(st)st.textContent='You typed a price. Use live price to follow the market again.'}});
      loadChart();
    }
    function pick(raw){
      const S=root.MarketSymbols,r=S?.resolve(raw);if(!r){toast('Enter a symbol like AAPL or BTC-USD');return}
      const el=$('#paperSymbol');el.value=r;const w=state.watchlist.find(x=>x.symbol===r);if(w)$('#paperPrice').value=w.price;
      document.querySelectorAll('.watch-row').forEach(b=>b.classList.toggle('is-selected',b.dataset.sym===r));
      follow=true;preview();start();
    }
    async function loadChart(){
      stopFeed();const S=root.MarketSymbols,s=sym(),box=$('#paperChart'),note=$('#paperChartNote');if(!box)return;
      box.className='chart-empty';box.textContent='Loading '+s+'…';note.textContent='';note.className='chart-note';ctl?.setLive('connecting');
      if(/-USD$/.test(s))await S.loadPairs();
      const crypto=S.isCrypto(s);
      try{
        const url=crypto?`/api/market/crypto/kraken?pair=${enc(S.krakenPair(s))}&interval=${IV[curIv]}`:`/api/market/tiingo?symbol=${enc(s)}&adjusted=1&start=${new Date(Date.now()-400*864e5).toISOString().slice(0,10)}`;
        const r=await fetch(url),j=await r.json().catch(()=>({}));if(!r.ok||j.error)throw new Error(j.error||'HTTP '+r.status);
        if(s!==sym())return; // the person picked another symbol while this loaded
        bars=(j.bars||[]).filter(b=>[b.time,b.o,b.h,b.l,b.c].every(Number.isFinite)&&b.c>0);if(!bars.length)throw new Error('No candles came back');
        paperChart?.destroy();box.className='lwc-chart';box.textContent='';
        paperChart=root.PriceChart.create(box,{bars,onHover:b=>legendFor(b||bars.at(-1))});legendFor(bars.at(-1));
        note.innerHTML=root.labBarsNote(j.provider||'Market data',j.fetchedAt,bars.at(-1).time);
        if(crypto){
          feed=root.LiveFeed.subscribe({ws:S.wsSymbol(s),interval:curIv},{
            onTick:t=>onTick(t,'Kraken live'),
            onBar:b=>{bars=root.LiveFeed.mergeBar(bars,b);paperChart.update?.(b);legendFor(bars.at(-1))},
            onStatus:st=>{ctl?.setLive(st);if(st==='stale'||st==='failed'){note.className='chart-note warn';note.textContent=root.LiveFeed.isStale(feed?.lastAt?.())&&st==='stale'?'No live update for over 45 seconds. The price in the ticket may be old.':'The live feed is not connected, so the price below is not updating.'}else{note.className='chart-note';note.innerHTML=root.labBarsNote(j.provider||'Market data',j.fetchedAt,bars.at(-1).time)}}});
        }else{
          ctl?.setLive('history');
          // The server caches a stock quote for 5 minutes and allows 60 keyed requests an hour, so polling faster would only lock the owner out.
          const tick=async()=>{try{const q=await S.quote(s);onTick({last:q.price,time:q.time},q.provider);const age=Date.now()-q.time,old=!(age<20*60000);ctl?.setLive(old?'closed':'live',old?'':'· refreshed about every 5 minutes');note.className=old?'chart-note warn':'chart-note';if(old)note.textContent='The market looks closed or the quote is delayed. The price below is the last trade, about '+(age>=36e5*2?Math.round(age/36e5)+' hours':Math.max(1,Math.round(age/6e4))+' minutes')+' ago.'}catch(e){ctl?.setLive('failed');note.className='chart-note warn';note.textContent='No live quote: '+e.message;if(/too many/i.test(e.message)){clearInterval(poll);poll=null}}};
          tick();poll=setInterval(tick,300000);
        }
      }catch(e){box.className='chart-empty';box.textContent='Could not load '+s+': '+e.message+(crypto?'':'. Stock data is limited to the site owner; crypto works for everyone.');ctl?.setLive('history')}
    }
    function submit(e){e.preventDefault();const sym=document.querySelector('#paperSymbol').value,side=document.querySelector('#paperSide').value,qty=+document.querySelector('#paperQty').value,price=+document.querySelector('#paperPrice').value,sl=document.querySelector('#paperSl').value,tp=document.querySelector('#paperTp').value,fr=AcademyMath.calcTradeFriction({price,qty,side}),feeCents=AcademyMath.cents(fr.fee),priceCents=AcademyMath.cents(fr.executedPrice),notionalCents=AcademyMath.cents(priceCents/100*qty),stateLedger=AcademyMath.paperLedger(state.paperTrades,state.watchlist,state.equityCents??AcademyMath.cents(state.equity));if(!Number.isFinite(qty)||qty<=0||!Number.isFinite(price)||price<=0){toast('Enter positive price and quantity');return}if(side==='buy'&&notionalCents+feeCents>stateLedger.cashCents){toast('Insufficient paper cash');return}const p=stateLedger.positions.find(x=>x.symbol===sym);if(side==='sell'&&(!p||qty>p.qty+1e-9)){toast('Sell quantity exceeds open position');return}state.paperTrades.push({side,symbol:sym,qty,priceCents,feeCents,notionalCents,price:priceCents/100,fee:feeCents/100,sl:sl||null,tp:tp||null,at:new Date().toISOString()});const ledger=AcademyMath.paperLedger(state.paperTrades,state.watchlist,state.equityCents??AcademyMath.cents(state.equity));state.paperEquityCurve=state.paperEquityCurve||[state.equity];state.paperEquityCurve.push(ledger.equityCents/100);state.ticketDraft={symbol:sym,side,qty,sl,tp};save();root.location.hash='#paper';if(root.location.hash==='#paper')root.dispatchEvent(new Event('hashchange'));root.setTimeout(()=>{if(confirm('Simulated fill recorded. Add a journal entry?'))root.location.hash='#journal'},0)}
    function setEquity(){const n=+document.querySelector('#paperEquity').value;if(!Number.isFinite(n)||n<=0){toast('Starting equity must be positive');return}state.equityCents=AcademyMath.cents(n);state.equity=state.equityCents/100;save();root.location.hash='#paper'}
    function reset(){if(!confirm('Reset synthetic paper trades and starting equity?'))return;state.paperTrades=[];state.equityCents=1000000;state.equity=10000;save();root.location.hash='#paper'}
    function symbolChange(){pick($('#paperSymbol').value)}
    async function loadQuote(){follow=true;const sym=document.querySelector('#paperSymbol').value.trim().toUpperCase(),out=document.querySelector('#paperQuoteStatus');if(!/^[A-Z0-9.\-]{1,15}$/.test(sym)){out.textContent='Enter a symbol first.';return}out.textContent='Loading…';
      try{const q=await root.MarketSymbols.quote(sym);document.querySelector('#paperPrice').value=q.price;const w=state.watchlist.find(x=>x.symbol===sym);if(w)w.price=q.price;else state.watchlist.push({symbol:sym,price:q.price,category:q.category,vol:0.3});save();out.innerHTML=root.labQuoteNote(q);preview()}
      catch(e){out.textContent='Could not load: '+e.message}}
    return {render,start,preview,submit,setEquity,reset,symbolChange,loadQuote,pick,loadChart};
  }
  root.PaperLab={create};
})(window);
