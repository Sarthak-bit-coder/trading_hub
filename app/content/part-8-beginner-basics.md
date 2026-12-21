# Trading Research Academy — Part 8 (DRAFT)
Beginner basics added after a first-time-learner review: what a stock and a broker are, how to spread risk, Python lists and dictionaries, short selling, the normal curve, forex, futures, options, personal-finance order of operations, and reading a quote and spotting stock scams. DRAFT: written for review, not yet checked by the course owner. All price and return examples are hypothetical. Source links point to Investor.gov, FINRA, CFTC and Python.org pages. Most Investor.gov and FINRA links are used elsewhere in this course; the others were not opened while writing this part, so check them before you rely on them.

## Lesson 42 — What a stock, a broker and an account are
### Objective and prerequisites
Say in plain words what a share of stock is, what a broker does, what the main account types are, and read three basic numbers: market value, earnings per share and the price-to-earnings ratio. Prerequisites: Lessons 21 to 23. Nothing else: this is the first lesson on markets.
### Explanation and vocabulary
A company can raise money by selling small pieces of ownership called shares or stock. If you own a share, you own a tiny slice of the company. You do not own its buildings or decide what it does day to day. A stock exchange is a marketplace where buyers and sellers agree on a price. You cannot walk onto an exchange yourself. A broker is a licensed firm that takes your order and sends it to the market for you. You open an account with a broker, fund it with money from your bank, and place orders through its app or website.
A cash account lets you spend only the money you have deposited. A margin account lets you borrow from the broker, which raises risk (Lesson 1, later in the course, explains how). A retirement account (in the United States, an IRA or a 401(k)) is a special account with tax rules; Lessons 19 and 50 come back to it.
Three numbers you will see everywhere. Market capitalisation (market cap) is the share price times the number of shares: what the market says the whole company is worth. Earnings per share (EPS) is the company's yearly profit divided by its number of shares. The price-to-earnings ratio (P/E) is the share price divided by EPS: how many dollars investors pay for one dollar of yearly profit.
Why prices move: a price is only the most recent deal between a buyer and a seller. If more people want to buy than sell at the current price, the price rises until sellers agree. News about profits, interest rates or the economy changes what buyers and sellers think a share is worth.
### Worked example
Hypothetical company ABC has 10,000,000 shares and the price is $25.00. Market cap = 10,000,000 × $25.00 = $250,000,000. Its yearly profit is $20,000,000, so EPS = $20,000,000 ÷ 10,000,000 = $2.00 and P/E = $25.00 ÷ $2.00 = 12.5. If profit doubles to $4.00 per share and the price stays at $25.00, P/E falls to 6.25. A low P/E is not automatically a bargain: investors may expect profit to fall.
If you deposit $1,000 in a cash account and buy 10 shares at $25.00, you pay $250.00 and keep $750.00 in cash. You own 10 of the 10,000,000 shares, which is 0.0001% of ABC.
### Common mistakes
Thinking a share price alone tells you whether a company is big or cheap (a $500 share of a small company can be worth less than a $20 share of a large one: compare market cap). Thinking a broker guarantees your profit or protects you from losses. Confusing the broker with the exchange. Buying with borrowed money before you understand how margin works (Lesson 1).
### Resources
[Investor.gov: stocks](https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks) · [Investor.gov: how stock markets work](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work)
### Assignment
Pick a company you know. Look up its share price and number of shares outstanding on any public finance page, compute its market cap, and write one sentence about what you can and cannot learn from that number.
### Quiz
1. Hypothetical: a company has 4,000,000 shares at $30.00. What is its market cap? A) $120,000 B) $12,000,000 C) $120,000,000 D) $34,000,000
2. What does a broker do? A) Sets share prices B) Guarantees profits C) Takes your orders to the market D) Owns the company
3. A share price is $60.00 and EPS is $3.00. What is the P/E? A) 180 B) 20 C) 57 D) 0.05
4. In a cash account, what is the most you can spend? A) Twice your deposit B) What you have deposited C) Whatever the broker lends D) Nothing
### Answers
1. C — 4,000,000 × $30.00 = $120,000,000.
2. C — A broker routes your orders; it does not set prices, guarantee anything or own the company.
3. B — $60.00 ÷ $3.00 = 20.
4. B — A cash account does not lend you money.
### Mastery checkpoint
Without notes, explain to someone else the difference between a share, a broker and an exchange, then compute the market cap and P/E of the hypothetical company in the worked example using different numbers.
### Limitations
P/E and market cap are snapshots and say nothing about the future. This lesson does not tell you what to buy.

## Lesson 43 — Diversification, risk and how much you can stand to lose
### Objective and prerequisites
Explain why spreading money across several investments changes risk, compute a simple mixed-portfolio result, and describe your own risk tolerance in words. Prerequisites: Lessons 34 and 42.
### Explanation and vocabulary
Risk here means the range of outcomes, including bad ones, not a single number. Concentration means having most of your money in one investment. Diversification means holding several investments that do not all move the same way. It reduces the damage if one fails, but it does not remove risk: in a broad fall, most stocks fall together. Asset allocation is the split of your money between types of investment, for example stocks and bonds. Risk tolerance is how large a fall you can live through without selling in a panic and without harming your plans. Time horizon is how long until you need the money; money needed next year should take less risk than money needed in 30 years.
Past returns do not predict future returns. A mix that fell less in one past year may not behave the same way again.
### Worked example
Hypothetical: you have $10,000. Case A: all of it in one stock that falls 50%. You are left with $5,000, a loss of $5,000. Case B: $1,000 in each of 10 different stocks, and the same one stock falls 50% while the other nine stay flat. The loss is $500, which is 5% of the total.
Now an allocation example. $10,000 split 60% stocks and 40% bonds. In a bad year, stocks fall 20% and bonds rise 2%. Stocks: $6,000 × 0.80 = $4,800. Bonds: $4,000 × 1.02 = $4,080. Total $8,880, a fall of 11.2%. If all $10,000 had been in stocks it would be $8,000, a fall of 20%. The mix fell less in this made-up year; in a year when stocks rose 20% and bonds rose 2%, the mix would give $7,200 + $4,080 = $11,280 (+12.8%) against +20% for all stocks. Less risk also means less upside.
### Common mistakes
Believing "diversified" means "cannot fall". Owning ten stocks in the same industry and calling it diversified. Choosing an allocation from last year's winner. Setting a risk level you only believe in calm markets: ask yourself what you would do after a 30% fall.
### Resources
[Investor.gov: diversification](https://www.investor.gov/introduction-investing/investing-basics/glossary/diversification) · [Investor.gov: asset allocation](https://www.investor.gov/introduction-investing/getting-started/asset-allocation) · [Investor.gov: risk](https://www.investor.gov/introduction-investing/investing-basics/glossary/risk)
### Assignment
Write down: the largest fall (in percent and in dollars) of an investment you could sit through without selling, and the date you will need the money. Then compute what a 60/40 and a 100/0 stock-and-bond split would be worth after your fall, using the arithmetic in the worked example.
### Quiz
1. Hypothetical: $2,000 in one stock that falls 40%. What do you have left? A) $800 B) $1,200 C) $1,600 D) $400
2. What does diversification do? A) Guarantees no loss B) Spreads the damage if one investment fails C) Raises returns for certain D) Removes all market risk
3. Which portfolio is best diversified? A) Five airline stocks B) Ten tech stocks C) A mix of stocks, bonds and different industries D) One large company
4. You need the money in 6 months. Which fits best? A) Mostly stocks B) A low-risk place with small price swings C) A single volatile asset D) Borrowed money
### Answers
1. B — $2,000 × 0.60 = $1,200.
2. B — Diversification spreads the damage; it does not guarantee a gain or remove market-wide risk.
3. C — Different types and industries do not all fall for the same reason.
4. B — A short horizon leaves no time to recover from a fall.
### Mastery checkpoint
Describe your own risk tolerance in two sentences without using the word "comfortable", then show the dollar result of a 25% fall on a $10,000 portfolio that is 70% stocks and 30% cash.
### Limitations
This lesson is education, not personal advice. It does not know your goals or situation, and it does not tell you any particular split to choose.

## Lesson 44 — Python lists, dictionaries and loops
### Objective and prerequisites
Store a series of prices in a list, look things up in a dictionary, and loop over both. Prerequisite: Lesson 27. No setup: the code runs in your browser using the Python standard library.
### Explanation and vocabulary
A list holds values in order: `prices = [100.0, 102.0, 101.0]`. Counting starts at zero, so `prices[0]` is the first value and `prices[-1]` is the last. A slice such as `prices[1:3]` takes items 1 and 2 (the end is not included). `len(prices)` is the number of items and `prices.append(x)` adds one at the end. A dictionary holds pairs of a key and a value: `closes = {"2025-01-02": 100.0}`. You look a value up by its key: `closes["2025-01-02"]`. A `for` loop over a list visits each item; a `for` loop over a dictionary visits each key. Lesson 28 uses these ideas to turn prices into returns.
### Worked example
Run this. It builds a list of closing prices, reads parts of it and averages it.
```python
# exercise
prices = [100.0, 102.0, 101.0, 105.0]
print(len(prices), prices[0], prices[-1], prices[1:3])
prices.append(103.0)
print(prices)
total = 0
for p in prices:
    total += p
print("average", round(total / len(prices), 2))
```
Now store prices by date in a dictionary and loop over it.
```python
# exercise
closes = {"2025-01-02": 100.0, "2025-01-03": 102.0}
closes["2025-01-06"] = 101.0
for day in closes:
    print(day, closes[day])
print(sorted(closes)[0], len(closes))
```
### Common mistakes
Counting from 1 instead of 0. Expecting `prices[1:3]` to include item 3. Reading a key that is not in the dictionary (Python stops with a `KeyError`). Changing a list while looping over it.
### Resources
[Python tutorial: lists](https://docs.python.org/3/tutorial/introduction.html#lists) · [Python tutorial: dictionaries](https://docs.python.org/3/tutorial/datastructures.html#dictionaries)
### Assignment
Make a list of five closing prices of your own. Print the first, the last and the average, then compute the percentage change from the first to the last.
### Quiz
1. What does `prices[0]` give for `[100.0, 102.0, 101.0]`? A) 102.0 B) 100.0 C) 101.0 D) An error
2. What does `prices[1:3]` give for `[10, 20, 30, 40]`? A) [10, 20, 30] B) [20, 30] C) [20, 30, 40] D) [30, 40]
3. In `closes = {"a": 1}`, what is `closes["a"]`? A) "a" B) 1 C) {"a": 1} D) An error
4. What does `len([5, 6, 7])` give? A) 2 B) 3 C) 7 D) 18
### Answers
1. B — Counting starts at zero, so item 0 is the first.
2. B — Items 1 and 2; the end index is not included.
3. B — The dictionary maps the key "a" to the value 1.
4. B — The list has three items.
### Mastery checkpoint
Run both exercises, then change the prices and predict the average and the printed slice before you press Run.
### Limitations
Only the Python standard library is available here, with a time limit per run. Nothing you type is sent anywhere.

## Lesson 45 — Short selling and settlement
### Objective and prerequisites
Explain short selling, compute the profit or loss on a short trade, and say when a trade is settled. Prerequisites: Lessons 3 and 42.
### Explanation and vocabulary
Buying a share first is going long: you gain if the price rises. Short selling is the reverse. You borrow shares from your broker, sell them now, and later buy shares back (cover) to return them. You gain if the price falls and lose if it rises. Shorting needs a margin account (Lesson 1) and usually costs a borrowing fee. On a long position the most you can lose is what you paid. On a short position your loss has no fixed upper limit, because a price can keep rising. A short squeeze happens when a price rises quickly and short sellers buying back to limit their losses push it higher still.
Settlement is the point at which the shares and the money actually change hands. In the United States, most stock trades settle one business day after the trade ("T+1"). A trade on Monday settles on Tuesday.
### Worked example
Hypothetical: you short 100 shares at $50.00, receiving $5,000. Case A: the price falls to $40.00 and you buy back for $4,000. Profit = ($50.00 − $40.00) × 100 = $1,000, minus any borrowing fee. Case B: the price rises to $70.00 and you buy back for $7,000. Loss = ($70.00 − $50.00) × 100 = $2,000. Case C: the price rises to $150.00. Loss = ($150.00 − $50.00) × 100 = $10,000, twice what the position was worth when you opened it. Compare buying 100 shares at $50.00: the most you can lose is $5,000.
### Common mistakes
Thinking a short loss is limited to what you invested. Ignoring borrowing fees and margin calls. Shorting a thinly traded stock. Forgetting settlement dates when moving money.
### Resources
[FINRA: purchasing on margin](https://www.finra.org/investors/investing/investment-products/stocks/purchasing-on-margin) · [Investor.gov: types of orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders)
### Assignment
Compute the profit or loss of a short at $80.00 that you cover at $65.00 and again at $100.00, each for 50 shares, ignoring fees. Say which of the two results surprised you.
### Quiz
1. Hypothetical: you short 10 shares at $20.00 and cover at $15.00. What is the profit before fees? A) $50 B) $5 C) $150 D) $200
2. What is the largest possible loss on a short position? A) What you were paid B) The margin you posted C) There is no fixed upper limit D) 100%
3. A stock trade is made on Monday. In the U.S., when does it normally settle? A) The same day B) Tuesday C) Friday D) Two weeks later
4. Hypothetical: you short 100 shares at $30.00 and cover at $36.00. What is the result before fees? A) +$600 B) −$600 C) +$6 D) −$6
### Answers
1. A — ($20.00 − $15.00) × 10 = $50.
2. C — A price can rise without a fixed limit.
3. B — T+1 means one business day after the trade.
4. B — ($30.00 − $36.00) × 100 = −$600; the price rose, so the short lost.
### Mastery checkpoint
Explain, in your own words, why a short seller can lose more than the value of the position, and show it with a made-up price path.
### Limitations
Rules for margin, borrowing and settlement change and differ by country and broker. This lesson is general education, not advice, and it does not suggest you short anything.

## Lesson 46 — The normal curve: averages, spread and surprises
### Objective and prerequisites
Read a mean and a standard deviation, use the 68-95-99.7 rule and a z-score, and say why real market returns have more extreme days than the normal curve predicts. Prerequisite: Lesson 26 (returns, expected value and variance). No Python needed.
### Explanation and vocabulary
The mean is the average. The standard deviation (sd) says how far values typically sit from the mean; it is the square root of the variance from Lesson 26. A distribution shows how often each value occurs. The normal distribution is the bell-shaped one: most values are near the mean and far-away values are rare. For a normal distribution, about 68% of values fall within 1 sd of the mean, about 95% within 2 sd and about 99.7% within 3 sd.
A z-score says how many standard deviations a value is from the mean: z = (value − mean) ÷ sd. A z-score of 2 or more happens on roughly 1 day in 20; beyond 3 it should be very rare.
Real returns are not exactly normal. Extreme days happen far more often than the bell curve says. This is called fat tails: the ends of the distribution hold more weight than the normal curve gives them. Treat a normal model as a rough guide for ordinary days and not as a limit on how bad a day can be.
### Worked example
Hypothetical daily returns have a mean of 0.05% and an sd of 1.00%. About 68% of days fall between −0.95% and +1.05% (mean ± 1 sd). About 95% fall between −1.95% and +2.05%. About 99.7% fall between −2.95% and +3.05%.
With 252 trading days in a year: about 5% of days (4.6% exactly, rounded) fall outside ±2 sd: 252 × 0.05 = 12.6, so around 13 days a year. 0.3% outside ±3 sd is about 252 × 0.003 = 0.76, less than one day a year.
A day with a return of −2.95% has z = (−2.95% − 0.05%) ÷ 1.00% = −3.0. Under the normal model such a day is rare. Now the real world: on 19 October 1987 the S&P 500 fell roughly 20% in one day. With an sd near 1%, that is about 20 standard deviations, which the normal curve says should essentially never happen. This is why risk limits (Lesson 4) must not rest on a bell curve alone.
### Common mistakes
Treating "within 2 sd" as "safe". Using the 68-95-99.7 rule on data that is not roughly bell-shaped. Mixing percent and decimal units when computing a z-score. Believing a model that says an event is almost impossible.
### Resources
[Investor.gov: standard deviation](https://www.investor.gov/introduction-investing/investing-basics/glossary/standard-deviation) · [Investor.gov: risk](https://www.investor.gov/introduction-investing/investing-basics/glossary/risk)
### Assignment
Take the hypothetical mean 0.05% and sd 1.00%. Write the range that holds about 95% of days. Then find the z-score of a +4% day and say, in one sentence, why a trader should not rely on the normal curve for that day.
### Quiz
1. For roughly normal data, about what share of values fall within 1 sd of the mean? A) 50% B) 68% C) 95% D) 99.7%
2. Mean 0.05% and sd 1.00%. What is the z-score of a −2.95% day? A) −2.9 B) −3.0 C) 3.0 D) −0.03
3. About how many days a year fall outside ±2 sd when there are 252 trading days and 5% are outside? A) 1 B) 13 C) 50 D) 126
4. Why is a normal model risky for market returns? A) Returns are always smaller than predicted B) Extreme days happen more often than the bell curve says C) The mean is always zero D) Standard deviation cannot be computed
### Answers
1. B — About 68% fall within 1 sd.
2. B — (−2.95 − 0.05) ÷ 1.00 = −3.0.
3. B — 252 × 0.05 = 12.6, about 13 days.
4. B — Fat tails: extreme days are more common than the normal curve predicts.
### Mastery checkpoint
Explain to someone else what a standard deviation of 1% means for a daily return, compute the 95% range for your own made-up mean and sd, and say why the 1987 day breaks the model.
### Limitations
The 68-95-99.7 rule is exact only for a true normal distribution. Real returns are not normal, and past volatility does not fix future volatility.

## Lesson 47 — Forex basics: pairs, pips, lots and leverage
### Objective and prerequisites
Read a currency quote, count pips, work out the profit on a small forex trade, and see how leverage and the spread change the result. Prerequisites: Lessons 1, 3 and 24.
### Explanation and vocabulary
Forex (FX, the foreign exchange market) is where one currency is exchanged for another. Currencies trade in pairs. In EUR/USD the first currency, EUR, is the base currency and the second, USD, is the quote currency. A price of 1.1000 means 1 euro costs 1.1000 US dollars. Buying the pair means buying euros and paying dollars; you gain if the euro rises against the dollar.
A pip is the usual smallest quoted move. For most pairs it is 0.0001, so a move from 1.1000 to 1.1050 is 50 pips. A lot is a standard trade size: a standard lot is 100,000 units of the base currency, a mini lot is 10,000 and a micro lot is 1,000. For EUR/USD the pip value, in dollars, is the lot size times 0.0001: $10 for a standard lot, $1 for a mini lot, $0.10 for a micro lot.
Quotes have a bid (where you can sell) and an ask (where you can buy). The gap is the spread and is a cost every time you trade; Lesson 3 explains the bid and ask. Leverage lets you control a position larger than your deposit; Lesson 1 explains why it raises risk in both directions. Rules limit leverage differently in each country; in the United States, retail leverage on major pairs is capped at 50 to 1, and check your broker for its own limit. Forex trades around the clock on weekdays. Holding a position overnight can also earn or cost interest, based on the difference between the two currencies' interest rates (called carry or rollover).
### Worked example
Hypothetical: EUR/USD is quoted bid 1.1000 and ask 1.1002. You buy 1 mini lot (10,000 EUR) at the ask, 1.1002, which costs $11,002 of exposure. The spread is 2 pips (1.1002 − 1.1000), so the cost to enter is 2 pips × $1 per pip = $2.
The pair rises and the bid becomes 1.1052. You sell at the bid. Your move is 1.1052 − 1.1002 = 0.0050, which is 50 pips. Profit = 50 pips × $1 = $50 (this is the 10,000 units × 0.0050 = $50, before any overnight interest).
Leverage: with $2,000 in the account and 30 to 1 leverage (the EU and UK retail limit on major pairs; the U.S. limit is 50 to 1) you can control up to $60,000. A 1% adverse move on a $60,000 position loses $600, which is 30% of the $2,000 account. A 3.3% adverse move would lose about $2,000, the whole account, if no stop or margin rule closed the position first.
### Common mistakes
Counting a pip as 0.01 on pairs where it is 0.0001 (some pairs involving the yen use 0.01). Forgetting the spread when checking a small target. Using maximum leverage. Forgetting that a currency pair has two prices, so a "win" in one currency is a "loss" in the other.
### Resources
[CFTC: forex trading basics](https://www.cftc.gov/ConsumerProtection/EducationCenter/FraudAwarenessPrevention/ForeignCurrencyTrading/index.htm) · [FINRA: purchasing on margin](https://www.finra.org/investors/investing/investment-products/stocks/purchasing-on-margin)
### Assignment
Use a made-up quote of your own. Compute the spread in pips, the pip value of a mini lot, the profit of a 30-pip move, and the size of a 1% adverse move at 20 to 1 leverage as a share of the account.
### Quiz
1. In EUR/USD, which is the base currency? A) USD B) EUR C) Both D) Neither
2. EUR/USD rises from 1.1000 to 1.1040. How many pips is that? A) 4 B) 40 C) 400 D) 0.004
3. You hold 1 mini lot (10,000 EUR) of EUR/USD and it moves 40 pips in your favour. What is the profit before costs? A) $4 B) $40 C) $400 D) $4,000
4. With a $2,000 account and 30 to 1 leverage, how large a position can you control? A) $2,000 B) $30,000 C) $60,000 D) $600,000
5. Bid 1.1000, ask 1.1002: what is the spread? A) 0.2 pips B) 2 pips C) 20 pips D) 0.0002 pips
### Answers
1. B — The first currency in the pair is the base.
2. B — 0.0040 ÷ 0.0001 = 40 pips.
3. B — 40 pips × $1 per pip = $40.
4. C — $2,000 × 30 = $60,000.
5. B — 1.1002 − 1.1000 = 0.0002, which is 2 pips.
### Mastery checkpoint
Without notes, take a made-up pair and quote, and explain which currency you are buying, how many pips a move is, what it is worth in dollars for a mini lot, and how leverage changes the share of your account at risk.
### Limitations
Leverage limits, lot sizes and carry rules differ by country and broker, and quotes here are made up. This lesson is education, not advice, and it does not suggest you trade forex. Most leveraged retail forex accounts lose money.

## Lesson 48 — Futures basics: contracts, multipliers and daily settlement
### Objective and prerequisites
Say what a futures contract is, compute the value of a price move using the multiplier and tick size, and explain margin and daily mark-to-market. Prerequisites: Lessons 1, 2 and 3.
### Explanation and vocabulary
A futures contract is a standard agreement to buy or sell something at a set price on a set future date. The thing it refers to is the underlying, such as a stock index, oil or gold. Each contract has a multiplier: dollars gained or lost for each one-point move in the price. The tick is the smallest allowed price move, and the tick value is what one tick is worth in dollars. The notional value of a contract is the price times the multiplier. Lesson 2 shows how to read a product before you trade it.
You do not pay the notional value to open a futures position. You post margin, a deposit that backs the position (Lesson 1). Each day the exchange marks your position to the day's settlement price: gains are added to your account and losses are taken out. This is mark-to-market or daily settlement. If your account falls below the maintenance margin, you get a margin call and must add money or the position is closed.
Contracts expire. At expiry some settle in cash (the difference in price is paid) and some by physical delivery of the underlying; most traders close or roll their position, which means closing the near contract and opening the next one, before expiry. A long position gains when the price rises; a short position gains when it falls, with no need to borrow shares as in Lesson 45.
### Worked example
Hypothetical index future. Price 5,000 points, multiplier $50 per point, tick 0.25 points. Notional value = 5,000 × $50 = $250,000. One tick = 0.25 × $50 = $12.50. Suppose the initial margin is $12,500 (made up; the exchange and your broker set the real figure).
You buy 1 contract at 5,000. Day 1: the settlement price is 4,970, a fall of 30 points: 30 × $50 = $1,500 is taken from your account. Day 2: the settlement price is 5,020, a rise of 50 points from yesterday: +$2,500. After two days the price is 20 points above your entry, so you are up 20 × $50 = $1,000 in total ( −$1,500 + $2,500 ). A move of 20 points is only 0.4% of the price but 8% of the $12,500 margin ($1,000 ÷ $12,500 = 8%). Leverage works both ways.
### Common mistakes
Confusing margin with the cost of the contract. Forgetting the multiplier, so a move looks much smaller than it is. Holding a contract into expiry without knowing whether it settles in cash or by delivery. Using the notional value as the amount at risk without a plan for the loss.
### Resources
[CFTC: futures basics](https://www.cftc.gov/LearnAndProtect/EducationCenter/index.htm) · [FINRA: purchasing on margin](https://www.finra.org/investors/investing/investment-products/stocks/purchasing-on-margin)
### Assignment
Use a made-up futures price and multiplier of your own. Compute the notional value, the value of one tick, and the dollar result of a 10-point fall. Then say what share of a margin of your choosing that fall would use up.
### Quiz
1. A future has a multiplier of $50 per point. The price rises 12 points. What is the gain per contract? A) $12 B) $60 C) $600 D) $6,000
2. What is the notional value at price 4,000 with a $50 multiplier? A) $4,000 B) $50,000 C) $200,000 D) $2,000,000
3. What is margin on a futures contract? A) The full price of the contract B) A deposit that backs the position C) The fee paid to the exchange D) Interest earned on the position
4. What does mark-to-market mean? A) Gains and losses are added to or taken from your account each day B) You can only sell on Fridays C) The price never changes D) The contract is cash only
### Answers
1. C — 12 × $50 = $600.
2. C — 4,000 × $50 = $200,000.
3. B — Margin is a deposit, not the price.
4. A — The account is adjusted daily to the settlement price.
### Mastery checkpoint
Explain to someone else why a 0.4% price move can change a futures account by 8%, using the numbers in the worked example, and say what happens if the account falls below maintenance margin.
### Limitations
Margin amounts, multipliers, tick sizes and settlement rules differ by contract and change over time. Check the contract specification before any trade. This lesson is education, not advice.

## Lesson 49 — Options basics: calls, puts, premium and break-even
### Objective and prerequisites
Say what a call and a put are, compute profit and loss and break-even at expiry for a buyer, and explain why selling options can carry much larger risk. Prerequisites: Lessons 1, 3 and 42.
### Explanation and vocabulary
An option is a contract that gives its buyer the right, but not the obligation, to trade a stock at a fixed price. A call gives the right to buy; a put gives the right to sell. The fixed price is the strike. The option ends on its expiry date. The price paid for the option is the premium. In U.S. stock options one contract covers 100 shares, so the premium is quoted per share and you pay it times 100.
At expiry a call is worth the stock price minus the strike if that is positive, and zero otherwise. A put is worth the strike minus the stock price if that is positive, and zero otherwise. That value is the intrinsic value. Before expiry an option also has time value, which shrinks as expiry gets closer: this is time decay. The buyer can lose at most the premium. The seller (or writer) takes in the premium but is obliged to trade if the buyer chooses to; a seller of a call on a stock they do not own can lose without limit if the stock keeps rising, which is why selling options needs special approval and care.
### Worked example
Hypothetical stock at $50.00. You buy 1 call contract with strike $52.00 for a premium of $1.50 per share: cost = $1.50 × 100 = $150. Break-even at expiry = strike + premium = $53.50.
If the stock is $56.00 at expiry: value = ($56.00 − $52.00) × 100 = $400; profit = $400 − $150 = $250. If the stock is $53.50: value $150, profit $0. If the stock is $50.00 or any price at or below $52.00: the call is worthless and you lose the $150 premium, the most you can lose.
Now a put with strike $48.00 bought for $1.00 ($100 for 1 contract). Break-even = $48.00 − $1.00 = $47.00. If the stock falls to $40.00: value = ($48.00 − $40.00) × 100 = $800; profit = $800 − $100 = $700. If the stock stays above $48.00, you lose the $100.
The seller of the $52.00 call received $150. If the stock reaches $70.00, the seller owes ($70.00 − $52.00) × 100 = $1,800 and nets $1,800 − $150 = $1,650 loss, and the loss grows if the price keeps rising.
### Common mistakes
Forgetting the factor of 100. Ignoring the premium when working out break-even. Thinking a cheap option is a good deal: it is cheap because it usually expires worthless. Selling options for small, steady income without planning for the rare large loss.
### Resources
[Investor.gov: options](https://www.investor.gov/introduction-investing/investing-basics/investment-products/options) · [FINRA: options](https://www.finra.org/investors/investing/investment-products/options)
### Assignment
Using a made-up stock price, pick a call strike above it and a premium. Compute the cost of one contract, the break-even, and the profit or loss at three expiry prices. Then do the same for a put.
### Quiz
1. You buy one call with strike $52.00 for a $1.50 premium per share. What is the most you can lose? A) $1.50 B) $150 C) $5,200 D) Unlimited
2. What is the break-even at expiry for that call? A) $52.00 B) $50.50 C) $53.50 D) $150
3. A put has strike $48.00 and the stock ends at $40.00. What is its value per contract? A) $8 B) $80 C) $800 D) $4,800
4. Why can selling a call on a stock you do not own be very risky? A) The premium is too small B) The stock price can rise without a fixed limit C) You must pay tax twice D) The contract expires early
### Answers
1. B — The premium: $1.50 × 100 = $150.
2. C — $52.00 + $1.50 = $53.50.
3. C — ($48.00 − $40.00) × 100 = $800.
4. B — Your loss grows as the price rises, with no fixed cap.
### Mastery checkpoint
Without notes, draw the profit and loss of a bought call at expiry as a table of five stock prices, mark the break-even, and say why the buyer's loss is capped and the seller's is not.
### Limitations
This lesson covers options at expiry only. Real option prices also depend on volatility, time left and interest rates, and trading options requires broker approval. This is education, not advice, and it does not suggest you trade options.

## Lesson 50 — Before you invest: emergency fund, debt, accounts and dollar-cost averaging
### Objective and prerequisites
Decide what to sort out before investing, compare paying off debt with investing, say what deposit and brokerage protection does and does not cover, and compute the effect of investing a fixed amount on a schedule. Prerequisites: Lessons 21 to 23 and 42.
### Explanation and vocabulary
Investments can fall in value and cannot be counted on in a given month, so the order of money matters. A common guideline is first to build an emergency fund: cash set aside in a savings account for surprises such as job loss or repairs, often suggested at three to six months of essential expenses. Next, high-interest debt: the interest rate on a card balance is a certain cost, while an investment return is only a hope. Paying off a debt that charges 22% a year is like earning a sure 22%.
Money in a bank is protected differently from money at a broker. In the United States, FDIC insurance covers deposits at a bank up to a limit per depositor. SIPC protection covers customers of a brokerage if the firm fails, up to a limit, for missing cash and securities. Neither protects you from losing money because an investment's price fell.
Retirement accounts such as an IRA or a 401(k) give tax advantages in return for rules about when you can take the money out (Lesson 19). If an employer matches part of your 401(k) contribution, the match is extra pay you receive only if you contribute. Contribution limits and rules change every year, so read the current figures from the official source. A fractional share lets you buy part of one share, for example $50 of a share that costs $250.
Dollar-cost averaging (DCA) means investing the same dollar amount at regular intervals, whatever the price. You buy more shares when the price is low and fewer when it is high. It removes the need to guess a good day to buy; it does not guarantee a profit.
### Worked example
Hypothetical: monthly essential expenses are $2,000, so a three-to-six-month fund is $6,000 to $12,000.
Debt versus investing: you owe $1,000 on a card charging 22% a year. Not paying it costs about $220 a year in interest. A hypothetical 6% investment return on $1,000 would be $60, and only if it happens. Paying the debt first beats the investment on the numbers.
Dollar-cost averaging: invest $100 a month for four months at prices $10, $8, $10 and $12. Shares bought: 10 + 12.5 + 10 + 8.33 = 40.83 shares for $400. Your average cost is $400 ÷ 40.83 = $9.80 per share, below the simple average price of ($10 + $8 + $10 + $12) ÷ 4 = $10.00, because the $8 month bought more shares. If the price had fallen every month, DCA would still have lost money.
### Common mistakes
Investing money you may need within a year. Investing while carrying high-interest debt. Thinking SIPC or FDIC insurance covers a market loss. Treating DCA as a way to avoid losses. Forgetting that tax rules and limits change each year.
### Resources
[Investor.gov: getting started](https://www.investor.gov/introduction-investing/getting-started) · [SIPC: what SIPC protects](https://www.sipc.org/for-investors/what-sipc-protects) · [FDIC: deposit insurance](https://www.fdic.gov/resources/deposit-insurance/)
### Assignment
Write your own monthly essential expenses and the emergency fund range they imply. Then list any debts with their interest rates and say which is the first to pay off and why.
### Quiz
1. Monthly essential expenses are $1,500. What is a three-to-six-month emergency fund? A) $1,500 to $3,000 B) $4,500 to $9,000 C) $9,000 to $18,000 D) $15,000
2. You owe $2,000 at 20% a year. Roughly what does the debt cost in a year if not paid? A) $20 B) $200 C) $400 D) $2,000
3. What does SIPC protection cover? A) Losses from falling prices B) Missing cash and securities if a brokerage fails, up to a limit C) Any scam D) Tax bills
4. You invest $100 at $10 and $100 at $20. How many shares do you own? A) 10 B) 15 C) 20 D) 30
### Answers
1. B — 3 × $1,500 = $4,500 and 6 × $1,500 = $9,000.
2. C — 20% of $2,000 = $400.
3. B — It protects against a firm failing, not against market losses.
4. B — $100 ÷ $10 = 10 shares and $100 ÷ $20 = 5 shares, so 15.
### Mastery checkpoint
Explain, in order, what you would sort out before you invest a dollar, and why paying off a 22% debt beats a hypothetical 6% investment return.
### Limitations
This lesson describes common guidelines and U.S. protections in general terms. It is not personal advice, limits and rules change, and your situation may need a different order.

## Lesson 51 — Reading a stock quote and chart, and spotting stock scams
### Objective and prerequisites
Read the parts of a stock quote and a candlestick, compute a percentage change and a volume ratio, and spot the warning signs of a stock scam. Prerequisites: Lessons 3 and 42.
### Explanation and vocabulary
A quote shows: the ticker symbol (the short code for a company), the last price, the day's change, the bid and ask (Lesson 3), the volume (how many shares traded today), the day range (lowest and highest price today), the 52-week range, the market cap and the P/E (Lesson 42).
A candlestick shows one period of trading, such as a day. It has four prices: open, high, low and close. The body runs from open to close; the thin lines (wicks) reach the high and the low. A candle that closes above its open is usually drawn green or filled one way; closing below is drawn red or the other way. Colours differ by platform, so read the legend.
Unusual volume, compared with the normal average, often goes with news. Low-volume stocks can be hard to sell quickly.
Scam warning signs: a promise of big or guaranteed returns, pressure to act today, an unsolicited tip by message or social media, a very small and thinly traded company, and being asked to pay in an unusual way. A pump and dump is when promoters push a price up with false hype, then sell their own shares, and the price falls. Check any adviser or broker with an official lookup tool, and be most careful with advice from strangers online. Lesson 18 covers consumer safeguards, and Lesson 32 covers crypto scams.
### Worked example
Hypothetical daily candle: open $100.00, high $104.00, low $99.00, close $103.00. It closed above its open, so it is an up day. Change from open = $103.00 − $100.00 = $3.00, which is 3.0%. The day range is $99.00 to $104.00. If the previous close was $101.00, the change on the day is $103.00 − $101.00 = $2.00, or 1.98%.
Volume today is 2,000,000 shares and the average is 1,000,000, so volume is 2 times normal, which is worth asking why.
A scam promise: "double your money in 30 days". A 100% gain every month would multiply money by 2 twelve times in a year, which is 2^12 = 4,096. $1,000 would become $4,096,000. No real investment does this, and anyone who claims it is the warning sign.
### Common mistakes
Reading the colour of a candle without checking the legend. Confusing the change since the previous close with the change since the open. Judging a stock from one candle. Acting on a tip because it arrived with a deadline. Believing that a high-return claim is true because it is repeated by many accounts.
### Resources
[Investor.gov: social media and stock scams](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/social-media-stock-scams) · [FINRA BrokerCheck](https://brokercheck.finra.org/)
### Assignment
Open any free quote page for a stock you know. Write down its last price, day range, volume and average volume, compute the volume ratio, and say what the 52-week range tells you and what it does not.
### Quiz
1. A candle has open $50.00 and close $48.00. What happened? A) Up day, +$2.00 B) Down day, −$2.00 C) No change D) It cannot be told
2. Previous close $200.00, last price $204.00. What is the day change? A) 0.2% B) 2.0% C) 4.0% D) 20%
3. Volume today 600,000, average 200,000. What is the ratio? A) 0.33 B) 3 C) 30 D) 400,000
4. Which is a scam warning sign? A) A broker that is registered B) A guaranteed 50% return in a month C) A fee disclosed up front D) A company with audited accounts
### Answers
1. B — It closed below its open by $2.00.
2. B — $4.00 ÷ $200.00 = 2.0%.
3. B — 600,000 ÷ 200,000 = 3.
4. B — No legitimate investment can guarantee a return like that.
### Mastery checkpoint
Without notes, read a made-up quote and candle aloud, compute the change and the volume ratio, and name three warning signs in a made-up stock tip.
### Limitations
A single quote or candle says little about the future. This lesson is education, not advice, and the scam checks here cannot catch every fraud.
