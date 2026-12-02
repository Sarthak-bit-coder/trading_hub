# Curriculum map: 10 stages

Status: **DRAFT for owner review.** Updated 2026-12-02 (redesign step 4).

## What changed

- Nine stages became ten. "Investing vs trading" and "Maths and probability" are separate stages, "Data skills with Python" replaces "Clean data", and "Advanced electives" holds lessons that are not on the main path.
- The original Part 2 moved: Lesson 7 to Stage 6, Lesson 8 to Stage 7, Lessons 5 and 6 to Stage 10. **No lesson was deleted or renumbered.** Lessons 1 to 20 keep their numbers and files.
- Nine new DRAFT lessons (21 to 29) are in `app/content/part-6-foundations-and-data.md`. They use the same layout as Parts 1 to 5 and list primary sources. Source links returned HTTP 200 on 2026-12-01, except the BLS CPI page, which blocks automated checks.
- An in-browser Python runner turns each code block that starts with `# exercise` into an editable, runnable block. It uses Pyodide 314.0.8 in a Web Worker, the Python standard library only, and stops after 10 seconds. The 13 MB of files are in `app/vendor/pyodide` and load only on the first Run.
- A DRAFT banner shows on every lesson in Parts 2 to 6, which you have not reviewed yet (`AUDIT.md`, fix 4).

## Stages and lessons, in learning order

| Stage | Title | Lessons | Status |
| --- | --- | --- | --- |
| 1 | Money foundations | 21, 22, 23, 18, 19 | L21 to L23 new DRAFT. L18 safeguards and scams and L19 tax are existing. |
| 2 | Markets and asset classes (stocks, ETFs, bonds, commodities, forex, crypto, mining) | 24, 2, 1, 3 | L24 new DRAFT covers commodities, forex, crypto and mining. Stocks and ETFs, bonds, how a trade happens, and splits and dividends are still planned (outlines below). |
| 3 | Investing vs trading | 25 | New DRAFT. |
| 4 | Maths and probability | 26, 4 | L26 new DRAFT (returns, expected value, probability). L4 sizing is existing. |
| 5 | Data skills with Python | 27, 28 | New DRAFT with runnable exercises. |
| 6 | Backtesting | 7, 13 | Existing. L7 came from the old Part 2. |
| 7 | Is it luck? | 8 | Existing, from the old Part 2. Walk-forward, bootstrap and multiple-testing lessons are still planned. |
| 8 | Paper trading | 14, 15, 16, 17 | Existing. |
| 9 | Capstone | 29, 20 | L29 new DRAFT (pre-register and run one test). L20 rubric and graduation assessment existing. |
| 10 | Advanced electives | 5, 6, 9, 10, 11, 12 | Existing. L5 and L6 came from the old Part 2; L9 to L12 are market microstructure. |

Planning figure, not tested: about 24 weeks for Stages 1 to 9 at 6 hours a week (2, 3, 2, 3, 3, 4, 3, 2, 2), plus electives.

The stage order lives in `app/stages.js`. The lesson page, the course map and the dashboard all read it.

## Planned lessons (not yet written)

The outlines below are the earlier proposal. L-A, L-B and L-C are now Lessons 21 to 23. L-D, L-E and the Stage 2 lessons L-F to L-I are still planned.

## DRAFT outlines: proposed beginner Part 2 (Stages 1–2)

Each lesson follows the Part 1 format: objective, explanation, worked example with hypothetical numbers, quiz, mastery check. All numbers in examples must be labelled hypothetical. Every source link below returned HTTP 200 on 2026-12-01 unless marked otherwise. The page content still needs your review.

### Stage 1: Money basics (2 weeks)

**L-A Compounding and time** (DRAFT)
- Simple vs compound growth. The formula FV = PV × (1 + r)^n. Doubling time by direct calculation, not only the rule of 72.
- Worked example: $1,000 at a hypothetical 5% for 10 and 30 years.
- Sources: Investor.gov compound interest glossary https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest · Investor.gov compound interest calculator https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator

**L-B Inflation, real vs nominal** (DRAFT)
- What CPI measures. Real return ≈ (1 + nominal) / (1 + inflation) − 1, and why simple subtraction is only an approximation.
- Worked example: a hypothetical 6% nominal return with 3% inflation.
- Sources: Investor.gov inflation glossary https://www.investor.gov/introduction-investing/investing-basics/glossary/inflation · Investor.gov real rate of return https://www.investor.gov/introduction-investing/investing-basics/glossary/real-rate-return · FRED CPIAUCSL series https://fred.stlouisfed.org/series/CPIAUCSL (did not respond to an automated check; verify by hand)

**L-C Fees compound too** (DRAFT)
- Expense ratios, commissions, spreads, advisory fees. A 1% annual fee over 30 years, computed against the L-A example.
- Sources: Investor.gov understanding fees https://www.investor.gov/introduction-investing/getting-started/understanding-fees

**L-D Risk and diversification** (DRAFT)
- Risk as a range of outcomes, not a number. Concentration vs diversification. Asset allocation by goal and time horizon. No return promises.
- Sources: Investor.gov asset allocation https://www.investor.gov/introduction-investing/getting-started/asset-allocation

**L-E Scams and red flags** (DRAFT)
- Guaranteed returns, urgency, unregistered sellers, "signal" groups, pump-and-dump. How to look up a broker or adviser.
- Sources: Investor.gov types of fraud https://www.investor.gov/protect-your-investments/fraud/types-fraud · Investor.gov how to avoid fraud https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud · FINRA BrokerCheck https://brokercheck.finra.org/

**Stage 1 project:** compound-growth and fee-drag calculator. Inputs: starting amount, yearly contribution, hypothetical return, inflation, annual fee. Output: nominal and real end values, with and without fees. Reuse `app/math.js` and its test file.

**Stage 1 mastery test:** 10 questions. Each one needs a computed answer that is checked to the cent (for example "real value of $X after N years at r% with i% inflation").

### Stage 2 gap: How markets work (3 weeks with L2, L3, L9–L11)

**L-F Stocks, ETFs and index funds** (DRAFT)
- What a share is. How an ETF holds a basket. What an index is and how an index fund tracks it.
- Sources: Investor.gov stocks https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks · Investor.gov mutual funds and ETFs https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-0 · Investor.gov market index https://www.investor.gov/introduction-investing/investing-basics/glossary/market-index · Investor.gov index fund https://www.investor.gov/introduction-investing/investing-basics/glossary/index-fund

**L-G Bonds and yields** (DRAFT)
- Face value, coupon, maturity. Why price and yield move in opposite directions. Treasury yields as a reference rate.
- Sources: Investor.gov bonds https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds · U.S. Treasury interest rate statistics https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics

**L-H How a trade happens** (DRAFT; bridges into L3 and L9–L11)
- Bid, ask, spread. Order to broker to venue to settlement. Why the price you see is not always the price you get.
- Sources: Investor.gov how stock markets work https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work · Investor.gov types of orders https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders · Investor.gov bid-ask spread https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-ask-spread

**L-I Splits and dividends** (DRAFT)
- A 2-for-1 split halves the price and doubles the shares, so the value does not change. A cash dividend lowers the price on the ex-date. Why charts need adjusted prices. This sets up Stage 4 and the Phase 2 split test.
- Sources: Investor.gov stock split https://www.investor.gov/introduction-investing/investing-basics/glossary/stock-split · Investor.gov dividend https://www.investor.gov/introduction-investing/investing-basics/glossary/dividend

**Stage 2 project:** add the new terms to the existing glossary view, plus one "how a trade happens" page. No new view framework.

**Stage 2 mastery test:** 10 questions. Include one adjusted-vs-raw price question and one spread-cost calculation.

## Open questions for the owner

1. Is the stage mapping of Lessons 1 to 20 right? Changing it is a one-file edit in `app/stages.js`.
2. Please review Lessons 21 to 29 and the Part 2 to 5 lessons. A part's DRAFT banner goes away when its `draft` flag is removed in `app/views.js`.
3. Stage 7 and the rest of Stage 2 still need lessons.
4. The Python runner adds 13 MB of vendored files and needs `'wasm-unsafe-eval'` and `worker-src 'self'` in the Content Security Policy. Is that acceptable?
