# Trading Research Academy — Part 6 (DRAFT)
Foundations, markets, maths and Python. DRAFT: written for review, not yet checked by the course owner. All price and return examples are hypothetical. Source links were opened on 2026-12-07 and each page title was checked against its topic (Investor.gov returns HTTP 200 for any glossary slug, so a status code alone proves nothing). The page content still needs a human read.

## Lesson 21 — Compounding and time
### Objective and prerequisites
Compute simple and compound growth and explain why time matters more than it feels. Prerequisite: percentages (5% is 0.05). An exponent such as 1.05^3 just means 1.05 × 1.05 × 1.05; the lesson shows each one.
### Explanation and vocabulary
Simple growth adds the same amount each year. Compound growth earns a return on earlier returns. With present value PV, yearly rate r and n years: future value FV = PV × (1 + r)^n. The time to double is ln 2 ÷ ln(1 + r), which the "rule of 72" (72 ÷ rate in percent) approximates. (ln is the natural logarithm, the "ln" key on a calculator. If it is unfamiliar, skip it and use the rule of 72.)
### Worked example
Hypothetical: $1,000 grows 5% a year. Simple growth for 30 years: $1,000 × (1 + 0.05 × 30) = $2,500. Compound: $1,000 × 1.05^10 = $1,628.89 after 10 years and $1,000 × 1.05^30 = $4,321.94 after 30. Doubling takes ln 2 ÷ ln 1.05 = 14.2 years; the rule of 72 gives 14.4.
### Common mistakes
Treating a rate as a promise. Doubling the years does not double the result: 20 years gives $2,653.30, not $3,257.78. Mixing monthly and yearly rates.
### Resources
[Investor.gov: compound interest](https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest) · [Investor.gov: compound interest calculator](https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator)
### Assignment
Use FV = PV × (1 + r)^n to tabulate $1,000 at 3%, 5% and 7% for 10, 20 and 30 years. Say which cell surprised you and why.
### Quiz
1. Hypothetical: $1,000 grows 4% a year for 2 years, compounded. What is the result? A) $1,080.00 B) $1,081.60 C) $1,160.00 D) $1,040.00
2. What does compounding add that simple growth does not? A) A guaranteed return B) A return earned on earlier returns C) Lower risk D) Tax savings
3. $1,000 at 5% grows to $1,628.89 in 10 years. Roughly what does it reach in 20 years? A) $2,257.78 B) $2,653.30 C) $3,257.78 D) $2,000.00
### Answers
1. B — 1,000 × 1.04² = 1,081.60.
2. B — Compounding earns a return on prior returns; it guarantees and reduces nothing.
3. B — 1.05^20 = 2.6533, so $2,653.30. Doubling the time more than doubles the gain but does not double the total.
### Mastery checkpoint
Without a calculator tool, explain to someone else why $1,000 at 5% is $4,321.94 after 30 years and not $2,500, then check the figure with the formula.
### Limitations
Real returns are not constant. This lesson shows arithmetic, not a forecast.

## Lesson 22 — Inflation, real and nominal returns
### Objective and prerequisites
Convert a nominal return into a real return. Prerequisite: Lesson 21.
### Explanation and vocabulary
Nominal return is the change in money. Inflation is the rise in prices of a basket of goods and services; in the U.S. the Consumer Price Index (CPI) is one common measure. Real return is the change in purchasing power: real = (1 + nominal) ÷ (1 + inflation) − 1. Subtracting the two rates is only an approximation.
### Worked example
Hypothetical: a 6% nominal return with 3% inflation. Real return = 1.06 ÷ 1.03 − 1 = 2.91%, not 3%. $1,000 becomes $1,060, which buys what $1,029.13 bought at the start.
### Common mistakes
Quoting only nominal returns. Treating one year's inflation as permanent. Forgetting that cash earning less than inflation loses purchasing power.
### Resources
[Federal Reserve: what is inflation](https://www.federalreserve.gov/faqs/economy_14419.htm) · [Investor.gov: real return](https://www.investor.gov/introduction-investing/investing-basics/glossary/real-return) · U.S. Bureau of Labor Statistics CPI page, https://www.bls.gov/cpi/ (blocked an automated check; open it by hand)
### Assignment
Take a nominal return of 2%, 6% and 10% and inflation of 3%. Compute each real return exactly and by subtraction. Note where the gap is largest.
### Quiz
1. Hypothetical: 8% nominal return, 5% inflation. Real return, to one decimal place? A) 3.0% B) 2.9% C) 13.0% D) 2.5%
2. What does the CPI track? A) Stock prices B) Price changes of a basket of consumer goods and services C) Interest rates D) Wages only
3. A 2% nominal return with 3% inflation gives a real return that is: A) Positive B) Zero C) Negative D) Equal to 5%
### Answers
1. B — 1.08 ÷ 1.05 − 1 = 2.857%, about 2.9%.
2. B — CPI follows a basket of consumer prices.
3. C — 1.02 ÷ 1.03 − 1 = −0.97%.
### Mastery checkpoint
Convert any nominal return and inflation rate you choose into a real return and explain the gap between exact and subtracted answers.
### Limitations
Your own inflation depends on what you buy. CPI is an average.

## Lesson 23 — Fees compound too
### Objective and prerequisites
Show how small recurring costs change long-run results. Prerequisites: Lessons 21 and 22.
### Explanation and vocabulary
Costs include expense ratios, commissions, bid-ask spreads and advisory fees. Fees are often quoted in basis points: one basis point (bp) is one hundredth of a percentage point, so 1 bp = 0.01% and 25 bp = 0.25%. A yearly percentage fee lowers the rate that compounds: a 5% gross return with a 1% fee compounds at about 4%.
### Worked example
Hypothetical: $1,000 for 30 years. At 5%: $4,321.94. At 4% net of a 1% fee: 1.04^30 = 3.2434, so $3,243.40. The fee takes $1,078.54, about 25% of the end value, though it looks like "1%".
### Common mistakes
Reading 1% as 1% of the result. Ignoring trading costs for strategies that trade often. Comparing gross returns of products with different fees.
### Resources
[Investor.gov: understanding fees](https://www.investor.gov/introduction-investing/getting-started/understanding-fees)
### Assignment
Compare $1,000 over 10 years at 5% gross with fees of 0%, 0.5% and 1%. Show the end value and the dollar cost of each fee.
### Quiz
1. Hypothetical: 5% gross, 0.5% fee, 10 years, $1,000. End value? A) $1,628.89 B) $1,552.97 C) $1,500.00 D) $1,477.46
2. Why is a "small" 1% yearly fee costly over 30 years? A) It is charged once B) It lowers the compounding rate every year C) It only applies in bad years D) It is refunded
3. Do percentage fees apply when the return is negative? A) Never B) Yes, they still reduce the balance C) Only for stocks D) Only after year 10
### Answers
1. B — 1.045^10 = 1.5530, so $1,552.97; the fee cost $75.92 versus $1,628.89.
2. B — It reduces the rate that compounds each year.
3. B — A fee charged on the balance applies in down years too.
### Mastery checkpoint
Pick any two products and compute, with stated assumptions, how much of the end value fees take over 20 years.
### Limitations
Fee structures vary. Check each product's own documents.

## Lesson 24 — Commodities, forex, crypto and mining
### Objective and prerequisites
Say what you actually hold, and what moves the price, in four markets. Prerequisite: Lesson 2.
### Explanation and vocabulary
Commodities are raw goods such as metals, energy and grains. Most traders hold futures or funds, not the physical goods. Forex is currencies traded in pairs: EUR/USD = 1.0800 means 1 euro costs 1.0800 US dollars, and it trades over the counter, not on one exchange. Crypto assets are tokens recorded on a shared ledger; Bitcoin's design paper describes a peer-to-peer system secured by proof-of-work. "Mining" means two different things: running computers to add blocks and earn new coins and fees, or owning shares of a company that digs metals or minerals out of the ground. A mining company's share price is not the metal price.
### Worked example
Hypothetical forex: 10,000 euros at 1.0800 is $10,800. If EUR/USD rises 1% to 1.0908, it is $10,908, a $108 change. Hypothetical miner: gold at $2,000 with production cost of $1,500 leaves $500 per ounce. If gold rises 10% to $2,200 and cost stays at $1,500, the margin is $700, up 40%. The share price can move more than gold, in both directions.
### Common mistakes
Assuming a fund holds the physical good. Ignoring that crypto exchanges and wallets carry custody risk. Treating a mining stock as a gold or Bitcoin price proxy.
### Resources
[Investor.gov: commodities](https://www.investor.gov/introduction-investing/investing-basics/investment-products/commodities) · [BIS triennial survey of foreign exchange markets](https://www.bis.org/statistics/rpfx22.htm) · [CFTC: Bitcoin basics](https://www.cftc.gov/sites/default/files/2019-12/oceo_bitcoinbasics0218.pdf) · [Bitcoin design paper](https://bitcoin.org/bitcoin.pdf)
### Assignment
For one example in each market, write what you would own, who holds it for you, and one way the price could fall without the underlying thing changing.
### Quiz
1. EUR/USD moves from 1.0800 to 1.0908 (+1%). What is 10,000 euros worth now? A) $10,800 B) $10,908 C) $10,000 D) $11,080
2. In the miner example, gold rises 10% and costs stay fixed. The per-ounce margin changes by: A) 10% B) 40% C) 0% D) 4%
3. Which statement is correct? A) A mining stock is the same as owning gold B) "Mining" can mean computing for a blockchain or digging for minerals C) Forex trades on one central exchange D) Commodity funds always hold the physical good
### Answers
1. B — 10,000 × 1.0908 = $10,908.
2. B — The margin goes from $500 to $700, a 40% rise, while gold rose 10%.
3. B — The word covers both a blockchain activity and an extraction business.
### Mastery checkpoint
Explain the difference between owning an asset and owning exposure to its price, using one example from this lesson.
### Limitations
Contract sizes, trading hours and custody rules differ by product and venue. Read the product's own documents.

## Lesson 25 — Investing versus trading
### Objective and prerequisites
Separate investing from trading by horizon, activity and cost, and compute how costs scale with activity. Prerequisites: Lessons 21 to 23.
### Explanation and vocabulary
Investing usually means holding assets for years to earn their returns. Trading means buying and selling over shorter periods to profit from price changes. The difference is not good versus bad, but how often you act and what each action costs. Regulators warn that day trading is risky and that many people lose money doing it.
### Worked example
Hypothetical: each round trip (buy then sell) costs 0.1% in spread and fees. One round trip a day for 252 trading days leaves 0.999^252 = 0.777 of the account before any gains or losses, a drag of about 22% a year. One purchase held for the year costs 0.1% once.
### Common mistakes
Judging a style by its best month. Ignoring costs because each trade looks cheap. Calling a method "investing" after trading it daily.
### Resources
[Investor.gov: day trading](https://www.investor.gov/introduction-investing/investing-basics/glossary/day-trading) · [FINRA: day trading](https://www.finra.org/investors/investing/investment-products/stocks/day-trading)
### Assignment
Pick a cost per round trip and a number of trades per year. Compute the yearly drag and the extra gross return needed just to break even.
### Quiz
1. Hypothetical: 0.1% per round trip, 3 round trips in a year. Total cost drag, to one decimal place? A) 0.1% B) 0.3% C) 3.0% D) 30%
2. What mainly separates investing from trading in this lesson? A) Intelligence B) How often you act and what each action costs C) The asset D) The broker
3. Daily round trips at 0.1% each leave about what fraction of the account over 252 days, before gains or losses? A) 0.999 B) 0.95 C) 0.78 D) 0.25
### Answers
1. B — 1 − 0.999³ = 0.2997%, about 0.3%.
2. B — Frequency and cost per action.
3. C — 0.999^252 = 0.777.
### Mastery checkpoint
Describe a real decision you could make as an investor and the same one as a trader, and compare the yearly cost of each.
### Limitations
Costs vary widely by product and broker. The 0.1% is an illustration, not a quote.

## Lesson 26 — Returns, probability and expected value
### Objective and prerequisites
Compute simple and log returns, expected value and variance of a bet, and chains of independent events. Prerequisite: Lesson 21.
### Explanation and vocabulary
Simple return = P1 ÷ P0 − 1, where P0 is the starting price and P1 the ending price. Log return = ln(P1 ÷ P0), a version of the same change that adds up across periods (ln is the natural logarithm key on a calculator; you can use simple returns throughout). Gains and losses compound by multiplication: a 20% fall needs a 25% rise to recover. Expected value (EV) is the probability-weighted average outcome. Variance measures how spread out the outcomes are: the average of the squared gaps from EV (equal to E[X²] − EV², where E[X²] is the probability-weighted average of the squared outcomes). The standard deviation is its square root, in the same units as the outcomes. For independent events, probabilities multiply.
### Worked example
Hypothetical: a bet wins $100 with probability 0.6 and loses $100 with probability 0.4. EV = 0.6 × 100 − 0.4 × 100 = +$20. E[X²] = 10,000, so variance = 10,000 − 400 = 9,600 and standard deviation = $97.98. The chance of five losses in a row is 0.4^5 = 1.02%, which still happens about once in a hundred runs of five.
### Common mistakes
Adding percentages across periods instead of multiplying. Reading a positive EV as a promise of winning each time. Treating events as independent when they are not.
### Resources
[NIST e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/) · [Python statistics module](https://docs.python.org/3/library/statistics.html)
### Assignment
Compute the simple and log returns for three hypothetical price moves, then the EV and standard deviation of a bet of your own design.
### Quiz
1. A price falls 20% and then rises 25%. Net change? A) +5% B) 0% C) −5% D) +25%
2. A bet pays +$150 with probability 0.5 and −$100 with probability 0.5. EV? A) $0 B) +$25 C) +$50 D) −$25
3. Independent event with a 0.4 chance, five times in a row. Probability? A) 2.0% B) 0.4% C) 1.0% D) 20%
### Answers
1. B — 0.8 × 1.25 = 1.00.
2. B — 0.5 × 150 − 0.5 × 100 = +$25.
3. C — 0.4^5 = 0.01024, about 1.0%.
### Mastery checkpoint
Show, with numbers, why a series of +10% and −10% moves leaves you below where you started.
### Limitations
Real returns are not independent or identically distributed. This lesson shows the arithmetic before those complications.

## Lesson 27 — Python first steps
### Objective and prerequisites
Run and edit small Python programs. Prerequisite: Lesson 21. No setup: the code runs in your browser using the Python standard library.
### Explanation and vocabulary
A variable names a value. A `for` loop repeats a step. A function packages a calculation. `print` shows a result. Indentation is part of the syntax. f-strings such as `f"{x:.2f}"` format numbers.
### Worked example
Run this. It repeats the compound-growth step from Lesson 21 five times.
```python
# exercise
balance = 1000.0
rate = 0.05
for year in range(1, 6):
    balance = balance * (1 + rate)
    print(f"Year {year}: {balance:.2f}")
```
Now package the formula as a function and check it against Lesson 21.
```python
# exercise
def future_value(pv, rate, years):
    return pv * (1 + rate) ** years

print(round(future_value(1000, 0.05, 10), 2))
```
### Common mistakes
Wrong indentation. Using `^` for powers (Python uses `**`). Forgetting `print` shows only what you ask for.
### Resources
[Python tutorial](https://docs.python.org/3/tutorial/index.html)
### Assignment
Change the rate and the number of years. Then write a function that returns the number of years to double a balance by looping until it does.
### Quiz
1. Which operator raises a number to a power in Python? A) ^ B) ** C) // D) %
2. What does `range(1, 6)` produce? A) 1 to 6 B) 1 to 5 C) 0 to 5 D) 6 numbers
3. What does `f"{x:.2f}"` do? A) Prints x twice B) Formats x with two decimals C) Rounds x down D) Converts x to text without changing it
### Answers
1. B — `**` is exponentiation; `^` is bitwise XOR.
2. B — The end value is not included.
3. B — It formats the number with two decimals.
### Mastery checkpoint
Run both exercises, then change one thing in each and predict the output before you press Run.
### Limitations
Only the Python standard library is available here, with a time limit per run. Nothing you type is sent anywhere.

## Lesson 28 — From prices to returns in Python
### Objective and prerequisites
Turn a list of prices into returns, summary statistics and a drawdown. Prerequisites: Lessons 26, 27 and 44 (lists and dictionaries).
### Explanation and vocabulary
Returns come from prices: each day's return is today's close ÷ yesterday's close − 1. The `statistics` module gives the mean and standard deviation. Drawdown is the fall from the highest value so far; the maximum drawdown is the worst such fall.
### Worked example
The closes below are hypothetical.
```python
# exercise
import statistics
closes = [100.0, 102.0, 101.0, 105.0, 103.0]
returns = [closes[i] / closes[i - 1] - 1 for i in range(1, len(closes))]
print([round(r, 4) for r in returns])
print("mean", round(statistics.mean(returns), 4))
print("stdev", round(statistics.stdev(returns), 4))
```
Now the maximum drawdown of the same series.
```python
# exercise
closes = [100.0, 102.0, 101.0, 105.0, 103.0]
peak = closes[0]
worst = 0.0
for c in closes:
    peak = max(peak, c)
    worst = min(worst, c / peak - 1)
print("max drawdown", round(worst, 4))
```
Finally, read prices from CSV text, the way a data file would arrive.
```python
# exercise
import csv, io
text = "date,close\n2025-01-02,100.0\n2025-01-03,102.0\n2025-01-06,101.0\n"
rows = list(csv.DictReader(io.StringIO(text)))
closes = [float(r["close"]) for r in rows]
print(rows[0]["date"], closes)
```
### Common mistakes
Dividing in the wrong order. Mixing dates and closes after sorting one of them. Using a sample standard deviation (`stdev`) when you meant the population one (`pstdev`).
### Resources
[Python statistics module](https://docs.python.org/3/library/statistics.html) · [Python csv module](https://docs.python.org/3/library/csv.html)
### Assignment
Edit the closes and the text so they hold ten prices of your own invention. Report the mean daily return, the standard deviation and the maximum drawdown, and say what could make them misleading.
### Quiz
1. How is a daily return computed from closes? A) today − yesterday B) today ÷ yesterday − 1 C) yesterday ÷ today D) today × yesterday
2. What is maximum drawdown? A) The largest daily gain B) The worst fall from a prior peak C) The average loss D) The number of losing days
3. Which module gives mean and standard deviation? A) csv B) statistics C) io D) math only
### Answers
1. B — Return = today ÷ yesterday − 1.
2. B — It is the largest peak-to-trough fall.
3. B — `statistics.mean` and `statistics.stdev`.
### Mastery checkpoint
Take any short list of prices and compute returns, mean, standard deviation and maximum drawdown with your own code.
### Limitations
Five prices say almost nothing about a strategy. This lesson is about the mechanics.

## Lesson 29 — Capstone: pre-register a test
### Objective and prerequisites
Write down a testable idea, its rules and its success criteria before running it, then run it once and report honestly. Prerequisites: Lessons 8 and 28 and use of the Backtest lab.
### Explanation and vocabulary
A pre-registration fixes the question, data, rules, costs and pass mark before you see results, so you cannot adjust them to fit. A backtest shows what a rule would have done on past data. It does not show that the rule will work, only that it did or did not on that data.
### Worked example
Hypothetical plan: "Does a 50-day versus 200-day moving-average crossover on SPY daily data, with 0.1% cost per trade, beat buy-and-hold on net return and maximum drawdown over the held-out last 30% of the data?" Rules, data source and the 70/30 split are written down first. The run happens once. The report states the result and which of the pass marks it met, even if it failed.
### Common mistakes
Changing the rule after seeing the result. Trying many rules and reporting the best. Leaving out costs. Claiming the result proves anything about the future.
### Resources
[Center for Open Science: preregistration](https://www.cos.io/initiatives/prereg)
### Assignment
Write a one-page pre-registration: question, data source and dates, rules, costs, train and held-out split, and the pass mark. Run it once in the Backtest lab. Write a half-page report that includes a "what this does not prove" paragraph.
### Quiz
1. When should the pass mark be written? A) After seeing results B) Before running the test C) Never D) Only if the result is good
2. What does a backtest on one data set prove? A) The rule will work live B) What the rule did on that data C) Nothing at all D) That costs do not matter
3. You try ten rules and report the best. What is the problem? A) None B) The best looks better than it should because you picked it after seeing results C) Ten is too few D) Costs are missing only
### Answers
1. B — Before, so it cannot be bent to fit.
2. B — Only what it did on that data.
3. B — Selecting the best of many after the fact overstates the result.
### Mastery checkpoint
Submit the pre-registration and the report, and name one way a different data period could change the result.
### Limitations
A passed test is one piece of evidence. This course does not promise any strategy will make money.
