// Runs learner Python in a Web Worker so a slow or endless loop cannot freeze the page
// (python.js ends the worker after a time limit). Standard library only, no network access from Python code.
importScripts('vendor/pyodide/pyodide.js');

let ready;
const start = () => ready || (ready = loadPyodide({ indexURL: 'vendor/pyodide/' }));

self.onmessage = async ({ data: { id, code } }) => {
  let py;
  try { py = await start(); } catch (e) { ready = null; self.postMessage({ id, out: '', error: 'The Python engine could not start: ' + (e.message || e) }); return; }
  let out = '';
  py.setStdout({ batched: s => { out += s + '\n'; } });
  py.setStderr({ batched: s => { out += s + '\n'; } });
  try {
    await py.runPythonAsync(code);
    self.postMessage({ id, out });
  } catch (e) {
    // Keep the last lines of the traceback: that is where the message is.
    const lines = String(e.message).trim().split('\n');
    self.postMessage({ id, out, error: lines.slice(-4).join('\n') });
  }
};
