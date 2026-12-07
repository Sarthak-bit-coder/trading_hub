const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { RESOURCES, KIND_LABEL, resourcesFor } = require('../resources.js');

const lessonNumbers = new Set(
  fs.readdirSync(path.join(__dirname, '..', 'content')).filter(f => /^part-\d+.*\.md$/.test(f))
    .flatMap(f => [...fs.readFileSync(path.join(__dirname, '..', 'content', f), 'utf8').matchAll(/^## Lesson (\d+) — /gm)].map(m => +m[1]))
);

test('every resource has the fields a learner needs to judge it', () => {
  const ids = new Set();
  for (const r of RESOURCES) {
    assert.ok(!ids.has(r.id), `duplicate id ${r.id}`); ids.add(r.id);
    assert.ok(KIND_LABEL[r.kind], `${r.id}: unknown kind`);
    for (const k of ['title', 'by', 'note']) assert.ok(r[k] && r[k].length > 10, `${r.id}: ${k}`);
    assert.match(r.url, /^https:\/\//, `${r.id}: url must be https`);
    assert.match(r.checked, /^\d{4}-\d{2}-\d{2}$/, `${r.id}: checked date`);
    assert.ok(r.lessons.length > 0, `${r.id}: needs a lesson`);
  }
});

test('resources only point at lessons that exist', () => {
  for (const r of RESOURCES) for (const n of r.lessons) assert.ok(lessonNumbers.has(n), `${r.id}: lesson ${n} does not exist`);
});

test('videos are plain links to YouTube watch pages, never embeds, and nothing is promised', () => {
  for (const r of RESOURCES) {
    assert.ok(!/embed|iframe/i.test(r.url), `${r.id}: link out, do not embed`);
    assert.ok(!/guarantee|profit|get rich|returns? of \d/i.test(r.title + r.note), `${r.id}: no return promises`);
  }
  assert.ok(RESOURCES.some(r => r.kind === 'video' && /youtube\.com\/watch\?v=[\w-]{11}$/.test(r.url)));
});

test('resourcesFor finds a lesson\'s resources and returns nothing for others', () => {
  assert.ok(resourcesFor(5).some(r => r.kind === 'paper'));
  assert.ok(resourcesFor(37).some(r => r.kind === 'video'));
  assert.deepEqual(resourcesFor(1), []);
});

test('the lesson page does not need a new Content-Security-Policy source', () => {
  const csp = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'vercel.json'), 'utf8')).headers.flatMap(h => h.headers).find(h => h.key === 'Content-Security-Policy').value;
  assert.ok(!/frame-src|youtube/.test(csp));
});
