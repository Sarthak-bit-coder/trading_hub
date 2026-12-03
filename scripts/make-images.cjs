// Renders the PNG icons and the social preview image from app/icon.svg, using a throwaway Chrome or Edge.
// No dependencies; Node 22+ and Chrome or Edge needed. Usage: node scripts/make-images.cjs   (writes into app/)
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const app = path.resolve(__dirname, '..', 'app');
const exe = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean).find(p => fs.existsSync(p));
if (!exe) { console.error('Chrome or Edge not found. Set CHROME_PATH.'); process.exit(2); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
const svg = fs.readFileSync(path.join(app, 'icon.svg'), 'utf8').trim();
const font = pathToFileURL(path.join(app, 'vendor', 'fonts', 'inter-latin-wght-normal.woff2')).href;

const iconPage = (size, square) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${square ? svg.replace('rx="8"', 'rx="0"') : svg}`;
const ogPage = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url(${font}) format('woff2');font-weight:100 900}
html,body{margin:0;width:1200px;height:630px;background:#faf6ef;font-family:Inter,sans-serif;color:#2a2622}
.wrap{display:flex;height:630px;padding:72px 80px;box-sizing:border-box;gap:64px;align-items:center}
.l{flex:1}.mark svg{width:260px;height:260px;border-radius:56px;display:block}
h1{font-size:76px;line-height:1.05;letter-spacing:-.03em;margin:0 0 28px;font-weight:700}
p{font-size:34px;line-height:1.4;color:#6b6258;margin:0 0 36px;max-width:640px}
.tag{font-size:28px;font-weight:600;color:#3b5ba9}
</style><div class="wrap"><div class="l"><h1>Trading Research Academy</h1><p>Learn how markets work. Practise with simulated money. Test ideas honestly.</p><div class="tag">Free · No broker · No real money</div></div><div class="mark">${svg}</div></div>`;

const jobs = [['favicon-32.png', iconPage(32), 32, 32, true], ['apple-touch-icon.png', iconPage(180, true), 180, 180, false], ['icon-192.png', iconPage(192), 192, 192, true], ['icon-512.png', iconPage(512), 512, 512, true], ['og-image.png', ogPage, 1200, 630, false]];

async function main() {
  const port = 9800 + Math.floor(Math.random() * 100), profile = fs.mkdtempSync(path.join(os.tmpdir(), 'tra-img-'));
  const chrome = spawn(exe, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  try {
    let target;
    for (let i = 0; i < 50 && !target; i++) { await sleep(200); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch { /* not up yet */ } }
    if (!target) throw new Error('Chrome did not start');
    const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
    let id = 0; const waiting = new Map();
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } };
    const send = (method, params = {}) => new Promise((resolve, reject) => { const n = ++id; waiting.set(n, m => m.error ? reject(new Error(method + ': ' + m.error.message)) : resolve(m.result)); ws.send(JSON.stringify({ id: n, method, params })); });
    await send('Page.enable');
    for (const [name, html, w, h, transparent] of jobs) {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tra-page-')), page = path.join(dir, 'p.html'); fs.writeFileSync(page, html);
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
      await send('Emulation.setDefaultBackgroundColorOverride', transparent ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {});
      await send('Page.navigate', { url: pathToFileURL(page).href }); await sleep(700);
      const r = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
      fs.writeFileSync(path.join(app, name), Buffer.from(r.data, 'base64')); fs.rmSync(dir, { recursive: true, force: true }); console.log('wrote', name, w + 'x' + h);
    }
    ws.close();
  } finally { chrome.kill(); await sleep(300); try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* in use */ } }
}
main().catch(e => { console.error(e.message); process.exit(1); });
