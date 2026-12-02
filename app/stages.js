// The 10-stage path. `lessons` lists lesson numbers; a stage with none says so instead of showing 0%.
// Existing lessons are mapped, none are removed. Step 4 adds new lessons to the empty stages.
const STAGES = [
  { n: 1, title: 'Money foundations', lessons: [18, 19] },
  { n: 2, title: 'Markets and asset classes', lessons: [1, 2, 3] },
  { n: 3, title: 'Investing vs trading', lessons: [] },
  { n: 4, title: 'Maths and probability', lessons: [4] },
  { n: 5, title: 'Data skills with Python', lessons: [] },
  { n: 6, title: 'Backtesting', lessons: [7, 13] },
  { n: 7, title: 'Is it luck?', lessons: [8] },
  { n: 8, title: 'Paper trading', lessons: [14, 15, 16, 17] },
  { n: 9, title: 'Capstone', lessons: [20] },
  { n: 10, title: 'Advanced electives', lessons: [5, 6, 9, 10, 11, 12] },
];
if (typeof module !== 'undefined') module.exports = STAGES;
