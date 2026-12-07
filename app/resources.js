// Outside learning resources shown under a lesson: videos, free courses, guides and the papers behind classic strategies.
// Every entry was opened on the date in `checked` and its title matched. Entries are links only: nothing is embedded,
// so no third-party frame or script runs on our pages and the Content-Security-Policy stays unchanged.
// Never add an entry you have not opened. YouTube IDs were confirmed with YouTube's oEmbed endpoint.
// `kind`: video | course | guide | paper. `lessons`: lesson numbers it supports.
const RESOURCES = [
  { id: 'fcc-algo-python', kind: 'video', title: 'Algorithmic Trading Using Python - Full Course', by: 'freeCodeCamp.org (YouTube)', url: 'https://www.youtube.com/watch?v=xfzGZB4HhEE', lessons: [27, 28, 37], checked: '2026-12-07',
    note: 'A long coding walk-through. Check which data service it uses before you follow along; some data providers change or shut down, and the course content is not reviewed by us. Use it for ideas and paper-test anything you build.' },
  { id: 'fcc-quant-ml', kind: 'video', title: 'Algorithmic Trading – Machine Learning & Quant Strategies Course with Python', by: 'freeCodeCamp.org (YouTube)', url: 'https://www.youtube.com/watch?v=9Y3yaoi9rUQ', lessons: [40, 41, 8], checked: '2026-12-07',
    note: 'Shows strategy code in Python. Any backtest result in a video is not evidence a strategy works. Compare it with Lessons 8 and 41 on overfitting and luck.' },
  { id: 'mit-intro', kind: 'course', title: 'MIT OpenCourseWare 15.401 Finance Theory I: introduction and course overview', by: 'MIT Sloan, free', url: 'https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/introduction-and-course-overview/', lessons: [21, 26], checked: '2026-12-07',
    note: 'University-level and mathematical. Optional; skip any section that feels too hard and come back later.' },
  { id: 'mit-equities', kind: 'course', title: 'MIT OpenCourseWare 15.401: Equities (video lecture and slides)', by: 'MIT Sloan, free', url: 'https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/equities/', lessons: [2, 36], checked: '2026-12-07', note: 'How stocks are valued. Recorded in 2008.' },
  { id: 'mit-fixed-income', kind: 'course', title: 'MIT OpenCourseWare 15.401: Fixed-Income Securities (video lecture and slides)', by: 'MIT Sloan, free', url: 'https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/fixed-income-securities/', lessons: [35], checked: '2026-12-07', note: 'Bonds and interest rates in depth. Recorded in 2008.' },
  { id: 'mit-portfolio', kind: 'course', title: 'MIT OpenCourseWare 15.401: Portfolio Theory (video lecture and slides)', by: 'MIT Sloan, free', url: 'https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/portfolio-theory/', lessons: [40, 6], checked: '2026-12-07', note: 'Risk, diversification and correlation at university level.' },
  { id: 'mit-efficient-markets', kind: 'course', title: 'MIT OpenCourseWare 15.401: Efficient Markets (video lecture and slides)', by: 'MIT Sloan, free', url: 'https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/efficient-markets/', lessons: [41, 25], checked: '2026-12-07', note: 'Why beating the market is hard, which is the context for Lesson 41.' },
  { id: 'investor-scam-videos', kind: 'video', title: 'How to Avoid Scams: videos', by: 'Investor.gov (U.S. SEC)', url: 'https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud/how-avoid-scams-videos', lessons: [18, 32], checked: '2026-12-07', note: 'Short official videos on spotting investment fraud.' },
  { id: 'investor-day-trading', kind: 'guide', title: 'Day trading', by: 'Investor.gov (U.S. SEC)', url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/day-trading', lessons: [25], checked: '2026-12-07', note: 'The SEC explains the risks of day trading.' },
  { id: 'momentum-paper', kind: 'paper', title: 'Returns to Buying Winners and Selling Losers: Implications for Stock Market Efficiency', by: 'Jegadeesh and Titman, Journal of Finance 48(1), 1993', url: 'https://ideas.repec.org/a/bla/jfinan/v48y1993i1p65-91.html', lessons: [5, 41], checked: '2026-12-07',
    note: 'The classic research behind momentum strategies (Lesson 5). It reports results from past U.S. data. Past results do not predict future returns, and costs and taxes are not included.' },
];

const KIND_LABEL = { video: 'Video', course: 'Free course', guide: 'Guide', paper: 'Research paper' };
const resourcesFor = n => RESOURCES.filter(r => r.lessons.includes(+n));

if (typeof module !== 'undefined') module.exports = { RESOURCES, KIND_LABEL, resourcesFor };
