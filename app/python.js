// In-browser Python for lesson exercises. A code block whose first line is "# exercise" becomes an editable
// block with Run and Reset. Code runs in py-worker.js (Pyodide, standard library only) with a time limit.
(function (root) {
  const LIMIT_MS = 10000, FIRST_LOAD_MS = 60000;
  let worker = null, seq = 0, queue = Promise.resolve();

  function run(code) {
    const fresh = !worker, id = ++seq;
    if (fresh) worker = new Worker('py-worker.js');
    const w = worker;
    return new Promise(resolve => {
      const done = r => { clearTimeout(timer); w.onmessage = w.onerror = null; resolve(r); };
      const timer = setTimeout(() => { w.terminate(); if (worker === w) worker = null; done({ out: '', error: `Stopped after ${(fresh ? FIRST_LOAD_MS : LIMIT_MS) / 1000} seconds. Look for a loop that never ends.` }); }, fresh ? FIRST_LOAD_MS : LIMIT_MS);
      w.onmessage = ({ data }) => { if (data.id === id) done(data); };
      w.onerror = e => { if (worker === w) worker = null; done({ out: '', error: 'The Python engine could not start' + (e.message ? ': ' + e.message : '.') }); };
      w.postMessage({ id, code });
    });
  }

  function enhance(scope) {
    scope?.querySelectorAll('pre').forEach(pre => {
      if (!/^#\s*exercise\b/.test(pre.textContent)) return;
      const start = pre.textContent.replace(/^#\s*exercise[^\n]*\n/, '').trimEnd();
      const box = document.createElement('div'); box.className = 'py-runner';
      box.innerHTML = '<textarea class="search py-code" spellcheck="false" aria-label="Python code"></textarea><div class="actions"><button type="button" class="button small" data-run>Run</button><button type="button" class="button secondary small" data-reset>Reset</button><span class="tiny muted" data-note>Python runs in your browser. Ctrl+Enter also runs it.</span></div><pre class="py-out" role="status" hidden></pre>';
      const area = box.querySelector('textarea'), out = box.querySelector('.py-out'), note = box.querySelector('[data-note]'), go = box.querySelector('[data-run]');
      area.value = start; area.rows = Math.min(18, start.split('\n').length + 1);
      const exec = () => {
        go.disabled = true; note.textContent = worker ? 'Running…' : 'Starting Python. The first run loads the engine and takes a moment.';
        queue = queue.then(() => run(area.value)).then(r => {
          out.hidden = false; out.textContent = (r.out || '') + (r.error ? (r.out ? '\n' : '') + r.error : '') || '(no output)';
          out.classList.toggle('py-error', !!r.error); note.textContent = r.error ? 'There was an error. Read the last line first.' : 'Done.'; go.disabled = false;
        });
      };
      go.onclick = exec;
      box.querySelector('[data-reset]').onclick = () => { area.value = start; out.hidden = true; note.textContent = 'Reset to the starting code.'; };
      area.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (!go.disabled) exec(); } };
      pre.replaceWith(box);
    });
  }
  root.enhancePython = enhance;
})(window);
