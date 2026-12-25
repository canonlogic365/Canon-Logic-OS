// Canon FAR Review — task-based simulations (TBS).
// ORIGINAL practice written from the AICPA 2027 FAR blueprint task statements and
// Jonathon's ACC421-423 course topics. Not AICPA, Becker, Farhat or any vendor content.
// Answer keys are re-derived independently in tests/verify.js. Change a number here -> run it.
window.FAR_SIMS = [
{
  id: "TBS-G14-LEASE", gap: "FAR-G14", area: "III.F Leases (lessee)", minutes: 18,
  title: "Lessee: classify the lease, measure it, roll it forward",
  task: "Kestrel Fabrication Co. (calendar year, US GAAP, public business entity) leased a CNC machine. Use the exhibits to complete the response grid. Round to the nearest dollar.",
  exhibits: [
    { name: "Lease abstract", body: `<table class="ex"><tr><th>Term</th><th>Detail</th></tr>
<tr><td>Commencement</td><td>January 1, 2027</td></tr>
<tr><td>Lease term</td><td>5 years, noncancelable, no renewal option</td></tr>
<tr><td>Payments</td><td>$50,000 per year, due January 1 (first payment at commencement)</td></tr>
<tr><td>Ownership transfer / purchase option</td><td>None / None</td></tr>
<tr><td>Residual value guarantee</td><td>None</td></tr>
<tr><td>Asset</td><td>Standard CNC machine, not specialized. Fair value $400,000. Economic life 8 years.</td></tr>
<tr><td>Initial direct costs paid by lessee</td><td>$3,000 broker commission, paid January 1, 2027</td></tr></table>` },
    { name: "Treasury memo", body: `<p><b>From:</b> Treasury<br><b>Re:</b> Discount rate</p><p>Our incremental borrowing rate for a 5-year collateralized loan of this size is <b>6%</b>. The lessor would not disclose the rate implicit in the lease. A trade magazine estimates lessors in this market earn about 5%, but that is not specific to this lease.</p>` },
    { name: "Email from CFO", body: `<p><b>From:</b> CFO</p><p>Just use the <i>lower</i> of the implicit rate and our borrowing rate. Lower rate means a bigger asset, and I'd rather be conservative. Also, if it's an operating lease, can we keep it off the balance sheet like the old days?</p>` },
    { name: "PV table (annuity due, 5 periods)", body: `<table class="ex"><tr><th>Rate</th><th>PV of annuity due of $1, 5 periods</th></tr><tr><td>5%</td><td>4.54595</td></tr><tr><td>6%</td><td>4.46511</td></tr><tr><td>7%</td><td>4.38721</td></tr></table>` }
  ],
  cells: [
    { id: "rate", type: "select", label: "Discount rate the lessee must use", options: ["5%", "6%", "Lower of 5% and 6%", "7%"], answer: "6%",
      explain: "ASC 842: use the rate implicit in the lease if readily determinable; otherwise the incremental borrowing rate. The lessor did not disclose it and a magazine estimate is not 'readily determinable', so 6%. The CFO's 'lower of' rule is not GAAP (your ACC423 CCK had this same error)." },
    { id: "class", type: "select", label: "Lease classification", options: ["Finance lease", "Operating lease"], answer: "Operating lease",
      explain: "None of the 5 finance criteria are met: no transfer, no purchase option, term 5/8 = 62.5% of economic life (below the 75% 'major part' guideline), PV of payments $223,255 = 55.8% of fair value (below the 90% 'substantially all' guideline), and the asset is not specialized." },
    { id: "liab0", type: "num", label: "Lease liability on January 1, 2027, right after the first payment", answer: 173255, tol: 5,
      explain: "PV of all 5 payments (annuity due) = $50,000 × 4.46511 = $223,255. The Jan 1 payment is made at commencement, so the liability left is $223,255 − $50,000 = $173,255 (= PV of the 4 remaining payments). Textbooks often show $223,255 first and then the payment the same day; the end result is the same." },
    { id: "rou0", type: "num", label: "ROU asset at commencement", answer: 226255, tol: 5,
      explain: "PV of payments $223,255 (remaining liability $173,255 + $50,000 paid at commencement) + initial direct costs $3,000 = $226,255. No incentives." },
    { id: "exp27", type: "num", label: "2027 lease cost reported in the income statement", answer: 50600, tol: 1,
      explain: "Operating lease = single straight-line cost: (5 × $50,000 + $3,000 IDC) / 5 = $50,600." },
    { id: "liab27", type: "num", label: "Lease liability at December 31, 2027", answer: 183650, tol: 5,
      explain: "$223,255 − $50,000 paid Jan 1 = $173,255; plus 6% accretion $10,395 = $183,650. (The 1/1/2028 payment has not happened yet.)" },
    { id: "rou27", type: "num", label: "ROU asset at December 31, 2027", answer: 186050, tol: 5,
      explain: "Operating lease ROU is the plug: amortization = straight-line cost $50,600 − accretion $10,395 = $40,205. $226,255 − $40,205 = $186,050. Check: liability $183,650 + unamortized IDC $2,400 = $186,050." },
    { id: "bs", type: "select", label: "Response to the CFO's off-balance-sheet question", options: ["Correct: operating leases stay off the balance sheet", "Wrong: ROU asset and lease liability are recognized for operating leases over 12 months", "Only the liability goes on the balance sheet", "Off balance sheet only if the lease is under 5 years"], answer: "Wrong: ROU asset and lease liability are recognized for operating leases over 12 months",
      explain: "Under ASC 842 lessees recognize an ROU asset and liability for all leases longer than 12 months. Only the short-term election (12 months or less, no reasonably certain purchase) stays off." },
    { id: "res", type: "research", label: "Research: which Codification Topic-Subtopic covers lessee accounting? (format 000-00)", answer: "842-20",
      explain: "ASC 842-20 is Leases > Lessees. (Paragraph-level research comes in v2 once you have the FASB free basic view open.)" }
  ]
},
{
  id: "TBS-G13-EPS", gap: "FAR-G13", area: "I.D Earnings per share", minutes: 18,
  title: "Basic and diluted EPS with a stock dividend, options and convertible bonds",
  task: "Calder Outfitters Inc. reports for calendar 2027. Compute the amounts in the response grid. Round shares to whole shares and EPS to two decimals.",
  exhibits: [
    { name: "Income and tax data", body: `<table class="ex"><tr><td>Net income, 2027</td><td>$1,200,000</td></tr><tr><td>Income tax rate</td><td>21%</td></tr></table>` },
    { name: "Equity rollforward", body: `<table class="ex"><tr><th>Date</th><th>Event</th></tr>
<tr><td>Jan 1</td><td>400,000 common shares outstanding</td></tr>
<tr><td>Apr 1</td><td>Issued 60,000 common shares for cash</td></tr>
<tr><td>Jul 1</td><td>Distributed a 10% stock dividend</td></tr>
<tr><td>Oct 1</td><td>Reacquired 20,000 common shares as treasury stock</td></tr>
<tr><td>All year</td><td>10,000 shares of 6%, $100 par, <b>cumulative</b> preferred stock outstanding. The board did <b>not</b> declare a preferred dividend in 2027.</td></tr></table>` },
    { name: "Option and bond notes", body: `<p><b>Options:</b> 30,000 options to buy common at $20, outstanding all year (counts already reflect the stock dividend). Average market price in 2027: <b>$25</b>. Year-end market price: <b>$30</b>.</p><p><b>Convertible bonds:</b> $1,000,000 face, 5%, issued at par in 2025, outstanding all year. Each $1,000 bond converts into 25 common shares (already adjusted for the stock dividend).</p>` },
    { name: "Controller's draft", body: `<p>"Preferred dividends weren't declared, so I didn't subtract them. For the options I used the year-end price of $30 since that's the latest number."</p>` }
  ],
  cells: [
    { id: "pref", type: "num", label: "Preferred dividends deducted for basic EPS", answer: 60000, tol: 0,
      explain: "Cumulative preferred: the current year's dividend ($100 × 10,000 × 6% = $60,000) is deducted whether or not declared. Noncumulative would be deducted only if declared." },
    { id: "waso", type: "num", label: "Weighted-average common shares (basic)", answer: 484500, tol: 0,
      explain: "Stock dividends are retroactive to shares outstanding before them. 400,000 × 1.10 × 12/12 = 440,000; 60,000 × 1.10 × 9/12 = 49,500; treasury (after the dividend) −20,000 × 3/12 = −5,000. Total 484,500." },
    { id: "basic", type: "num", label: "Basic EPS", answer: 2.35, tol: 0.005, dp: 2,
      explain: "($1,200,000 − $60,000) / 484,500 = $2.35." },
    { id: "opt", type: "num", label: "Incremental shares from options (treasury stock method)", answer: 6000, tol: 0,
      explain: "Use the AVERAGE price: proceeds 30,000 × $20 = $600,000 buy back $600,000 / $25 = 24,000 shares. Incremental = 6,000. The year-end price ($30) would give 10,000 — that's the trap your ACC423 Topic 8 DSM opener confused." },
    { id: "bondnum", type: "num", label: "Numerator add-back for the convertible bonds", answer: 39500, tol: 0,
      explain: "If-converted: add back after-tax interest $1,000,000 × 5% × (1 − 0.21) = $39,500." },
    { id: "bondsh", type: "num", label: "Shares added for the convertible bonds", answer: 25000, tol: 0,
      explain: "1,000 bonds × 25 shares = 25,000 shares, outstanding all year." },
    { id: "bonddil", type: "select", label: "Are the bonds dilutive?", options: ["Dilutive", "Antidilutive"], answer: "Dilutive",
      explain: "Incremental EPS = $39,500 / 25,000 = $1.58, below the running EPS after options ($1,140,000 / 490,500 = $2.32), so they reduce EPS: dilutive. Rank by incremental EPS: options ($0) first, then bonds." },
    { id: "diluted", type: "num", label: "Diluted EPS", answer: 2.29, tol: 0.005, dp: 2,
      explain: "($1,140,000 + $39,500) / (484,500 + 6,000 + 25,000) = $1,179,500 / 515,500 = $2.29." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for EPS overall guidance (000-00)", answer: "260-10",
      explain: "ASC 260-10 is Earnings Per Share > Overall." }
  ]
},
{
  id: "TBS-G19-TAX", gap: "FAR-G19", area: "III.D Income taxes", minutes: 20,
  title: "Tax provision: current, deferred, valuation allowance",
  task: "Ridgeback Logistics Corp. computes its 2027 income tax provision. One jurisdiction, enacted rate 21% for all years. Complete the grid.",
  exhibits: [
    { name: "Book-tax differences", body: `<table class="ex"><tr><th>Item</th><th>2027 amount</th></tr>
<tr><td>Pretax financial (book) income</td><td>$900,000</td></tr>
<tr><td>Tax depreciation in excess of book depreciation</td><td>$80,000</td></tr>
<tr><td>Warranty expense accrued for books</td><td>$50,000</td></tr>
<tr><td>Warranty costs actually paid (tax deduction)</td><td>$20,000</td></tr>
<tr><td>Interest on municipal bonds (tax-exempt)</td><td>$15,000</td></tr>
<tr><td>Fines paid to a regulator (never deductible)</td><td>$10,000</td></tr></table>` },
    { name: "Prior-year balances", body: `<table class="ex"><tr><th>At Dec 31, 2026</th><th>Cumulative difference</th><th>Balance</th></tr>
<tr><td>Depreciation (taxable temporary)</td><td>$200,000</td><td>DTL $42,000</td></tr>
<tr><td>Warranty reserve (deductible temporary)</td><td>$50,000</td><td>DTA $10,500</td></tr>
<tr><td>Valuation allowance</td><td>—</td><td>$0</td></tr></table>` },
    { name: "Management memo", body: `<p>Based on available evidence, it is <b>more likely than not that 25%</b> of the year-end deferred tax asset will <b>not</b> be realized. No uncertain tax positions.</p>` }
  ],
  cells: [
    { id: "c_dep", type: "select", label: "Classify: excess tax depreciation", options: ["Taxable temporary (DTL)", "Deductible temporary (DTA)", "Permanent"], answer: "Taxable temporary (DTL)", explain: "Lower taxable income now, higher later when book depreciation exceeds tax: future taxable amounts → DTL." },
    { id: "c_war", type: "select", label: "Classify: warranty accrual in excess of payments", options: ["Taxable temporary (DTL)", "Deductible temporary (DTA)", "Permanent"], answer: "Deductible temporary (DTA)", explain: "Expense on books now, deduction later when paid: future deductible amounts → DTA." },
    { id: "c_muni", type: "select", label: "Classify: municipal bond interest", options: ["Taxable temporary (DTL)", "Deductible temporary (DTA)", "Permanent"], answer: "Permanent", explain: "Never taxed. Permanent differences never reverse and create no deferred tax." },
    { id: "ti", type: "num", label: "2027 taxable income", answer: 845000, tol: 0,
      explain: "$900,000 − $15,000 muni + $10,000 fines − $80,000 extra depreciation + $30,000 net warranty ($50,000 accrued − $20,000 paid) = $845,000." },
    { id: "cur", type: "num", label: "Current income tax expense", answer: 177450, tol: 0, explain: "$845,000 × 21% = $177,450." },
    { id: "dtl", type: "num", label: "DTL at December 31, 2027", answer: 58800, tol: 0, explain: "Cumulative depreciation difference $200,000 + $80,000 = $280,000 × 21% = $58,800." },
    { id: "dta", type: "num", label: "Gross DTA at December 31, 2027 (before allowance)", answer: 16800, tol: 0, explain: "Warranty reserve $50,000 + $30,000 = $80,000 × 21% = $16,800." },
    { id: "va", type: "num", label: "Valuation allowance at December 31, 2027", answer: 4200, tol: 0, explain: "Reduce the DTA by the portion that is more likely than not (over 50% likely) NOT to be realized. Management says that portion is 25%: 25% × $16,800 = $4,200." },
    { id: "def", type: "num", label: "Deferred income tax expense (benefit)", answer: 14700, tol: 0,
      explain: "Increase in DTL $16,800 − increase in gross DTA $6,300 + increase in allowance $4,200 = $14,700 expense." },
    { id: "tot", type: "num", label: "Total income tax expense", answer: 192150, tol: 0,
      explain: "$177,450 + $14,700 = $192,150. Cross-check: ($900,000 − $15,000 + $10,000) × 21% = $187,950 + $4,200 allowance = $192,150." },
    { id: "net", type: "num", label: "Net deferred tax liability on the balance sheet (enter as a positive number)", answer: 46200, tol: 0,
      explain: "Same jurisdiction → offset and present one noncurrent amount: $58,800 − ($16,800 − $4,200) = $46,200 net DTL, noncurrent." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for income taxes overall (000-00)", answer: "740-10", explain: "ASC 740-10 is Income Taxes > Overall (includes valuation allowance and uncertain tax positions guidance)." }
  ]
},
{
  id: "TBS-G17-EQM", gap: "FAR-G17", area: "II.E.3 Equity method investments", minutes: 18,
  title: "Equity method: basis differences and journal entries",
  task: "On January 2, 2027, Harlow Industries bought 30% of the voting common stock of Penwick Co. and obtained significant influence. Complete the schedule and the journal entries for 2027.",
  exhibits: [
    { name: "Purchase details", body: `<table class="ex"><tr><td>Price paid (cash), Jan 2, 2027</td><td>$900,000</td></tr><tr><td>Penwick book value of net assets</td><td>$2,500,000</td></tr><tr><td>Building: fair value exceeds book value by</td><td>$200,000 (remaining life 10 years, straight-line)</td></tr><tr><td>All other assets and liabilities</td><td>Book value = fair value</td></tr></table>` },
    { name: "Penwick 2027 results", body: `<table class="ex"><tr><td>Net income</td><td>$400,000 (earned evenly)</td></tr><tr><td>Cash dividends declared and paid, Dec 15</td><td>$100,000</td></tr></table>` },
    { name: "Staff accountant note", body: `<p>"I booked the $30,000 dividend we got as dividend income, same as our other stock investments. And I amortized the goodwill over 10 years too."</p>` }
  ],
  cells: [
    { id: "sig", type: "select", label: "Ownership level and method", options: ["Fair value through net income (ASC 321)", "Equity method (ASC 323)", "Consolidation (ASC 810)"], answer: "Equity method (ASC 323)",
      explain: "20%–50% of voting stock creates a presumption of significant influence (rebuttable) → equity method, unless the fair value option is elected." },
    { id: "bv", type: "num", label: "Harlow's share of Penwick book value", answer: 750000, tol: 0, explain: "30% × $2,500,000 = $750,000." },
    { id: "bldg", type: "num", label: "Excess attributed to the building", answer: 60000, tol: 0, explain: "30% × $200,000 = $60,000." },
    { id: "gw", type: "num", label: "Equity method goodwill (implied)", answer: 90000, tol: 0, explain: "$900,000 − $750,000 − $60,000 = $90,000. Not amortized and not separately tested for impairment; the whole investment is tested for other-than-temporary decline." },
    { id: "inc", type: "num", label: "2027 equity in earnings of Penwick (net)", answer: 114000, tol: 0, explain: "30% × $400,000 = $120,000 − building excess amortization $60,000 / 10 = $6,000 → $114,000." },
    { id: "end", type: "num", label: "Investment balance at December 31, 2027", answer: 984000, tol: 0, explain: "$900,000 + $114,000 − $30,000 dividends = $984,000. Dividends reduce the investment; they are not income." },
    { id: "je", type: "je", label: "Journal entries, 2027 (Harlow's books)",
      accounts: ["Investment in Penwick", "Cash", "Equity in earnings of Penwick", "Dividend income", "Goodwill", "Building", "Retained earnings"],
      entries: [
        { ref: "1. Jan 2 — purchase", lines: [["Investment in Penwick", 900000, 0], ["Cash", 0, 900000]] },
        { ref: "2. Dec 31 — share of Penwick net income", lines: [["Investment in Penwick", 120000, 0], ["Equity in earnings of Penwick", 0, 120000]] },
        { ref: "3. Dec 15 — dividend received", lines: [["Cash", 30000, 0], ["Investment in Penwick", 0, 30000]] },
        { ref: "4. Dec 31 — amortize building basis difference", lines: [["Equity in earnings of Penwick", 6000, 0], ["Investment in Penwick", 0, 6000]] }
      ],
      explain: "Each entry is graded line by line (account + amount + side). The basis-difference amortization runs through the investment account, not a separate building or goodwill account. Dividends are a return of investment, never dividend income under the equity method." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for equity method investments overall (000-00)", answer: "323-10", explain: "ASC 323-10 is Investments—Equity Method and Joint Ventures > Overall." }
  ]
},
{
  id: "TBS-G01-PPE", gap: "FAR-G01", area: "II.D Property, plant and equipment", minutes: 20,
  title: "PP&E rollforward from source documents",
  task: "Use the invoices and the fixed-asset records of Saltmarsh Brewing Co. to prepare the 2027 PP&E rollforward. Straight-line, no salvage, depreciation to the month.",
  exhibits: [
    { name: "Fixed asset register 1/1/2027", body: `<table class="ex"><tr><th>Class</th><th>Cost</th><th>Accum. depr.</th><th>Life</th></tr><tr><td>Land</td><td>$300,000</td><td>—</td><td>—</td></tr><tr><td>Building</td><td>$1,500,000</td><td>$450,000</td><td>50 yrs</td></tr><tr><td>Equipment</td><td>$600,000</td><td>$240,000</td><td>10 yrs</td></tr></table>` },
    { name: "Invoice #4471 (Apr 1)", body: `<table class="ex"><tr><th>Description</th><th>Amount</th></tr><tr><td>Bottling line, model BX-9</td><td>$120,000</td></tr><tr><td>Freight in</td><td>$4,000</td></tr><tr><td>Installation and testing</td><td>$6,000</td></tr><tr><td>12-month maintenance contract</td><td>$3,000</td></tr><tr><th>Total paid</th><th>$133,000</th></tr></table><p>Placed in service April 1, 2027.</p>` },
    { name: "Disposal form (Jul 1)", body: `<p>Sold old canning machine for <b>$15,000</b> cash on July 1, 2027. Original cost $80,000, acquired January 1, 2021 (10-yr life). Accumulated depreciation at 1/1/2027: $48,000.</p>` },
    { name: "Land closing statement (Oct 1)", body: `<table class="ex"><tr><td>Purchase price, lot with old warehouse (to be razed)</td><td>$200,000</td></tr><tr><td>Demolition of old warehouse</td><td>$15,000</td></tr><tr><td>Salvage proceeds from demolition</td><td>($3,000)</td></tr></table><p>Lot will be used for a future parking area (land improvements not yet started).</p>` }
  ],
  cells: [
    { id: "neweq", type: "num", label: "Cost capitalized for the new bottling line", answer: 130000, tol: 0, explain: "Price + freight + installation = $130,000. All costs to get the asset ready for its intended use are capitalized. The maintenance contract is not." },
    { id: "maint", type: "select", label: "The $3,000 maintenance contract is", options: ["Capitalized to equipment", "Prepaid expense, expensed over 12 months", "Expensed as repairs immediately on April 1", "Capitalized to land improvements"], answer: "Prepaid expense, expensed over 12 months",
      explain: "It's a service for future periods: record a prepaid and expense it over the contract term ($2,250 in 2027)." },
    { id: "land", type: "num", label: "Land cost at December 31, 2027", answer: 512000, tol: 0, explain: "$300,000 + ($200,000 + $15,000 demolition − $3,000 salvage) = $512,000. Razing an old building on newly bought land is a land cost." },
    { id: "deprsold", type: "num", label: "2027 depreciation on the machine sold (to Jul 1)", answer: 4000, tol: 0, explain: "$80,000 / 10 × 6/12 = $4,000." },
    { id: "gl", type: "num", label: "Gain (loss) on sale — enter a loss as negative", answer: -13000, tol: 0,
      explain: "Book value at sale = $80,000 − ($48,000 + $4,000) = $28,000. $15,000 − $28,000 = ($13,000) loss. Watch the register: 6 years × $8,000 = $48,000 at 1/1/2027." },
    { id: "eqdep", type: "num", label: "2027 equipment depreciation expense (all equipment)", answer: 65750, tol: 0,
      explain: "Remaining old equipment $520,000 / 10 = $52,000 + sold machine $4,000 + new line $130,000 / 10 × 9/12 = $9,750 → $65,750." },
    { id: "eqend", type: "num", label: "Equipment cost at December 31, 2027", answer: 650000, tol: 0, explain: "$600,000 + $130,000 − $80,000 = $650,000." },
    { id: "eqad", type: "num", label: "Equipment accumulated depreciation at December 31, 2027", answer: 253750, tol: 0, explain: "$240,000 + $65,750 − $52,000 removed for the sold machine = $253,750." },
    { id: "bldad", type: "num", label: "Building accumulated depreciation at December 31, 2027", answer: 480000, tol: 0, explain: "$450,000 + $1,500,000 / 50 = $480,000." },
    { id: "totcost", type: "num", label: "Total PP&E at cost, December 31, 2027", answer: 2662000, tol: 0, explain: "Land $512,000 + Building $1,500,000 + Equipment $650,000 = $2,662,000." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for PP&E overall (000-00)", answer: "360-10", explain: "ASC 360-10 is Property, Plant, and Equipment > Overall." }
  ]
}
];
