// Course tracks: goal-based groups of lessons that sit on top of the lesson numbers and the 10-stage path.
// A lesson can be in more than one track. Progress is saved per lesson number, so finishing a lesson in one
// track counts in every track and nothing about saved progress changes. Order inside a track is learning order.
const TRACKS = [
  { id: 'start', title: 'Start here', shared: true, blurb: 'Money, risk and scams: the basics every other track assumes. Do these first.', lessons: [21, 22, 23, 18, 25, 1] },
  { id: 'stocks', title: 'Stocks and investing', blurb: 'How stock and ETF markets work: products, orders, order books, venues, tax, and the habits that protect you.', lessons: [2, 3, 34, 35, 36, 24, 4, 9, 10, 11, 19, 17] },
  { id: 'quant', title: 'Quant', blurb: 'Returns, probability and Python, then strategies, risk models, backtesting, and why most results are luck.', lessons: [26, 4, 27, 28, 40, 5, 6, 7, 8, 41, 12, 29, 20] },
  { id: 'bots', title: 'Trading bots', blurb: 'How automated trading systems work: from rules to code, broker APIs, safety controls, and testing before any real money.', lessons: [27, 28, 37, 7, 13, 38, 14, 15, 16, 39, 29, 20] },
  { id: 'crypto', title: 'Crypto', blurb: 'How crypto markets differ from stock markets: trading around the clock, custody, scams and rules.', lessons: [24, 30, 31, 32, 33] },
];

const trackById = id => TRACKS.find(t => t.id === id);
// Every track that holds this lesson, in track order.
const tracksOf = n => TRACKS.filter(t => t.lessons.includes(+n));

// How far a learner is through a track. `have` counts only lessons that exist in the loaded course.
function trackProgress(track, mastered, lessonExists = () => true) {
  const have = track.lessons.filter(lessonExists), done = have.filter(n => mastered.includes(n)).length;
  return { total: have.length, done, next: have.find(n => !mastered.includes(n)) ?? null };
}

// Where to send the learner next, from saved state only: finish "Start here" first, then stay in the track of the lesson
// they last opened, else any track they have started. Returns { lesson, track }, or { lesson: null } when nothing is open.
function nextInTracks(state, lessonExists = () => true) {
  const mastered = state.mastered || [], read = state.read || [], start = TRACKS.find(t => t.shared);
  const sp = trackProgress(start, mastered, lessonExists);
  if (sp.next != null) return { lesson: sp.next, track: start };
  const current = state.lesson && tracksOf(state.lesson).find(t => !t.shared);
  const others = TRACKS.filter(t => !t.shared && t !== current);
  for (const t of [current, ...others].filter(Boolean)) {
    const p = trackProgress(t, mastered, lessonExists);
    if (p.next != null && (t === current || read.some(n => t.lessons.includes(n)))) return { lesson: p.next, track: t };
  }
  const anyOpen = TRACKS.some(t => !t.shared && trackProgress(t, mastered, lessonExists).next != null);
  return { lesson: null, track: null, choose: sp.total > 0 && anyOpen };
}

if (typeof module !== 'undefined') module.exports = { TRACKS, trackById, tracksOf, trackProgress, nextInTracks };
