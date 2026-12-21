const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = path.resolve(__dirname, '..');
const STAGES = require('../stages.js');
const { TRACKS } = require('../tracks.js');

// Hard prerequisites, as the lessons state them. Lessons not listed need nothing before them.
const NEEDS = {
  1: [42], 2: [1], 3: [1, 2], 4: [1, 2, 3], 5: [1, 2, 3, 4, 21], 6: [4, 26], 7: [1, 2, 3, 4], 8: [7, 28], 9: [3, 7], 10: [4, 7, 9], 11: [2, 9, 10], 12: [9, 10, 11],
  13: [4, 7, 8], 14: [13], 15: [4, 13, 14], 16: [7, 8, 13, 14, 15], 17: [1, 2, 3, 4, 7, 8], 18: [1, 2, 3, 4], 19: [1, 2, 3, 4], 22: [21], 23: [21, 22],
  24: [2], 25: [21, 22, 23], 26: [21], 27: [21], 28: [26, 27, 44], 29: [8, 28], 30: [3, 24], 31: [24, 30], 32: [23, 24], 33: [24, 31], 34: [2, 23], 35: [21, 22],
  36: [26, 28], 37: [27, 28], 38: [13, 37], 39: [7, 13, 14, 38], 40: [26, 28], 41: [8, 29], 42: [21, 22, 23], 43: [34, 42], 44: [27], 45: [1, 3, 42], 46: [4, 26], 50: [21, 22, 23, 42], 51: [3, 42], 47: [1, 3, 24], 48: [1, 2, 3], 49: [1, 3, 42],
};

test('the course path puts every lesson after the lessons it needs', () => {
  const order = STAGES.flatMap(s => s.lessons), pos = n => order.indexOf(n);
  for (const [n, needs] of Object.entries(NEEDS)) for (const m of needs) assert.ok(pos(m) >= 0 && pos(m) < pos(+n), `lesson ${m} must come before lesson ${n} on the path`);
});

test('every goal track puts each lesson after what it needs, counting Start here as done first', () => {
  const start = TRACKS.find(t => t.shared).lessons;
  for (const t of TRACKS) {
    const seq = t.shared ? t.lessons : [...start, ...t.lessons];
    for (const n of t.lessons) for (const m of NEEDS[n] || []) assert.ok(seq.indexOf(m) >= 0 && seq.indexOf(m) < seq.indexOf(n), `${t.id}: lesson ${m} must come before lesson ${n}`);
  }
});

test('part 8 python exercises run and print the figures the lesson quotes', { timeout: 120000 }, async () => {
  const { loadPyodide } = require('../vendor/pyodide/pyodide.js');
  const py = await loadPyodide({ indexURL: path.join(app, 'vendor', 'pyodide') + path.sep });
  let out = '';
  py.setStdout({ batched: s => { out += s + '\n'; } });
  const src = fs.readFileSync(path.join(app, 'content', 'part-8-beginner-basics.md'), 'utf8').split('\r\n').join('\n');
  const blocks = [...src.matchAll(/```python\n(# exercise[\s\S]*?)```/g)].map(m => m[1]);
  assert.equal(blocks.length, 2);
  for (const code of blocks) await py.runPythonAsync(code);
  for (const expected of ['4 100.0 105.0 [102.0, 101.0]', '[100.0, 102.0, 101.0, 105.0, 103.0]', 'average 102.2', '2025-01-06 101.0', '2025-01-02 3']) assert.ok(out.includes(expected), `missing "${expected}" in:\n${out}`);
});

test('the landing page lesson counts match the course path', () => {
  const home = fs.readFileSync(path.join(app, 'home.html'), 'utf8');
  const total = STAGES.flatMap(s => s.lessons).length, count = (...ns) => ns.reduce((a, n) => a + STAGES[n - 1].lessons.length, 0);
  assert.match(home, new RegExp(`A ${total}-lesson course`));
  assert.match(home, new RegExp(`data-count="${total}">${total}<`));
  for (const [label, ns] of [['Stages 1–2', [1, 2]], ['Stages 3–4', [3, 4]], ['Stage 5', [5]], ['Stages 6–7', [6, 7]], ['Stage 8', [8]], ['Stages 9–10', [9, 10]]])
    assert.ok(home.includes(`${label} · ${count(...ns)} lessons`), `${label} should say ${count(...ns)} lessons`);
});
