# Trading Research Academy — Part 7 (DRAFT)
Track lessons for Crypto, Stocks and investing, Trading bots and Quant. DRAFT: written for review, not yet checked by the course owner. All price, fee, return and order examples are hypothetical; every figure in a worked example and quiz was computed with a script. Source links were opened and returned HTTP 200 on 2026-12-03 unless marked "verify"; the page content still needs a human read. Some Investor.gov glossary pages load their text with scripts, so the automatic check confirmed only that the page exists.

## Lesson 30 — How crypto exchanges and order books work
### Objective and prerequisites
Read an order book, work out the spread and the cost of a market order, and say what maker and taker fees are. Prerequisites: Lessons 3 and 24.
### Explanation and vocabulary
A crypto exchange matches buyers and sellers in an order book: a list of resting buy orders (bids) and sell orders (asks) at each price. The best bid is the highest price a buyer will pay and the best ask is the lowest price a seller will accept. The gap is the spread. The midpoint is the average of the two. A limit order rests in the book at your price. A market order takes whatever is available, starting at the best price and walking through deeper levels until it is filled. Many crypto venues trade around the clock, every day, unlike a stock exchange with set hours, so there is no closing bell and no overnight gap to wait through. Many exchanges charge a lower fee to orders that rest in the book and add liquidity (makers) and a higher fee to orders that remove it (takers). The rates are set by each exchange and change; the ones below are made up for the example.
### Worked example
Hypothetical book for a coin priced in dollars. Bids: 2 units at 99.90, 5 at 99.80, 10 at 99.70. Asks: 3 units at 100.10, 4 at 100.20, 8 at 100.30. Best bid 99.90, best ask 100.10, spread $0.20, midpoint $100.00, so the spread is 20 basis points of the midpoint. A market order to buy 5 units fills 3 at 100.10 and 2 at 100.20 for $500.70, an average of $100.14, which is 14 basis points above the midpoint. With a made-up taker fee of 0.25%, the fee is $1.25. A limit buy of 5 units at 99.90 that rests and fills would cost $499.50 plus a made-up 0.10% maker fee of $0.50, but it may not fill at all. Round trip: buy 5 at market ($500.70), then sell 5 at market into the bids (2 at 99.90 and 3 at 99.80 is $499.20). With no change in the book, you are down $1.50 on prices and about $2.50 in fees, about $4.00 in total.
### Common mistakes
Judging cost by the fee alone and ignoring the spread and depth. Sending a large market order into a thin book. Assuming the last traded price is the price you will get. Assuming every venue has the same fees or the same prices. Forgetting that a resting order can sit unfilled while the price moves away.
### Resources
[Investor.gov: bid-ask spread](https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-ask-spread) · [Investor.gov: limit order](https://www.investor.gov/introduction-investing/investing-basics/glossary/limit-order) · [Investor.gov: market order](https://www.investor.gov/introduction-investing/investing-basics/glossary/market-order) · [Kraken API documentation: order book endpoint](https://docs.kraken.com/api/docs/rest-api/get-order-book) · [FINRA: crypto assets](https://www.finra.org/investors/investing/investment-products/crypto-assets)
### Assignment
Open the Markets view and, for one crypto pair, write down the best bid and ask if the page shows them, or the last price if it does not. Then invent a three-level book around that price and compute the spread in basis points and the average fill of a market buy that takes two levels. Say which fee schedule you would need to look up on the real venue.
### Quiz
1. In the example book the best bid is 99.90 and the best ask is 100.10. What is the spread? A) $0.10 B) $0.20 C) $0.40 D) $100.00
2. A market order buys 5 units from the example book. What is the average fill price? A) $100.10 B) $100.14 C) $100.20 D) $100.00
3. Which statement is correct? A) A resting limit order removes liquidity and pays the taker fee B) A market order that fills at once usually takes liquidity C) Maker and taker fees are the same everywhere D) A spread is paid only by sellers
### Answers
1. B — 100.10 − 99.90 = 0.20.
2. B — (3 × 100.10 + 2 × 100.20) ÷ 5 = 500.70 ÷ 5 = 100.14.
3. B — Resting orders add liquidity; an order that fills against the book takes it. Fee schedules differ by venue.
### Mastery checkpoint
Explain, with a made-up book of your own, why a market order for a large size costs more per unit than a small one, and compute the difference.
### Limitations
Real order books change in milliseconds, venues differ in fees, minimum sizes and hours, and an exchange's own documents are the only authority on its fees. No fee or price here describes a real venue.

## Lesson 31 — Custody: exchange accounts versus your own wallet
### Objective and prerequisites
Say who controls the private keys in each setup, and what that means for risk. Prerequisites: Lesson 24 and Lesson 30.
### Explanation and vocabulary
Crypto assets are entries on a shared ledger, and the private key is what controls them. FINRA describes the choice as custody: some investors use a service provider (a custodian) that stores the keys for them, and others hold the keys themselves, called self-custody. Keys are kept in wallets: software wallets on a phone or computer, hardware wallets on a separate device, or paper printouts. A hot wallet is connected to the internet and a cold wallet is not. If a custodian holds your keys, your balance depends on the provider's records, security and ability to pay you back. If you hold your own keys, nobody can freeze or restore them for you: lose the key or the backup and the coins may be gone, and anyone who gets the key controls the coins. Neither choice removes risk; it moves it. Protections differ by provider, so do not assume bank-style insurance; read the provider's terms.
### Worked example
Hypothetical: you hold 5 units of a coin priced at $100.00, worth $500. Moving them off an exchange costs a made-up fixed network fee of 0.02 units, which is $2.00. That is 0.4% of $500 but only 0.04% of a $5,000 holding, so fixed fees weigh more on small moves. The same $500 under three setups: (1) left on an exchange, where the exchange holds the keys and you hold a claim recorded in its books; (2) in a software wallet, where you hold the keys on an internet-connected device and are exposed to malware and phishing; (3) in a hardware wallet, where you hold the keys on a device that is not always connected and are exposed to loss of the device and the backup. Write the one failure that would cost you the whole $500 in each setup.
### Common mistakes
Believing "not your keys, not your coins" or "exchanges are safe" as slogans instead of weighing the actual failure modes. Storing a recovery phrase in a photo, an email or cloud notes. Sending a test amount to the wrong network or address and losing it. Treating a wallet app's download link from a search ad as safe. Ignoring that moving coins between your own wallets can still carry a fee.
### Resources
[FINRA: crypto assets (custody and wallets)](https://www.finra.org/investors/investing/investment-products/crypto-assets) · [CFTC: Bitcoin basics](https://www.cftc.gov/sites/default/files/2019-12/oceo_bitcoinbasics0218.pdf) · [Investor.gov: how to avoid fraud](https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud)
### Assignment
Make a table with the columns exchange account, software wallet and hardware wallet, and the rows who holds the keys, what could be lost, who can help if something goes wrong, and one ongoing task you must do. Fill it in from the sources, and mark anything you could not confirm.
### Quiz
1. A fixed network fee of 0.02 units at $100.00 per unit is paid to move coins. What is that as a share of a $500 holding? A) 0.04% B) 0.4% C) 4% D) 2%
2. If a coin balance sits in an exchange account, who controls the private keys? A) You B) The exchange, which keeps the records of what it owes you C) The blockchain D) Nobody
3. What is a cold wallet? A) A wallet that is not connected to the internet B) A wallet with no private key C) An exchange account with no fees D) A wallet that cannot be lost
### Answers
1. B — 0.02 × 100.00 = $2.00, and 2 ÷ 500 = 0.4%.
2. B — With a custodian the provider stores the keys on your behalf; your balance is its record.
3. A — FINRA calls wallets that are not connected to the internet cold wallets.
### Mastery checkpoint
For each of the three setups, name one way you could lose the coins and one step that reduces that risk.
### Limitations
Providers, products, insurance and legal protections change and differ by country. This lesson describes categories, not any company, and says nothing about whether a given provider is safe.

## Lesson 32 — Crypto scams and U.S. rules (SEC, CFTC, FTC)
### Objective and prerequisites
Spot common crypto scam patterns, check a return promise with arithmetic, and say which U.S. agencies cover what. Prerequisites: Lesson 23 and Lesson 24.
### Explanation and vocabulary
FINRA says that fraud and scams involving crypto assets are common and that many crypto assets lack the regulatory protections investors have with stocks and bonds. Warning signs include guaranteed or fixed high returns, pressure to act now, tips from social media or messages, "fear of missing out", and requests to pay in crypto or send coins to unlock a profit. U.S. rules are split by what a thing is. Whether a particular crypto asset or transaction is a security, a commodity or something else depends on the law, as FINRA notes. In broad terms: the SEC oversees securities, the CFTC oversees commodity derivatives and takes fraud and manipulation cases in commodity markets, and the FTC handles consumer-protection complaints and takes scam reports. These roles can overlap and the rules change, so treat this as a map, not legal advice. No agency covers every asset, and none guarantees you against loss.
### Worked example
A hypothetical pitch promises 2% per day. Compounded for 30 days that is 1.02^30 = 1.8114, a gain of 81.1% in a month. For a year it is 1.02^365, about 1,377 times your money. Doubling takes ln 2 ÷ ln 1.02 = 35.0 days. $1,000 would become $1,811.36 in 30 days. No real investment publishes returns like that with no risk, and the arithmetic shows why the money to pay such returns must come from somewhere, usually later buyers. Checking a promise with the compound formula takes one line.
### Common mistakes
Trusting a screenshot of profits. Paying a "fee" or "tax" to release funds. Believing an investment is safe because it is on a well-known app. Moving a conversation from a dating or social app into a trading platform. Assuming a regulator's name on a page means the offer is registered.
### Resources
[FINRA: crypto assets](https://www.finra.org/investors/investing/investment-products/crypto-assets) · [CFTC: Bitcoin basics](https://www.cftc.gov/sites/default/files/2019-12/oceo_bitcoinbasics0218.pdf) · [CFTC: consumer protection](https://www.cftc.gov/ConsumerProtection/index.htm) · [Investor.gov: types of fraud](https://www.investor.gov/protect-your-investments/fraud/types-fraud) · [FTC: report fraud](https://reportfraud.ftc.gov/) · [SEC: crypto assets (verify: could not be checked automatically, the site refused the request)](https://www.sec.gov/securities-topics/crypto-assets) · FTC consumer advice on cryptocurrency scams (verify: the page address could not be confirmed; search the FTC consumer site)
### Assignment
Find three crypto promotions or posts. For each, list the claims it makes, compute the return it implies with the compound formula, and write which warning signs it shows. Do not click, pay, or share personal details.
### Quiz
1. A pitch promises 2% per day. Compounded over 30 days, the gain is about: A) 60% B) 81.1% C) 2% D) 30%
2. At 2% per day, how many days does it take to double? A) 30 B) 35 C) 50 D) 100
3. Which statement is correct? A) One agency covers every crypto asset B) Whether a crypto asset is a security, commodity or other asset depends on the law C) A guaranteed high return is a sign of a safe product D) A regulator's logo on a page proves the offer is registered
### Answers
1. B — 1.02^30 = 1.8114, so +81.1%.
2. B — ln 2 ÷ ln 1.02 = 35.0 days.
3. B — FINRA says the classification depends on the law; no agency covers everything and logos prove nothing.
### Mastery checkpoint
Take any return promise and turn it into a yearly figure with the compound formula in under a minute, then say what would have to be true for it to be real.
### Limitations
Agency roles, rules and enforcement change, and a few crypto cases are still being decided. This is general education, not legal advice. For a loss or a scam, use the agencies' own reporting pages.

## Lesson 33 — Crypto tax basics (IRS)
### Objective and prerequisites
Say which crypto events the IRS treats as taxable, compute a gain from basis and proceeds, and name the records you need. Prerequisites: Lessons 24 and 31. Tax rules change; this lesson is general education, not tax advice.
### Explanation and vocabulary
The IRS says that for U.S. tax purposes digital assets are property, not currency, and that income from digital assets is taxable. Cost basis is generally what you paid in U.S. dollars. A capital gain or loss is the proceeds minus the basis when you sell or otherwise dispose of the asset. The IRS page says a gain or loss is short-term if you held the asset for one year or less and long-term if you held it for more than one year. Per the IRS, disposing includes selling for dollars, exchanging for another digital asset, spending it on goods or services, and paying a fee in digital assets. Receiving digital assets as payment or a reward, or from mining and staking, is generally income. Buying with dollars and holding, or moving coins between wallets you own, is not a disposal. Tax returns ask a digital assets question. The IRS says to keep records of date and time, units, dollar fair market value and basis, and gives forms for reporting; brokers are phased into reporting on Form 1099-DA from 2025.
### Worked example
Hypothetical: you buy 1 unit at $100 and, later, 1 more unit at $140. You sell 1 unit for $180. If the unit sold is the first one, the gain is $180 − $100 = $80. If it is the second, the gain is $180 − $140 = $40. Which units count as sold is a method question: the IRS FAQ explains how to identify units, so read it and keep records that support your choice. A swap: you exchange 1 unit with a basis of $100 for another coin worth $180 on that day. That is a disposal with a $180 value, so the gain is $80 even though no dollars changed hands. All numbers are made up and ignore fees and tax rates.
### Common mistakes
Believing a coin-to-coin swap is not taxable. Forgetting that an exchange can disappear and take your history with it, so you must export records yourself. Treating all gains as long-term. Ignoring small spends and fees paid in coins. Treating a tax calculator or social post as the IRS.
### Resources
[IRS: digital assets](https://www.irs.gov/filing/digital-assets) · [IRS: Topic 409, capital gains and losses](https://www.irs.gov/taxtopics/tc409) · [IRS: Form 8949](https://www.irs.gov/forms-pubs/about-form-8949)
### Assignment
Invent four crypto events (a buy, a swap, a sale and a payment received) with dates and dollar values. For each, say whether it is a disposal or income, what the basis is, and which IRS page or form you would check.
### Quiz
1. You bought 1 unit at $100 and 1 at $140, and sold 1 at $180 using the $100 unit. What is the gain? A) $40 B) $80 C) $180 D) $0
2. Same sale, but the $140 unit is the one sold. What is the gain? A) $40 B) $80 C) $140 D) $0
3. Per the IRS page, when is a gain long-term? A) Held one year or less B) Held more than one year C) Any gain from a swap D) Never for digital assets
### Answers
1. B — 180 − 100 = 80.
2. A — 180 − 140 = 40.
3. B — The IRS page says long-term means held more than one year; exactly one year is "one year or less", so short-term. Publication 544 explains how days are counted.
### Mastery checkpoint
Explain, using the IRS page, why swapping one coin for another creates a record you must keep, and say what you would need to compute the gain.
### Limitations
Tax law changes, differs by state and country, and depends on your situation. Wash-sale, staking, airdrop and other rules are outside this lesson. Ask a qualified tax professional; the figures here are hypothetical.

## Lesson 34 — ETFs and index funds
### Objective and prerequisites
Say how an ETF and an index fund work, compute an index return, and see how fees and premiums matter. Prerequisites: Lessons 2 and 23.
### Explanation and vocabulary
A share is a small piece of ownership in a company. An index measures a basket of securities by a rule, for example weighting each company by its market value. An index fund tries to hold that basket so its return tracks the index. An exchange-traded fund (ETF) holds a basket and trades on an exchange during the day like a share. The fund's net asset value (NAV) per share is its assets minus its liabilities divided by its shares, and an ETF's trading price can be a little above (premium) or below (discount) it. The expense ratio is the yearly fee taken from the fund's assets. A fund that tracks an index returns a little less than the index because of fees and trading, a gap called tracking difference.
### Worked example
Hypothetical index of three companies with market values of 500, 300 and 200, so weights are 50%, 30% and 20%. Over a month they return +10%, 0% and −5%. The index return is 0.5 × 10% + 0.3 × 0% + 0.2 × (−5%) = 4.0%. An equal-weighted version would give 1.67%, so the weighting rule changes the answer. A tracking fund that costs 0.20% over that period returns about 3.8%. NAV: assets of $1,000,000 and 10,000 shares give $100.00 per share; if the ETF trades at $100.30, that is a premium of 0.30%. Fees over 20 years: $10,000 at a made-up 6% gross return and a 0.05% expense ratio grows to $31,770.15, against $27,825.44 at 0.75%, a gap of $3,944.71. The calculation subtracts the fee from the yearly return, a simplification.
### Common mistakes
Thinking an index fund holds only a few stocks. Assuming an ETF always trades at NAV. Comparing funds only by past return. Ignoring the trading spread on small ETFs. Believing "diversified" means "cannot fall".
### Resources
[Investor.gov: mutual funds and ETFs](https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-0) · [Investor.gov: market index](https://www.investor.gov/introduction-investing/investing-basics/glossary/market-index) · [Investor.gov: index fund](https://www.investor.gov/introduction-investing/investing-basics/glossary/index-fund) · [Investor.gov: stocks](https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks) · [Investor.gov: expense ratio](https://www.investor.gov/introduction-investing/investing-basics/glossary/expense-ratio) · [Investor.gov: net asset value](https://www.investor.gov/introduction-investing/investing-basics/glossary/net-asset-value)
### Assignment
Pick any ETF fact sheet or prospectus from the fund company's site. Write its stated index, its expense ratio, and the number of holdings, then compute what 10 years of that fee costs on $10,000 at a made-up 5% gross return.
### Quiz
1. Weights 50%, 30%, 20% and returns +10%, 0%, −5%. What is the index return? A) 4.0% B) 5.0% C) 1.67% D) 0%
2. An ETF has assets of $1,000,000 and 10,000 shares. It trades at $100.30. Its premium to NAV is: A) 0% B) 0.30% C) 3.0% D) 30%
3. $10,000 at a 6% gross return for 20 years with a 0.05% fee versus a 0.75% fee. Which is higher, and by about how much? A) They match B) The 0.05% fund by about $3,945 C) The 0.75% fund by about $3,945 D) The 0.05% fund by about $39
### Answers
1. A — 5.0% + 0% − 1.0% = 4.0%; the equal-weighted average would be 1.67%.
2. B — NAV is $100.00, and 0.30 ÷ 100 = 0.30%.
3. B — $31,770.15 versus $27,825.44, a gap of $3,944.71.
### Mastery checkpoint
Explain to someone else the difference between an index, an index fund and an ETF in your own words, then compute a three-stock index return with two different weighting rules.
### Limitations
Funds differ in structure, tax treatment and costs, and past performance says nothing about the future. Read each fund's prospectus. Nothing here is a recommendation of any fund.

## Lesson 35 — Bonds and yields
### Objective and prerequisites
Price a simple bond, see why price and yield move in opposite directions, and read a Treasury yield as a reference rate. Prerequisites: Lessons 21 and 22.
### Explanation and vocabulary
A bond is a loan. The face value is what is repaid at maturity, the coupon is the yearly interest payment, and the maturity is the repayment date. The price today is the present value of all future payments, discounted at the market yield. When market yields rise, existing bonds with fixed coupons are worth less, so price falls; when yields fall, price rises. Current yield is the coupon divided by price. Longer-maturity bonds move more for the same change in yield. Treasury yields are often used as a reference rate for the cost of money over a given term. A bond also carries credit risk (the borrower may not pay) and, for some, inflation risk, which Lesson 22 covers.
### Worked example
Hypothetical bond: face value $1,000, 5% coupon paid yearly ($50), 3 years to maturity. At a market yield of 5% the price is $1,000.00. At 6% the price is $50 ÷ 1.06 + $50 ÷ 1.06² + $1,050 ÷ 1.06³ = $973.27, a fall of 2.67%. At 4% it is $1,027.75, a rise of 2.78%. Current yield at $973.27 is 50 ÷ 973.27 = 5.14%. A 10-year bond with the same coupon is priced at $926.40 when the yield is 6% and $1,081.11 at 4%, a bigger move than the 3-year bond.
### Common mistakes
Thinking a bond is risk-free because its coupon is fixed. Confusing coupon with yield. Forgetting that selling before maturity can realize a loss when yields have risen. Assuming "government" always means no risk of price change.
### Resources
[Investor.gov: bonds](https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds) · [Investor.gov: yield](https://www.investor.gov/introduction-investing/investing-basics/glossary/yield) · [U.S. Treasury: interest rate statistics](https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics)
### Assignment
Open the Treasury interest rate page and write down one yield for a short term and one for a long term with the date shown. Then use the bond formula with those yields on a made-up bond and say which price moves more.
### Quiz
1. The 3-year, 5% coupon, $1,000 bond is priced at a 6% market yield. What is the price? A) $1,000.00 B) $973.27 C) $1,027.75 D) $950.00
2. At that price, what is the current yield? A) 5.00% B) 5.14% C) 6.00% D) 4.86%
3. For the same coupon, what is the price of a 10-year bond at a 6% yield? A) $926.40 B) $973.27 C) $1,000.00 D) $1,081.11
### Answers
1. B — 50 ÷ 1.06 + 50 ÷ 1.06² + 1,050 ÷ 1.06³ = 973.27.
2. B — 50 ÷ 973.27 = 5.14%.
3. A — The longer bond falls further: $926.40.
### Mastery checkpoint
Without a calculator tool, say which way a bond price moves when yields rise and why, then confirm with the formula on a three-year bond.
### Limitations
Real bonds have day counts, accrued interest, call features, taxes and credit risk that this simplified yearly-coupon model leaves out. Yields shown on any page change daily.

## Lesson 36 — Splits and dividends (why charts need adjusted prices)
### Objective and prerequisites
Show that a split or dividend changes the price but not the value, and adjust a price series so returns come out right. Prerequisites: Lessons 26 and 28.
### Explanation and vocabulary
In a stock split, a company changes the number of shares and the price per share by the same factor; in a 2-for-1 split you hold twice the shares at half the price, so the value of your holding does not change. A dividend is a cash payment to shareholders. On the ex-dividend date the share price tends to fall by about the amount of the dividend, because new buyers no longer receive it. Raw price series show these jumps, so a return computed across a split or ex-date can look like a crash that never happened. An adjusted series rescales earlier prices so returns across those events are correct. Adjusted data is the basis for any backtest on stocks. A price return ignores dividends; a total return includes them.
### Worked example
Hypothetical closes: 100.00, 102.00, then a 2-for-1 split, then 52.00 and 53.00. Raw return across the split: 52 ÷ 102 − 1 = −49.0%. Divide the two earlier prices by 2 and you get 50.00 and 51.00, so the return across the split is 52 ÷ 51 − 1 = +1.96%. Value check: 10 shares at $100 is $1,000; 20 shares at $50 is $1,000. Dividend: a $1.00 dividend on a $50.00 close. If the price falls to $49.00 on the ex-date, the price return is −2.0% but the total return, including the $1.00, is 0.0%. The adjustment factor for earlier prices is 1 − 1 ÷ 50 = 0.98.
```python
# exercise
# Hypothetical closes. A 2-for-1 split happens between day 2 and day 3.
raw = [100.0, 102.0, 52.0, 53.0]
split_on_index = 2   # first day traded at the new price
ratio = 2
adjusted = [p / ratio if i < split_on_index else p for i, p in enumerate(raw)]
print("raw returns     ", [round(raw[i] / raw[i-1] - 1, 4) for i in range(1, 4)])
print("adjusted returns", [round(adjusted[i] / adjusted[i-1] - 1, 4) for i in range(1, 4)])
```
### Common mistakes
Backtesting on raw prices. Adjusting for splits but not dividends, or the other way round. Assuming a split makes a stock "cheaper". Mixing adjusted and unadjusted data in one file.
### Resources
[Investor.gov: stock split](https://www.investor.gov/introduction-investing/investing-basics/glossary/stock-split) · [Investor.gov: dividend](https://www.investor.gov/introduction-investing/investing-basics/glossary/dividend) · [Investor.gov: ex-dividend date](https://www.investor.gov/introduction-investing/investing-basics/glossary/ex-dividend-date)
### Assignment
Change the exercise to a 3-for-1 split and a different price path. Predict the adjusted returns before you run it, then write one sentence on why raw prices would have fooled a backtest.
### Quiz
1. Closes are 102.00 and then 52.00 after a 2-for-1 split. What is the raw return? A) −49.0% B) +1.96% C) −50.0% D) 0%
2. After adjusting the earlier price for the split, what is the return across it? A) −49.0% B) +1.96% C) +2.0% D) 0%
3. A $1.00 dividend on a $50.00 close, and the price falls to $49.00 on the ex-date. What is the total return for that day? A) −2.0% B) 0.0% C) +2.0% D) −1.0%
### Answers
1. A — 52 ÷ 102 − 1 = −0.4902.
2. B — 52 ÷ 51 − 1 = 0.0196.
3. B — (49 + 1) ÷ 50 − 1 = 0.
### Mastery checkpoint
Run the exercise, then explain why the first return is −49.0% in the raw series and what a backtest would have done with it.
### Limitations
Real adjustment methods differ between data vendors and change when new events occur. Check the vendor's documentation before trusting adjusted data. Examples are hypothetical.

## Lesson 37 — Your first bot: from a rule to Python code
### Objective and prerequisites
Turn a written trading rule into a small Python program that makes paper decisions, with no real orders. Prerequisites: Lessons 27 and 28. The code runs in the Python runner here and uses only the standard library.
### Explanation and vocabulary
A bot is a rule written precisely enough for a computer to follow. Write it in plain words first: what data it reads, when it decides, what it buys or sells, and how much. A signal is the decision (here: hold 1 unit or hold none). Look-ahead bias means using information the bot could not have had at decision time. To avoid it, decide from closes up to today and fill at the next price. A fee model and a state variable (what you currently hold) belong in even the smallest bot. This lesson's bot only simulates; it sends nothing to any broker.
### Worked example
Rule in words (hypothetical): at each close, if the close is above the average of the last 3 closes, hold 1 unit; otherwise hold none. Orders fill at the next close, with a made-up flat fee of $0.10 per order, starting with $1,000. Run it.
```python
# exercise
closes = [100, 101, 103, 102, 105, 107, 106, 104, 103, 105, 108, 110]  # hypothetical
FEE = 0.10  # hypothetical flat fee per order, in dollars

def want_long(history, window=3):
    if len(history) < window:
        return False
    return history[-1] > sum(history[-window:]) / window

cash, units = 1000.0, 0
for day in range(len(closes) - 1):
    target = 1 if want_long(closes[:day + 1]) else 0
    fill = closes[day + 1]          # the order fills at the NEXT close, never the one we just saw
    if target == 1 and units == 0:
        units = 1
        cash -= fill + FEE
        print(f"day {day + 1}: BUY 1 at {fill}")
    elif target == 0 and units == 1:
        units = 0
        cash += fill - FEE
        print(f"day {day + 1}: SELL 1 at {fill}")
equity = cash + units * closes[-1]
print(f"final equity {equity:.2f}")
print(f"buy and hold {1000 + closes[-1] - closes[0] - 2 * FEE:.2f}")
```
It makes 5 orders, ends at $1,001.50 and buy-and-hold ends at $1,009.80. Twelve made-up prices prove nothing about the rule; the point is the structure: data, signal, position state, fill, fee, result.
### Common mistakes
Filling at the same close the signal used. Forgetting fees. Not tracking what you already hold, so the bot buys again and again. Changing the rule after seeing the result. Treating one run on a few prices as evidence.
### Resources
[Python tutorial](https://docs.python.org/3/tutorial/index.html) · [Python documentation: random](https://docs.python.org/3/library/random.html) · [FINRA: algorithmic trading](https://www.finra.org/rules-guidance/key-topics/algorithmic-trading)
### Assignment
Change the window to 2 and then 4, and predict how many orders each makes before you run it. Then add a rule that never holds more than 1 unit and prove it with a check inside the loop.
### Quiz
1. Why does the bot fill at the next close rather than the close it just saw? A) To add delay for fun B) To avoid look-ahead bias C) To lower fees D) Python requires it
2. How many orders does the example bot place? A) 3 B) 5 C) 7 D) 11
3. Which statement is correct? A) Ending above buy-and-hold proves the rule works B) Ending at $1,001.50 against $1,009.80 on 12 made-up prices says almost nothing C) Fees do not matter on small trades D) A bot does not need to know what it holds
### Answers
1. B — Using the close you just saw to trade at that same price would use information too late to act on.
2. B — 3 buys and 2 sells.
3. B — A tiny made-up sample cannot show a rule works or fails.
### Mastery checkpoint
Write a different rule in one plain sentence, turn it into code, run it, and list two ways it could fail in real markets that this paper run cannot show.
### Limitations
The simulation fills at one price with no spread, no partial fills and no outages, and it never connects to a broker. This app never places real-money orders.

## Lesson 38 — How bots fail: bad data, outages, duplicate orders, runaway loops
### Objective and prerequisites
Name the common ways an automated system goes wrong and the controls that limit the damage. Prerequisites: Lesson 37 and Lesson 13.
### Explanation and vocabulary
Most bot failures are not bad strategies; they are bad plumbing. Bad data: a stale, missing or wrong price. An outage: the data feed, the broker connection or your own machine stops. A duplicate order: a request times out, the bot retries, and both go through. A runaway loop: a bug sends orders over and over. Controls: reject stale data, give every order a unique ID so a retry is recognised, cap order size and rate, set a daily loss limit, and add a kill switch a human can use. FINRA describes testing before production, review of trading after a strategy is changed, and supervision as essential for firms that run algorithms; the same ideas apply at small scale.
### Worked example
Hypothetical: a loop bug sends one $500 order per second. In one hour that is 3,600 orders and $1,800,000 of orders. A retry without an order ID turns a 5-unit order into 10 units, twice the intended position. Run the guard below on a made-up order list.
```python
# exercise
MAX_AGE = 5        # seconds: reject orders built on older prices
MAX_QTY = 10       # units per order
MAX_PER_WINDOW = 3 # orders accepted in one window

orders = [
    {"id": "a1", "qty": 5,  "price_age": 1},
    {"id": "a1", "qty": 5,  "price_age": 1},   # a retry of the same order
    {"id": "a2", "qty": 5,  "price_age": 40},  # stale price
    {"id": "a3", "qty": 500, "price_age": 1},  # far too big
    {"id": "a4", "qty": 2,  "price_age": 2},
    {"id": "a5", "qty": 2,  "price_age": 2},
    {"id": "a6", "qty": 2,  "price_age": 2},   # over the per-window limit
]
seen, accepted = set(), 0
for o in orders:
    if o["id"] in seen:
        reason = "duplicate id"
    elif o["price_age"] > MAX_AGE:
        reason = "stale price"
    elif o["qty"] > MAX_QTY:
        reason = "size limit"
    elif accepted >= MAX_PER_WINDOW:
        reason = "rate limit"
    else:
        reason = None
    if reason:
        print(f"REJECT {o['id']}: {reason}")
    else:
        seen.add(o["id"])
        accepted += 1
        print(f"ACCEPT {o['id']}")
print(f"accepted {accepted} of {len(orders)}")
```
Four of the seven are blocked, each by a different check.
### Common mistakes
Retrying an order without checking whether the first one went through. Trusting the last price without checking its age. No limit on size, count or loss. No way to stop the bot quickly. Testing only the case where everything works.
### Resources
[FINRA: algorithmic trading](https://www.finra.org/rules-guidance/key-topics/algorithmic-trading) · [Alpaca documentation: orders](https://docs.alpaca.markets/docs/orders-at-alpaca) · [eCFR: SEC Rule 15c3-5, risk management controls for market access](https://www.ecfr.gov/current/title-17/chapter-II/part-240/section-240.15c3-5)
### Assignment
Add a daily loss limit to the guard: once a running loss passes a number you choose, reject everything. Then list, for each of bad data, outage, duplicate order and runaway loop, the check that would catch it and what it would still miss.
### Quiz
1. A bug sends one $500 order per second for an hour. What is the total ordered? A) $500 B) $30,000 C) $1,800,000 D) $18,000
2. In the exercise, how many of the 7 orders are accepted? A) 7 B) 3 C) 4 D) 0
3. Which control stops a retry from doubling a position? A) A unique order ID checked before sending B) A larger order size C) A faster loop D) Removing the fees
### Answers
1. C — 3,600 × $500 = $1,800,000.
2. B — a1, a4 and a5 are accepted; the other four are rejected.
3. A — A unique ID lets the system recognise the same order.
### Mastery checkpoint
List four failures from this lesson and, for each, the control and the human step that would have limited it.
### Limitations
Broker APIs differ in how they treat order IDs, retries and limits, and rules apply to firms, not to this classroom. Read the broker's own documentation. This lesson does not connect to any broker.

## Lesson 39 — From backtest to paper to live: a checklist
### Objective and prerequisites
Go through the stages a strategy should pass before real money is ever at risk, and see how costs can erase an edge. Prerequisites: Lessons 7, 13, 14 and 38.
### Explanation and vocabulary
A backtest tests a rule on past data. Paper trading runs it on live data with simulated money. Going live means real orders. Each step can reveal different problems: the backtest shows what the idea did on one history, paper trading shows data, timing and cost problems, and a live run adds fills, outages and your own behaviour. This app has no real-money execution, so the last step is something to understand, not do here. A useful checklist: a written rule and a pre-registered test (Lesson 29); costs and slippage included; data adjusted for splits and dividends (Lesson 36); a long enough paper run to see several trades; failure controls (Lesson 38); a size you can afford to lose entirely; a stop condition written before you start; and a record of every decision.
### Worked example
Hypothetical: a backtest shows an average gross gain of 0.30% per trade, and a made-up round-trip cost of 0.20% (spread plus fees), so the net edge is 0.10% per trade. If real slippage doubles the cost to 0.40%, the net edge is −0.10%. Over 100 trades, compounding +0.10% each gives 1.001^100 − 1 = +10.5%, while −0.10% each gives 0.999^100 − 1 = −9.5%. A small change in cost flips the sign.
### Common mistakes
Going live because a backtest looked good. Skipping the paper stage. Using a paper run with fewer trades than the backtest. Ignoring costs. Starting with an amount you cannot afford to lose. Changing the rule mid-run and keeping the old results.
### Resources
[FINRA: algorithmic trading](https://www.finra.org/rules-guidance/key-topics/algorithmic-trading) · [Investor.gov: how to avoid fraud](https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud) · [Python tutorial](https://docs.python.org/3/tutorial/index.html)
### Assignment
Write your own checklist for one strategy from the Backtesting lab with a yes, no or unknown against each line, and write the single line that would stop you. Do not place any real order.
### Quiz
1. Gross edge 0.30% per trade and round-trip cost 0.20%. What is the net edge? A) 0.30% B) 0.10% C) 0.50% D) 0.20%
2. If cost doubles to 0.40% per round trip, the net edge is: A) 0.10% B) −0.10% C) 0.00% D) 0.30%
3. Compounding a net +0.10% over 100 trades gives about: A) +10.5% B) +10.0% C) −9.5% D) +100%
### Answers
1. B — 0.30% − 0.20% = 0.10%.
2. B — 0.30% − 0.40% = −0.10%.
3. A — 1.001^100 − 1 = 0.1051.
### Mastery checkpoint
Take one backtest result from the lab and say, for each line of the checklist, what evidence you have and what is missing.
### Limitations
A checklist reduces some mistakes but guarantees nothing. This app does not execute real-money trades, and nothing here recommends going live.

## Lesson 40 — Volatility, drawdown and correlation
### Objective and prerequisites
Measure how much a return series moves, how far it falls from a peak, and how two series move together. Prerequisites: Lessons 26 and 28.
### Explanation and vocabulary
Volatility is how much returns vary, commonly measured by their standard deviation. People often scale a daily figure to a year by multiplying by the square root of 252, the usual count of trading days; this is a convention that assumes returns are independent. A maximum drawdown is the largest fall from a previous peak to a later low. Drawdown is asymmetric: after a loss of x you need a gain of 1 ÷ (1 − x) − 1 to get back. Correlation runs from −1 to +1 and measures whether two series tend to move together. Combining assets that are not perfectly correlated can lower the volatility of the mix, which is the idea behind diversification.
### Worked example
Hypothetical daily returns for two assets, A and B, that tend to move in opposite directions. Run it.
```python
# exercise
a = [0.01, -0.02, 0.015, 0.005, -0.01, 0.02, -0.005, 0.01]   # hypothetical daily returns
b = [-0.01, 0.015, -0.01, 0.0, 0.01, -0.015, 0.01, -0.005]

def mean(x): return sum(x) / len(x)
def stdev(x):
    m = mean(x)
    return (sum((v - m) ** 2 for v in x) / (len(x) - 1)) ** 0.5
def corr(x, y):
    mx, my = mean(x), mean(y)
    cov = sum((p - mx) * (q - my) for p, q in zip(x, y)) / (len(x) - 1)
    return cov / (stdev(x) * stdev(y))
def max_drawdown(x):
    value, peak, worst = 1.0, 1.0, 0.0
    for r in x:
        value *= 1 + r
        peak = max(peak, value)
        worst = min(worst, value / peak - 1)
    return worst

mix = [(p + q) / 2 for p, q in zip(a, b)]
print(f"stdev A {stdev(a):.4f}  B {stdev(b):.4f}  50/50 mix {stdev(mix):.4f}")
print(f"annualized A {stdev(a) * 252 ** 0.5:.3f} (252 trading days is a convention)")
print(f"correlation {corr(a, b):.3f}")
print(f"max drawdown A {max_drawdown(a):.4f}  B {max_drawdown(b):.4f}  mix {max_drawdown(mix):.4f}")
```
The made-up series have a correlation near −0.97, so the 50/50 mix is far less volatile than either. Real assets are rarely that opposite, and correlations change, often rising when markets fall. Drawdown arithmetic: a 20% loss needs +25% to recover, a 33.3% loss needs +50%, and a 50% loss needs +100%.
### Common mistakes
Treating past volatility as a fixed number. Annualizing a short sample without saying so. Using only the average return and ignoring drawdown. Assuming low correlation in calm periods holds in a crisis. Mixing arithmetic and compounded returns.
### Resources
[Investor.gov: standard deviation](https://www.investor.gov/introduction-investing/investing-basics/glossary/standard-deviation) · [Investor.gov: volatility](https://www.investor.gov/introduction-investing/investing-basics/glossary/volatility) · [Investor.gov: diversification](https://www.investor.gov/introduction-investing/investing-basics/glossary/diversification) · [Investor.gov: correlation](https://www.investor.gov/introduction-investing/investing-basics/glossary/correlation) · [Investor.gov: maximum drawdown](https://www.investor.gov/introduction-investing/investing-basics/glossary/maximum-drawdown)
### Assignment
Change series B so it moves with A, not against it, and predict whether the mix's standard deviation will rise or fall before you run it. Then compute the gain needed to recover from a 10%, 30% and 60% loss.
### Quiz
1. After a 20% loss, what gain is needed to get back to the starting value? A) 20% B) 25% C) 30% D) 40%
2. After a 50% loss, what gain is needed? A) 50% B) 75% C) 100% D) 150%
3. In the exercise, series A has a daily standard deviation of 0.0136. Annualized with the square root of 252 convention, that is about: A) 0.216 B) 0.0136 C) 3.43 D) 0.86
### Answers
1. B — 1 ÷ 0.8 − 1 = 0.25.
2. C — 1 ÷ 0.5 − 1 = 1.00.
3. A — 0.0136 × √252 = 0.216, or about 21.6% (the unrounded figure is 0.2159).
### Mastery checkpoint
Explain why a series with a lower average return but a smaller drawdown might still be the better choice for someone, and what the standard deviation does and does not say.
### Limitations
Standard deviation treats up and down moves alike, assumes the future looks like the sample, and is unreliable on eight data points. Real return distributions have fatter tails than the simple models. All series here are made up.

## Lesson 41 — Walk-forward tests, multiple testing and luck
### Objective and prerequisites
Explain why the best result from many tries is usually partly luck, and how walk-forward testing and a multiple-testing correction guard against it. Prerequisites: Lessons 8 and 29.
### Explanation and vocabulary
Walk-forward testing chooses settings on one window of data, tests them on the next window that was not used for choosing, then slides both windows forward and repeats. The results that count are the test windows, stitched together. Multiple testing means that the more strategies you try, the more likely at least one looks good by chance alone. If each test has a 5% chance of a false positive, 20 independent tests give a 1 − 0.95^20 = 64.2% chance of at least one. A simple correction (Bonferroni, described in the NIST handbook) divides the threshold by the number of tests. Overfitting is tuning to the noise of one sample. Always record how many things you tried.
### Worked example
Eight years of data, trained on 3 years and tested on the next 1, sliding by 1 year, gives 5 test windows (years 4 to 8). With 20 tests at a 0.05 threshold, the chance of at least one false positive is 64.2%; the Bonferroni threshold is 0.05 ÷ 20 = 0.0025. With 100 tests the chance of at least one false positive is 99.4% and the threshold becomes 0.0005. Now see it happen: the exercise builds 50 strategies with no edge by construction (every daily return is random noise), picks the best on the first 60 days and checks it on the next 60.
```python
# exercise
import random
rng = random.Random(7)
DAYS, HALF, N = 120, 60, 50
# 50 strategies with NO edge by construction: every daily return is pure noise.
strategies = [[rng.gauss(0, 0.01) for _ in range(DAYS)] for _ in range(N)]
first = [sum(s[:HALF]) for s in strategies]    # "backtest" window
second = [sum(s[HALF:]) for s in strategies]   # the next window, never used to choose
best = max(range(N), key=lambda i: first[i])
print(f"best of {N} in the backtest window: {first[best]:+.3f}")
print(f"same strategy in the next window: {second[best]:+.3f}")
print(f"average of all {N} in the next window: {sum(second) / N:+.3f}")
```
The winner looks strong at +0.215 on the first window and is back near zero (+0.010) on the next, as it must be, because nothing real was there.
### Common mistakes
Reporting only the best of many tries. Re-using the test window to choose settings. Counting the tries you did not keep. Using a correction after looking at results and then picking the threshold that passes. Stopping a walk-forward test early because the first window disappointed.
### Resources
[NIST/SEMATECH handbook: Bonferroni's method](https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm) · [NIST/SEMATECH e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/) · [Python documentation: random](https://docs.python.org/3/library/random.html)
### Assignment
Change the seed and the number of strategies, run it five times, and write down how often the best backtest winner also wins the next window. Then compute the chance of at least one false positive for 10, 50 and 200 tests at a 0.05 level.
### Quiz
1. 20 independent tests at a 5% false-positive rate each. What is the chance of at least one false positive? A) 5% B) 64.2% C) 100% D) 20%
2. What is the Bonferroni threshold for 20 tests at an overall 0.05 level? A) 0.05 B) 0.0025 C) 0.01 D) 0.25
3. In the exercise, the best of 50 no-edge strategies scores +0.215 in the first window. What does it score in the next window? A) +0.215 B) +0.010 C) +0.500 D) −0.215
### Answers
1. B — 1 − 0.95^20 = 0.6415.
2. B — 0.05 ÷ 20 = 0.0025.
3. B — The seeded run gives +0.010, close to zero, because the strategies have no edge.
### Mastery checkpoint
Explain why the winner of a large search should be re-tested on data it never saw, and say what a count of "how many things I tried" would change in your conclusion.
### Limitations
The simple correction assumes independent tests and loses power with many; real strategies are correlated. Walk-forward tests reduce but do not remove luck and look-ahead mistakes. The exercise is a toy with random noise, not a market model.
