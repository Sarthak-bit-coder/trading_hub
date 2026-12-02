const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = path.resolve(__dirname, '..');
const STAGES = require('../stages.js');
const content = fs.readdirSync(path.join(app, 'content')).filter(f => /^part-\d/.test(f));
const lessons = content.flatMap(f => fs.readFileSync(path.join(app, 'content', f), 'utf8').split('\r\n').join('\n').split(/(?=^## Lesson \d+ — )/m).filter(c => c.startsWith('## Lesson')).map(c => ({ file: f, n: +c.match(/^## Lesson (\d+)/)[1], src: c })));

test('no lesson is deleted: 1 to 29 each sit in exactly one stage', () => {
  assert.deepEqual(lessons.map(l => l.n).sort((a, b) => a - b), Array.from({ length: 29 }, (_, i) => i + 1));
  assert.deepEqual(STAGES.flatMap(s => s.lessons).sort((a, b) => a - b), Array.from({ length: 29 }, (_, i) => i + 1));
});

test('the original Part 2 lessons moved to stages 6, 7 and 10', () => {
  const stageOf = n => STAGES.find(s => s.lessons.includes(n)).n;
  assert.deepEqual([5, 6, 7, 8].map(stageOf), [10, 10, 6, 7]);
});

test('new lessons share one layout, carry a quiz with answers and a primary source', () => {
  const needed = ['Objective and prerequisites', 'Explanation and vocabulary', 'Worked example', 'Common mistakes', 'Resources', 'Assignment', 'Quiz', 'Answers', 'Mastery checkpoint', 'Limitations'];
  for (const l of lessons.filter(x => x.file.startsWith('part-6'))) {
    for (const h of needed) assert.match(l.src, new RegExp(`^### ${h}$`, 'm'), `lesson ${l.n} lacks ${h}`);
    assert.match(l.src, /https:\/\//, `lesson ${l.n} lists no source`);
    const q = (l.src.match(/^### Quiz\n([\s\S]*?)^### /m) || [])[1] || '', a = (l.src.match(/^### Answers\n([\s\S]*?)^### /m) || [])[1] || '';
    assert.equal(q.trim().split('\n').length, a.trim().split('\n').length, `lesson ${l.n}: quiz and answers differ in length`);
  }
});

test('unreviewed parts are flagged as draft in the course registry', () => {
  const views = fs.readFileSync(path.join(app, 'views.js'), 'utf8');
  for (const n of [2, 3, 4, 5, 6]) assert.match(views, new RegExp(`\\{n:${n},file:'[^']+',title:'[^']+',math:(true|false),draft:true\\}`));
  assert.doesNotMatch(views, /\{n:1,[^}]*draft/);
});

// Every "# exercise" block runs in the vendored Pyodide, standard library only, and prints the figures the lesson claims.
test('python exercises run and print the expected figures', { timeout: 120000 }, async () => {
  const { loadPyodide } = require('../vendor/pyodide/pyodide.js');
  const py = await loadPyodide({ indexURL: path.join(app, 'vendor', 'pyodide') + path.sep });
  let out = '';
  py.setStdout({ batched: s => { out += s + '\n'; } });
  const blocks = lessons.filter(l => l.file.startsWith('part-6')).flatMap(l => [...l.src.matchAll(/```python\n(# exercise[\s\S]*?)```/g)].map(m => m[1]));
  assert.equal(blocks.length, 5);
  for (const code of blocks) await py.runPythonAsync(code);
  for (const expected of ['Year 5: 1276.28', '1628.89', '[0.02, -0.0098, 0.0396, -0.019]', 'mean 0.0077', 'stdev 0.027', 'max drawdown -0.019', '2025-01-02 [100.0, 102.0, 101.0]']) assert.ok(out.includes(expected), `missing "${expected}" in:\n${out}`);
});
