// Real-browser check: does the app honour prefers-reduced-motion, and what do the labs look like in dark and on a phone?
// Drives a throwaway Chrome (or Edge) over the DevTools protocol. No dependencies; needs Node 22+ and Chrome or Edge.
// Usage: start the app (PORT=8000 node app/server.js), then: node scripts/browser-check.cjs http://127.0.0.1:8000 docs/screens/redesign-gaps
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const base = (process.argv[2] || 'http://127.0.0.1:8000').replace(/\/$/, ''), out = process.argv[3] || 'docs/screens/redesign-gaps';
const exe = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean).find(p => fs.existsSync(p));
if (!exe) { console.error('Chrome or Edge not found. Set CHROME_PATH.'); process.exit(2); }
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  fs.mkdirSync(out, { recursive: true });
  const port = 9300 + Math.floor(Math.random() * 500), profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tra-check-'));
  const chrome = spawn(exe, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', 'about:blank'], { stdio: 'ignore' });
  try {
    let target;
    for (let i = 0; i < 50 && !target; i++) { await sleep(200); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch { /* not up yet */ } }
    if (!target) throw new Error('Chrome did not start');
    const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
    let id = 0; const waiting = new Map();
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } };
    const send = (method, params = {}) => new Promise((resolve, reject) => { const n = ++id; waiting.set(n, m => m.error ? reject(new Error(method + ': ' + m.error.message)) : resolve(m.result)); ws.send(JSON.stringify({ id: n, method, params })); });
    const evaluate = async expression => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
    const go = async (hash, wait = 2500) => { await send('Page.navigate', { url: `${base}/app${hash}` }); await sleep(wait); };
    const viewport = (width, height, mobile = false) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    const shot = async name => { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 }); fs.writeFileSync(path.join(out, name), Buffer.from(r.data, 'base64')); console.log('saved', name); };
    const media = reduce => send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] });
    await send('Page.enable'); await viewport(1280, 800);

    // 1. Reduced motion: same pages, with and without the setting.
    const probe = `(async () => {
      for (let i = 0; i < 40 && !document.querySelector('#app[data-enter] > *'); i++) await new Promise(r => setTimeout(r, 50));
      const first = document.querySelector('#app > *'), sidebar = document.querySelector('.sidebar');
      return { enterAnimation: first ? getComputedStyle(first).animationName : 'no element', enterDuration: first ? getComputedStyle(first).animationDuration : '',
        sidebarTransition: getComputedStyle(sidebar).transitionDuration, matchesReduce: matchMedia('(prefers-reduced-motion: reduce)').matches };
    })()`;
    // The draw-in is a one-time class on the chart; a later re-render drops it, so watch for it instead of sampling once.
    const chartProbe = `(async () => { let seen = 0; const names = new Set(); const look = () => document.querySelectorAll('.chart-reveal').forEach(e => { seen++; names.add(getComputedStyle(e).animationName); }); const mo = new MutationObserver(look); mo.observe(document.getElementById('app'), { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] }); window.dispatchEvent(new HashChangeEvent('hashchange')); await new Promise(r => setTimeout(r, 300)); /* a fresh visit: the page may already have drawn its auto-loaded chart */ btLoadSynthetic(); backtest(); await new Promise(r => setTimeout(r, 1200)); mo.disconnect(); return { chartRevealSeen: seen, chartAnimationNames: [...names], bars: btBars.length, lightweightCharts: typeof LightweightCharts, lwcCharts: document.querySelectorAll('.lwc-chart').length, revealOnce: typeof revealOnce }; })()`;
    const report = {};
    for (const reduce of [false, true]) {
      await media(reduce); await go('#home', 300);
      const page = await evaluate(probe); await go('#backtest', 2500);
      report[reduce ? 'reducedMotion' : 'normalMotion'] = { ...page, ...(await evaluate(chartProbe)) };
    }
    await media(false);
    fs.writeFileSync(path.join(out, 'reduced-motion.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
    const r = report.reducedMotion, n = report.normalMotion;
    const ok = n.enterAnimation !== 'none' && r.enterAnimation === 'none' && r.sidebarTransition.split(',').every(x => parseFloat(x) === 0) && n.chartRevealSeen > 0 && n.chartAnimationNames.includes('tra-wipe') && r.chartRevealSeen === 0;
    console.log(ok ? 'REDUCED MOTION: OK' : 'REDUCED MOTION: FAILED');

    // 2. Screenshots: dark desktop labs, light phone backtest lab.
    const theme = t => evaluate(`state.theme = '${t}'; save(); document.documentElement.dataset.theme = '${t}'; 'ok'`);
    await go('#backtest', 1500); await theme('dark');
    await evaluate(`(async () => { btLoadSynthetic(); await new Promise(r => setTimeout(r, 800)); await btRun(); await new Promise(r => setTimeout(r, 1200)); window.scrollTo(0, 0); })()`);
    await sleep(800); await shot('desktop-dark-backtest-lab.jpg');
    await evaluate(`document.querySelector('.lab-tabs').scrollIntoView({ block: 'start' })`); await sleep(500); await shot('desktop-dark-backtest-results.jpg');
    await go('#paper', 1500);
    await evaluate(`(async () => { paperPick('BTC-USD'); await paperLoadChart(); await new Promise(r => setTimeout(r, 1000)); document.querySelector('#paperQty').value = 0.01; paperPreview(); })()`);
    await sleep(800); await shot('desktop-dark-paper-lab.jpg');
    await theme('light'); await viewport(375, 812, false);
    await go('#backtest', 1500);
    await evaluate(`(async () => { btLoadSynthetic(); await new Promise(r => setTimeout(r, 800)); await btRun(); await new Promise(r => setTimeout(r, 1200)); window.scrollTo(0, 0); })()`);
    await sleep(800);
    // No sideways scroll at 375px, with a backtest result on screen and on the other main pages.
    const widths = async () => evaluate(`({ inner: innerWidth, scroll: document.documentElement.scrollWidth, wide: (() => { const all = [...document.querySelectorAll('#app *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('.table-wrap')); const top = all.sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right)[0]; if (!top) return []; const chain = []; for (let e = top; e && e.id !== 'app'; e = e.parentElement) chain.push(e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] + ' ' + Math.round(e.getBoundingClientRect().right)); return chain.slice(0, 8); })() })`);
    let tooWide = [];
    const w0 = await widths(); if (w0.scroll > w0.inner + 1) tooWide.push('#backtest ' + JSON.stringify(w0));
    await shot('phone-light-backtest-lab.jpg');
    await evaluate(`document.querySelector('.lab-tabs').scrollIntoView({ block: 'start' })`); await sleep(500); await shot('phone-light-backtest-results.jpg');
    for (const hash of ['#paper', '#home', '#course', '#lesson/27', '#settings']) { await go(hash, 1500); const w = await widths(); if (w.scroll > w.inner + 1) tooWide.push(hash + ' ' + JSON.stringify(w)); }
    console.log(tooWide.length ? 'PHONE LAYOUT: horizontal overflow on ' + tooWide.join('; ') : 'PHONE LAYOUT: OK (no sideways scroll at 375px)');
    ws.close();
    process.exitCode = ok && !tooWide.length ? 0 : 1;
  } finally { chrome.kill(); await sleep(300); try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* profile in use */ } }
}
main().catch(e => { console.error(e.message); process.exit(1); });
