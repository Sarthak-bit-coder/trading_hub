// The 10-stage path. `lessons` lists lesson numbers; a stage with none says so instead of showing 0%.
// Lessons 1 to 20 are the original course, mapped onto stages and none removed. Lessons 21 to 29, 30 to 41 and 42 to 51 are new DRAFTs. Each lesson sits after every lesson it needs (see tests/prereqs.test.cjs).
const STAGES = [
  { n: 1, title: 'Money foundations', lessons: [21, 22, 23, 42, 50] },
  { n: 2, title: 'Markets and asset classes', lessons: [1, 2, 3, 4, 24, 47, 48, 49, 34, 35, 45, 30, 31, 32, 33] },
  { n: 3, title: 'Investing vs trading', lessons: [25, 43, 51, 18, 19] },
  { n: 4, title: 'Maths and probability', lessons: [26, 46] },
  { n: 5, title: 'Data skills with Python', lessons: [27, 44, 28, 40, 36] },
  { n: 6, title: 'Backtesting', lessons: [7] },
  { n: 7, title: 'Is it luck?', lessons: [8] },
  { n: 8, title: 'Paper trading', lessons: [13, 14, 15, 37, 38, 16, 17, 39] },
  { n: 9, title: 'Capstone', lessons: [29, 41, 20] },
  { n: 10, title: 'Advanced electives', lessons: [5, 6, 9, 10, 11, 12] },
];
// Learning order: stage by stage. Lessons keep their numbers; the order is the path.
const courseOrder = () => STAGES.flatMap(s => s.lessons);
if (typeof module !== 'undefined') module.exports = STAGES;
