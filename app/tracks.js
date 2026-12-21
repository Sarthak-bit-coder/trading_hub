// Course tracks: goal-based groups of lessons that sit on top of the lesson numbers and the 10-stage path.
// A lesson can be in more than one track. Progress is saved per lesson number, so finishing a lesson in one
// track counts in every track and nothing about saved progress changes. Order inside a track is learning order.
const TRACKS = [
  { id: 'start', title: 'Start here', shared: true, blurb: 'Money, what a stock and a broker are, how products and orders work, and how to size a position. Do these first.', lessons: [21, 22, 23, 42, 50, 1, 2, 3, 4, 25, 18] },
  { id: 'stocks', title: 'Stocks and investing', blurb: 'How stock and ETF markets work: products, orders, order books, venues, tax, and the habits that protect you.', lessons: [34, 35, 43, 51, 45, 24, 19, 26, 46, 27, 44, 28, 36, 7, 9, 10, 11, 8, 17] },
  { id: 'quant', title: 'Quant', blurb: 'Returns, probability and Python, then strategies, risk models, backtesting, and why most results are luck.', lessons: [26, 46, 27, 44, 28, 40, 7, 5, 6, 8, 29, 41, 9, 10, 11, 12, 20] },
  { id: 'bots', title: 'Trading bots', blurb: 'How automated trading systems work: from rules to code, broker APIs, safety controls, and testing before any real money.', lessons: [26, 27, 44, 28, 37, 7, 8, 13, 14, 15, 38, 16, 39, 29, 20] },
  { id: 'crypto', title: 'Crypto', blurb: 'How crypto markets differ from stock markets: trading around the clock, custody, scams and rules.', lessons: [24, 30, 31, 32, 33] },
  { id: 'derivs', title: 'Forex, futures and options', blurb: 'Leveraged products: how currency pairs, futures and options work, and why leverage cuts both ways.', lessons: [24, 47, 48, 49] },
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
