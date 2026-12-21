// Learning dashboard: resume point, course tracks, reviews due, last paper trade and last backtest.
// Reads saved state only. Every number shown comes from it; nothing is estimated or made up.
const signedCash = n => (n > 0 ? '+' : n < 0 ? '−' : '') + cash(Math.abs(n));
const gainLoss = n => (n > 0 ? 'gain' : n < 0 ? 'loss' : '');
const daysAgo = iso => { const d = Math.floor((Date.now() - new Date(iso)) / 864e5); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`; };
const stageOf = n => STAGES.find(s => s.lessons.includes(+n));

function home() {
  const read = state.read || [], mastered = state.mastered || [], started = read.length > 0;
  const reopened = state.lesson && read.includes(state.lesson) && !mastered.includes(state.lesson) ? lessonByN(state.lesson) : null;
  // Finish "Start here" first, then stay in the track the learner is on. With no start lessons loaded, fall back to the stage order.
  const nt = nextInTracks(state, lessonByN), stageFirst = courseOrder().find(n => lessonByN(n) && !mastered.includes(n));
  const firstOpen = nt.lesson ?? (nt.choose ? null : stageFirst), resume = reopened || (firstOpen ? lessonByN(firstOpen) : null);
  const ctx = !reopened && nt.track && resume && resume.n === nt.lesson ? '/' + nt.track.id : '';
  const stage = resume && stageOf(resume.n);

  const resumeHtml = !LESSONS.length
    ? '<div class="notice warning">Course content did not load. Start the app from its server and reload.</div>'
    : !resume && nt.choose
      ? '<section class="resume"><div><h2>Choose your track</h2><p class="muted">You finished the shared basics. Pick Quant, Stocks and investing, Trading bots or Crypto.</p></div><a class="button" href="#course">Choose a track</a></section>'
    : resume
      ? `<section class="resume"><div><h2>${started ? 'Continue where you left off' : 'Start here'}</h2><p class="resume-title">Lesson ${resume.n}: ${esc(resume.title)}</p>${ctx ? `<p class="muted">Track: ${esc(nt.track.title)}</p>` : stage ? `<p class="muted">Stage <span class="fig">${stage.n}</span>, ${stage.title}</p>` : ''}</div><a class="button" href="#lesson/${resume.n}${ctx}">${started ? 'Continue lesson' : 'Open lesson ' + resume.n}</a></section>`
      : '<section class="resume"><div><h2>Every lesson is mastered</h2><p class="muted">Review your saved items or test an idea in the backtest lab.</p></div><a class="button" href="#course">Open the course</a></section>';

  const rows = TRACKS.map((t, i) => {
    const p = trackProgress(t, mastered, lessonByN), here = nt.track?.id === t.id;
    const body = `<span class="stage-n fig">${i + 1}</span><span class="stage-main"><b>${t.title}</b><small>${p.total ? `<span class="fig">${p.done}</span> of <span class="fig">${p.total}</span> lessons mastered${t.shared ? ' · do first' : ''}` : 'No lessons yet'}</small>${p.total ? `<span class="progress-track" aria-hidden="true"><span style="width:${p.done / p.total * 100}%"></span></span>` : ''}</span>`;
    return `<li class="stage${here ? ' is-current' : ''}"${here ? ' aria-current="step"' : ''}><a href="#track/${t.id}">${body}</a></li>`;
  }).join('');

  const due = dueItems(), nextDue = [...(state.savedQuestions || []), ...(state.misconceptions || [])].map(x => x.due).filter(Boolean).sort()[0];
  const dueList = [...due.misconceptions.map(m => m.concept), ...due.questions.map(q => q.text)].slice(0, 3);
  const reviewHtml = `<section class="panel"><h2>Due for review</h2>${due.total
    ? `<p><span class="fig">${due.total}</span> ${due.total === 1 ? 'item is' : 'items are'} due.</p><ul class="plain">${dueList.map(t => `<li>${esc(String(t).slice(0, 90))}</li>`).join('')}</ul><a class="button small" href="${due.misconceptions.length ? '#misconceptions' : '#assistant'}">Start review</a>`
    : `<p>Nothing is due.</p><p class="muted">${nextDue ? `The next item is due <span class="fig">${esc(nextDue)}</span>.` : 'Items you save come back after 1, 3, 7, 14, 30 and 60 days.'}</p>`}</section>`;

  const t = (state.paperTrades || []).at(-1);
  const paperHtml = `<section class="panel"><h2>Last paper trade</h2>${t
    ? `<p>${{ buy: 'Bought', sell: 'Sold' }[t.side] || esc(t.side)} <span class="fig">${esc(t.qty)}</span> ${esc(t.symbol)} at <span class="fig">${cash(t.price ?? t.priceCents / 100)}</span></p><p class="muted">Simulated fill, ${daysAgo(t.at)}</p>`
    : '<p>No paper trades yet.</p>'}<a class="button secondary small" href="#paper">Open paper trading</a></section>`;

  const e = (state.experiments || []).at(-1), rule = e && (BacktestStrategies.all.find(x => x.id === e.rule)?.name || e.rule);
  const testHtml = `<section class="panel"><h2>Last backtest</h2>${e
    ? `<p>${esc(rule)}</p><p class="muted">${e.bars ? `<span class="fig">${esc(e.bars)}</span> bars, ` : ''}${daysAgo(e.date)}</p>${typeof e.netPnl === 'number' ? `<p>Net result <span class="fig ${gainLoss(e.netPnl)}">${signedCash(e.netPnl)}</span> <span class="muted">on this data only</span></p>` : ''}`
    : '<p>No backtests yet.</p>'}<a class="button secondary small" href="#backtest">Open backtest lab</a></section>`;

  app.innerHTML = `<div class="page-head"><h1>${started ? 'Welcome back' : 'Welcome'}${state.displayName ? ', ' + esc(state.displayName) : ''}</h1><p>An educational workspace, not a trading dashboard. Nothing here places a real order.</p></div>
  <div class="dash"><div class="dash-main">${resumeHtml}<h2 class="section-title">Your tracks</h2><ol class="path">${rows}</ol></div><div class="dash-side">${reviewHtml}${paperHtml}${testHtml}</div></div>`;
}
