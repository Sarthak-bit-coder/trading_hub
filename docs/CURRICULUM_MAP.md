# Curriculum map: 9 stages, about 26 weeks at 6 h/week

Status: **DRAFT for owner review.** Nothing in this file is shown in the app yet.

## Why this file and not a new Part 2

The master plan asked for "Part 2 lesson outlines". The app already ships Parts 1–5 as 20 lessons (`app/content/`). Replacing the live Part 2 would delete a feature (rule 6), so this file does two things instead:

1. It maps the 20 existing lessons onto the 9 stages and names the gaps.
2. It drafts outlines for the **first gap a beginner hits after Part 1**: Stage 1 (money basics) and the missing half of Stage 2 (how markets work). These are proposed as the new beginner "Part 2". The current Part 2 (quant strategies) would move later, to Stages 6–7, once you approve.

## Existing lessons mapped to stages

| Stage | Weeks | Existing lessons that cover it | Gap |
| --- | --- | --- | --- |
| 1 Money basics | 2 | None. L18 touches scams. | Compounding, inflation, real vs nominal, fees, risk, scams. **Outlined below.** |
| 2 How markets work | 3 | L2 products, L3 orders, L9 order book, L10 spreads, L11 routing | Stocks vs ETFs vs bonds, yields, indices, splits and dividends. **Outlined below.** |
| 3 Statistics for returns | 4 | L6 (VaR, downside risk) assumes this stage | Simple/log returns, volatility, fat tails, correlation, drawdown, confidence intervals |
| 4 Clean data | 4 | None | Time zones, trading calendars, adjusted prices, missing bars |
| 5 Investing vs trading evidence | 2 | L5 (momentum) in part | Buy-and-hold, rebalancing, mean reversion, cost evidence, day-trading studies |
| 6 Backtesting | 4 | L7 execution, L8 optimization, L13 system design | Cash/position reconciliation to the cent |
| 7 Is it luck? | 3 | L8 overfitting, L16 forward testing | Walk-forward, bootstrap, multiple testing, deflated Sharpe |
| 8 Paper trading | 2 | L7, L14 paper APIs, L15 controls, L16, L17 psychology | Stale-data handling |
| 9 Capstone | 2 | L20 review rubric and graduation | Pre-registration template, seed-reproducible write-up |
| Kept as-is (cross-stage) | — | L1 exposure, L4 sizing, L12 HFT, L18 safeguards, L19 tax | — |

Week total: 2+3+4+4+2+4+3+2+2 = 26.

Notes:
- Stage 4 says "Python". The app is a browser app in JavaScript and runs no Python. The lessons can teach data cleaning without tying it to one language. The Stage 4 project (Historical Data Explorer) is Phase 2 of the plan.
- Parts 2–5 were written by agents and have not been reviewed by you (see `AUDIT.md`, fix #4).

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

1. Approve moving the current Part 2 (quant strategies) to Stages 6–7, after the beginner material?
2. Should Parts 2–5 show a DRAFT banner until you review them (`AUDIT.md`, fix #4)?
