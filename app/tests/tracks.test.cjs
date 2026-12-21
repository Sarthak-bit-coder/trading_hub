const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { TRACKS, trackById, tracksOf, trackProgress, nextInTracks } = require('../tracks.js');
const { validateBackup } = require('../math.js');

const app = path.resolve(__dirname, '..');
const content = fs.readdirSync(path.join(app, 'content')).filter(f => /^part-\d/.test(f));
const lessonNumbers = content.flatMap(f => [...fs.readFileSync(path.join(app, 'content', f), 'utf8').matchAll(/^## Lesson (\d+) — /gm)].map(m => +m[1])).sort((a, b) => a - b);

test('the tracks are Start here, Stocks, Quant, Trading bots and Crypto', () => {
  assert.deepEqual(TRACKS.map(t => t.id), ['start', 'stocks', 'quant', 'bots', 'crypto', 'derivs']);
  assert.deepEqual(TRACKS.filter(t => t.shared).map(t => t.id), ['start']);
});

test('every track lesson exists, none repeats inside a track, and every track has lessons', () => {
  for (const t of TRACKS) {
    assert.ok(t.lessons.length > 0, t.id);
    assert.equal(new Set(t.lessons).size, t.lessons.length, `${t.id} lists a lesson twice`);
    for (const n of t.lessons) assert.ok(lessonNumbers.includes(n), `${t.id} lists lesson ${n}, which does not exist`);
  }
});

test('no lesson is left out of every track', () => {
  const inTracks = new Set(TRACKS.flatMap(t => t.lessons));
  for (const n of lessonNumbers) assert.ok(inTracks.has(n), `lesson ${n} is in no track`);
});

test('a lesson can sit in several tracks and tracksOf finds them in track order', () => {
  assert.deepEqual(tracksOf(27).map(t => t.id), ['stocks', 'quant', 'bots']);
  assert.deepEqual(tracksOf(24).map(t => t.id), ['stocks', 'crypto', 'derivs']);
  assert.deepEqual(tracksOf(21).map(t => t.id), ['start']);
  assert.deepEqual(tracksOf(999), []);
  assert.equal(trackById('quant').title, 'Quant');
  assert.equal(trackById('nope'), undefined);
});

test('progress counts only lessons that exist and points at the next open lesson', () => {
  const bots = trackById('bots');
  const p = trackProgress(bots, [27, 28], n => n !== 16);
  assert.deepEqual([p.total, p.done, p.next], [bots.lessons.length - 1, 2, 26]);
  assert.equal(trackProgress(bots, bots.lessons, () => true).next, null);
  assert.deepEqual(trackProgress(bots, [], () => false), { total: 0, done: 0, next: null });
});

test('a lesson mastered in one track counts in every track that holds it', () => {
  assert.equal(trackProgress(trackById('quant'), [27]).done, 1);
  assert.equal(trackProgress(trackById('bots'), [27]).done, 1);
  assert.equal(trackProgress(trackById('stocks'), [27]).done, 1);
  assert.equal(trackProgress(trackById('crypto'), [27]).done, 0);
});

test('the learner finishes Start here first, then stays in the track they are on', () => {
  const start = trackById('start').lessons;
  assert.equal(nextInTracks({ mastered: [], read: [] }).lesson, start[0]);
  assert.equal(nextInTracks({ mastered: [start[0]], read: [] }).lesson, start[1]);
  // Start done, nothing opened yet: ask which track.
  const choose = nextInTracks({ mastered: start, read: [] });
  assert.deepEqual([choose.lesson, choose.choose], [null, true]);
  // Lesson 28 is in Stocks, Quant and Trading bots; Stocks comes first, and its next open lesson is 34.
  const stocks = nextInTracks({ mastered: [...start, 27], read: [27], lesson: 28 });
  assert.deepEqual([stocks.track.id, stocks.lesson], ['stocks', 34]);
  // Lesson 13 is only in Trading bots; its next open lesson is 26 once 27 is mastered.
  const bots = nextInTracks({ mastered: [...start, 27], read: [27], lesson: 13 });
  assert.deepEqual([bots.track.id, bots.lesson], ['bots', 26]);
});

test('with only some start lessons loaded, the learner is offered the first one that exists', () => {
  // Lesson 1 is in Start here, so a course with lessons 1 to 3 loaded starts there, and never forces a track.
  assert.equal(nextInTracks({ mastered: [], read: [] }, n => n <= 3).lesson, 1);
  assert.equal(nextInTracks({ mastered: [1], read: [] }, n => n <= 3).lesson, 2);
  assert.deepEqual(['choose'].map(k => nextInTracks({ mastered: [1, 2, 3], read: [] }, n => n <= 3)[k]), [false]); // every loaded lesson is done and no other track has one: nothing to choose
});

test('a finished course returns no next lesson and no choice', () => {
  const all = TRACKS.flatMap(t => t.lessons);
  const r = nextInTracks({ mastered: all, read: all, lesson: 13 });
  assert.deepEqual([r.lesson, r.choose], [null, false]);
});

// A backup that holds progress on lessons 21 and up used to be rejected, because the limit was 20.
test('a backup with progress on lessons 21 to 29 is accepted, and a nonsense lesson number is not', () => {
  const data = { theme: 'light', read: [1, 21, 29], practiced: [], assignments: [], passed: [], mastered: [27], bookmarks: [25], assessmentPassed: false, notes: {}, studyPlan: {}, journal: [], passport: [], strategy: [], friend: [], watchlist: [{ symbol: 'AAPL', price: 190 }], paperTrades: [], customLessons: [], equity: 10000 };
  assert.equal(validateBackup({ version: 1, data }), true);
  assert.equal(validateBackup({ version: 1, data: { ...data, read: [0] } }), false);
  assert.equal(validateBackup({ version: 1, data: { ...data, read: [201] } }), false);
});

test('lessons 30 to 41 are in their tracks, and Crypto has five lessons and no "more coming" note', () => {
  assert.deepEqual(trackById('crypto').lessons, [24, 30, 31, 32, 33]);
  assert.equal(trackById('crypto').more, undefined);
  for (const n of [34, 35, 36]) assert.ok(trackById('stocks').lessons.includes(n), `stocks lacks ${n}`);
  for (const n of [37, 38, 39]) assert.ok(trackById('bots').lessons.includes(n), `bots lacks ${n}`);
  for (const n of [40, 41]) assert.ok(trackById('quant').lessons.includes(n), `quant lacks ${n}`);
});
