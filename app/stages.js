// The 10-stage path. `lessons` lists lesson numbers; a stage with none says so instead of showing 0%.
// Lessons 1 to 20 are the original course, mapped onto stages and none removed. Lessons 21 to 29 and 30 to 41 are new DRAFTs.
const STAGES = [
  { n: 1, title: 'Money foundations', lessons: [21, 22, 23, 18, 19] },
  { n: 2, title: 'Markets and asset classes', lessons: [24, 2, 1, 3, 34, 35, 36, 30, 31, 32, 33] },
  { n: 3, title: 'Investing vs trading', lessons: [25] },
  { n: 4, title: 'Maths and probability', lessons: [26, 4, 40] },
  { n: 5, title: 'Data skills with Python', lessons: [27, 28] },
  { n: 6, title: 'Backtesting', lessons: [7, 13] },
  { n: 7, title: 'Is it luck?', lessons: [8, 41] },
  { n: 8, title: 'Paper trading', lessons: [14, 15, 16, 17, 37, 38, 39] },
  { n: 9, title: 'Capstone', lessons: [29, 20] },
  { n: 10, title: 'Advanced electives', lessons: [5, 6, 9, 10, 11, 12] },
];
// Learning order: stage by stage. Lessons keep their numbers; the order is the path.
const courseOrder = () => STAGES.flatMap(s => s.lessons);
if (typeof module !== 'undefined') module.exports = STAGES;
