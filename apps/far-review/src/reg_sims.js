// Canon CPA Review — REG sims. Original practice; keys re-derived in tests/verify.js.
// Indexed amounts (standard deduction etc.) are given as facts, so the sims test method, not memorized tables.
window.REG_SIMS = [
{
  id: "TBS-REG-1040", gap: "REG-IV.C", grp: "IV.C", area: "IV Individuals", minutes: 20,
  title: "Form 1040: gross income to taxable income",
  task: "Dana Ruiz is single, age 34, with no dependents. Compute her 2026 amounts. Round to the nearest dollar.",
  exhibits: [
    { name: "Income", body: `<table class="ex"><tr><td>Wages (W-2)</td><td>$78,000</td></tr><tr><td>Interest on corporate bonds</td><td>$1,200</td></tr><tr><td>Interest on City of Austin bonds</td><td>$900</td></tr><tr><td>Qualified dividends</td><td>$2,000</td></tr><tr><td>Net profit, freelance design (Schedule C)</td><td>$20,000</td></tr><tr><td>Gift from her aunt</td><td>$5,000</td></tr><tr><td>State income tax refund (she took the standard deduction last year)</td><td>$600</td></tr></table>` },
    { name: "Payments and expenses", body: `<table class="ex"><tr><td>Student loan interest paid (no phase-out applies)</td><td>$2,500</td></tr><tr><td>Traditional IRA contribution (not covered by a workplace plan)</td><td>$4,000</td></tr><tr><td>State income tax withheld</td><td>$4,000</td></tr><tr><td>Real estate tax on her home</td><td>$2,500</td></tr><tr><td>Home mortgage interest (acquisition debt under $750,000)</td><td>$6,000</td></tr><tr><td>Cash gifts to her church (a public charity)</td><td>$1,500</td></tr><tr><td>Unreimbursed medical expenses</td><td>$5,000</td></tr></table>` },
    { name: "Given amounts", body: `<table class="ex"><tr><td>Standard deduction, single (2026)</td><td>$16,100</td></tr><tr><td>Charitable deduction for non-itemizers (2026)</td><td>Up to $1,000 of cash gifts to public charities</td></tr><tr><td>Floor on itemized charitable gifts (2026)</td><td>0.5% of AGI</td></tr><tr><td>Self-employment tax</td><td>15.3% × 92.35% of net SE earnings (below the wage base)</td></tr><tr><td>QBI deduction</td><td>20% of qualified business income; she is under the threshold, and the taxable-income limit doesn't bind</td></tr></table>` }
  ],
  cells: [
    { id: "gi", type: "num", label: "Gross income", answer: 101200, tol: 0, explain: "$78,000 + $1,200 + $2,000 + $20,000 = $101,200. Excluded: muni interest, the gift, and the state refund (no tax benefit last year)." },
    { id: "se", type: "num", label: "Self-employment tax", answer: 2826, tol: 1, explain: "$20,000 × 92.35% = $18,470 × 15.3% = $2,826." },
    { id: "adj", type: "num", label: "Total deductions for AGI (adjustments)", answer: 7913, tol: 1, explain: "Half of SE tax $1,413 + student loan interest $2,500 + IRA $4,000 = $7,913." },
    { id: "agi", type: "num", label: "Adjusted gross income", answer: 93287, tol: 1, explain: "$101,200 − $7,913 = $93,287." },
    { id: "item", type: "num", label: "Total itemized deductions she could claim", answer: 13534, tol: 1, explain: "Taxes $6,500 (under the cap) + mortgage interest $6,000 + charity above the 0.5% floor ($1,500 − $466 = $1,034) = $13,534. Medical $5,000 is below the 7.5% floor ($6,997), so $0." },
    { id: "ded", type: "select", label: "She should deduct", options: ["The standard deduction of $16,100", "Itemized deductions of $13,534", "Both", "Neither; QBI replaces them"], answer: "The standard deduction of $16,100", explain: "Take the larger: $16,100 beats $13,534." },
    { id: "nonitem", type: "num", label: "Charitable deduction she gets on top of the standard deduction", answer: 1000, tol: 0, explain: "From 2026, non-itemizers deduct up to $1,000 of cash gifts to public charities: the lower of $1,500 or $1,000." },
    { id: "qbi", type: "num", label: "Qualified business income deduction", answer: 3717, tol: 2, explain: "QBI is reduced by the deductible half of SE tax: ($20,000 − $1,413) × 20% = $3,717." },
    { id: "ti", type: "num", label: "Taxable income", answer: 72470, tol: 3, explain: "$93,287 − $16,100 − $1,000 − $3,717 = $72,470." }
  ]
},
{
  id: "TBS-REG-PSHIP", gap: "REG-V.D", grp: "V.D", area: "V Entities", minutes: 18,
  title: "Partner basis: contribution with a mortgage, then a year of activity",
  task: "On January 1, Lee contributes land to the LRT Partnership for a one-third interest. The other two partners contribute cash. Compute Lee's amounts for the year.",
  exhibits: [
    { name: "Lee's contribution", body: `<table class="ex"><tr><td>Land, Lee's adjusted basis</td><td>$50,000</td></tr><tr><td>Fair value</td><td>$120,000</td></tr><tr><td>Mortgage on the land, assumed by the partnership</td><td>$36,000 (the partnership's only liability on January 1)</td></tr><tr><td>Lee's holding period for the land</td><td>6 years (investment property)</td></tr></table>` },
    { name: "Partnership results, whole year (Lee's share is 1/3)", body: `<table class="ex"><tr><td>Ordinary business income</td><td>$60,000</td></tr><tr><td>Tax-exempt interest</td><td>$3,000</td></tr><tr><td>Long-term capital gain</td><td>$9,000</td></tr><tr><td>Charitable contributions</td><td>$6,000</td></tr><tr><td>Cash distributed to Lee</td><td>$15,000</td></tr><tr><td>Partnership liabilities, December 31 (all recourse, shared equally)</td><td>$45,000</td></tr></table>` }
  ],
  cells: [
    { id: "relief", type: "num", label: "Net liability relief to Lee on the contribution", answer: 24000, tol: 0, explain: "Lee is relieved of $36,000 and picks up a 1/3 share ($12,000): net $24,000." },
    { id: "gain", type: "num", label: "Gain Lee recognizes on the contribution", answer: 0, tol: 0, explain: "Net relief $24,000 is less than Lee's $50,000 basis, so no gain (a gain arises only if net relief exceeds basis)." },
    { id: "init", type: "num", label: "Lee's initial outside basis", answer: 26000, tol: 0, explain: "$50,000 − $24,000 = $26,000." },
    { id: "inside", type: "num", label: "Partnership's basis in the land", answer: 50000, tol: 0, explain: "Carryover basis: $50,000." },
    { id: "hp", type: "select", label: "Lee's holding period for the partnership interest", options: ["Includes Lee's 6 years for the land (tacks)", "Starts January 1", "Short-term until 12 months pass", "Not relevant"], answer: "Includes Lee's 6 years for the land (tacks)", explain: "For a capital or Section 1231 asset contributed, the partner's holding period tacks." },
    { id: "ltcg", type: "select", label: "Lee's share of the long-term capital gain is reported", options: ["Separately, as long-term capital gain", "As part of ordinary business income", "Not at all until distributed", "As self-employment income"], answer: "Separately, as long-term capital gain", explain: "Character flows through; it's a separately stated item." },
    { id: "end", type: "num", label: "Lee's outside basis, December 31", answer: 36000, tol: 0, explain: "$26,000 + income $20,000 + exempt $1,000 + LTCG $3,000 + liability increase share $3,000 − distribution $15,000 − charity $2,000 = $36,000." }
  ]
},
{
  id: "TBS-REG-SCORP", gap: "REG-V.C", grp: "V.C", area: "V Entities", minutes: 18,
  title: "S corporation: basis ordering, loss limit and restoration",
  task: "Morgan owns 100% of Fernway Inc., a calendar-year S corporation with no accumulated E&P. Work through Year 1 and Year 2.",
  exhibits: [
    { name: "Morgan's basis, start of Year 1", body: `<table class="ex"><tr><td>Stock basis</td><td>$15,000</td></tr><tr><td>Loan Morgan made directly to Fernway (debt basis)</td><td>$10,000</td></tr></table>` },
    { name: "Year 1", body: `<table class="ex"><tr><td>Ordinary business loss</td><td>$32,000</td></tr><tr><td>Tax-exempt interest</td><td>$2,000</td></tr><tr><td>Cash distribution to Morgan</td><td>$4,000</td></tr></table>` },
    { name: "Year 2", body: `<table class="ex"><tr><td>Ordinary business income</td><td>$12,000</td></tr><tr><td>No distributions</td><td></td></tr></table>` },
    { name: "Note from Morgan", body: `<p>"I lent the company money from a bank loan the company guaranteed. Can I count the bank's money as my basis too?" (Assume the loan in the exhibit is Morgan's own funds.)</p>` }
  ],
  cells: [
    { id: "pre", type: "num", label: "Year 1 stock basis after income and the distribution, before the loss", answer: 13000, tol: 0, explain: "$15,000 + $2,000 − $4,000 = $13,000. The distribution is tax-free because it doesn't exceed basis." },
    { id: "ded", type: "num", label: "Year 1 loss Morgan can deduct", answer: 23000, tol: 0, explain: "Stock $13,000 + debt $10,000 = $23,000." },
    { id: "cf", type: "num", label: "Year 1 suspended loss carried forward", answer: 9000, tol: 0, explain: "$32,000 − $23,000 = $9,000." },
    { id: "y2debt", type: "num", label: "Year 2 debt basis after the $12,000 income (before the suspended loss)", answer: 10000, tol: 0, explain: "Net income restores debt basis first, up to its original $10,000." },
    { id: "y2stock", type: "num", label: "Year 2 stock basis after the income (before the suspended loss)", answer: 2000, tol: 0, explain: "$12,000 − $10,000 used to restore debt = $2,000 to stock." },
    { id: "y2ded", type: "num", label: "Year 2 deduction for the suspended loss", answer: 9000, tol: 0, explain: "Basis available $12,000 ≥ $9,000, so all of it is deductible." },
    { id: "guar", type: "select", label: "A shareholder guarantee of a bank loan to the S corporation", options: ["Does not create debt basis", "Creates debt basis equal to the guarantee", "Creates stock basis", "Creates basis only for passive losses"], answer: "Does not create debt basis", explain: "Debt basis requires a bona fide loan from the shareholder. A guarantee alone doesn't count until the shareholder pays." }
  ]
},
{
  id: "TBS-REG-CCORP", gap: "REG-V.B", grp: "V.B", area: "V Entities", minutes: 20,
  title: "C corporation: book income to taxable income and tax",
  task: "Halsey Corp., a calendar-year C corporation with $14 million of total assets, reports 2026 book net income of $410,000. Compute its federal taxable income and tax. Rate: 21%.",
  exhibits: [
    { name: "Items in book income", body: `<table class="ex"><tr><td>Federal income tax expense</td><td>$90,000</td></tr><tr><td>Municipal bond interest</td><td>$12,000</td></tr><tr><td>Dividends from a 15%-owned domestic corporation</td><td>$40,000</td></tr><tr><td>Business meals (50% deductible)</td><td>$8,000</td></tr><tr><td>Fines paid to a state agency</td><td>$3,000</td></tr><tr><td>Net capital loss</td><td>$7,000</td></tr><tr><td>Premiums on officer life insurance (Halsey is beneficiary)</td><td>$2,000</td></tr><tr><td>Charitable contributions (cash)</td><td>$45,000</td></tr></table>` },
    { name: "Depreciation", body: `<p>Tax depreciation exceeds book depreciation by $25,000.</p>` }
  ],
  cells: [
    { id: "pre", type: "num", label: "Taxable income before the charitable deduction and the DRD", answer: 524000, tol: 0, explain: "$410,000 + tax $90,000 − muni $12,000 + meals $4,000 + fines $3,000 − depreciation $25,000 + capital loss $7,000 + life insurance $2,000 + charity added back $45,000 = $524,000." },
    { id: "floor", type: "num", label: "1% charitable floor (2026 and later)", answer: 5240, tol: 0, explain: "1% × $524,000 = $5,240. Only gifts above this count." },
    { id: "lim", type: "num", label: "10% charitable ceiling", answer: 52400, tol: 0, explain: "10% × $524,000 = $52,400." },
    { id: "char", type: "num", label: "Charitable deduction allowed", answer: 39760, tol: 0, explain: "$45,000 − $5,240 floor = $39,760, under the $52,400 ceiling. The $5,240 under the floor is generally lost when gifts stay under the ceiling." },
    { id: "drd", type: "num", label: "Dividends-received deduction", answer: 20000, tol: 0, explain: "Under 20% owned: 50% × $40,000 = $20,000." },
    { id: "ti", type: "num", label: "Taxable income", answer: 464240, tol: 0, explain: "$524,000 − $39,760 − $20,000 = $464,240." },
    { id: "tax", type: "num", label: "Federal income tax", answer: 97490, tol: 1, explain: "21% × $464,240 = $97,490." },
    { id: "cap", type: "select", label: "The $7,000 net capital loss", options: ["Is carried back 3 years and forward 5 years as a short-term capital loss", "Is deducted up to $3,000 this year", "Is carried forward indefinitely", "Is deducted in full against ordinary income"], answer: "Is carried back 3 years and forward 5 years as a short-term capital loss", explain: "Corporations can't deduct net capital losses against ordinary income." },
    { id: "m3", type: "select", label: "Halsey reconciles book and taxable income on", options: ["Schedule M-3", "Schedule M-1", "Schedule M-2 only", "No schedule; it's optional"], answer: "Schedule M-3", explain: "Corporations with total assets of $10 million or more file Schedule M-3." }
  ]
}
,{
  id: "TBS-REG-BASIS", gap: "REG-III.B", grp: "III.B", area: "III Property transactions", minutes: 18,
  title: "Basis of business assets and first-year cost recovery",
  task: "Bryce Ortega opened a sole proprietorship on July 1, 2026. Compute the basis and 2026 deduction amounts. Round to the nearest dollar.",
  exhibits: [
    { name: "Machine", body: `<table class="ex"><tr><td>Price</td><td>$48,000</td></tr><tr><td>Sales tax</td><td>$3,000</td></tr><tr><td>Delivery</td><td>$1,000</td></tr><tr><td>Installation</td><td>$2,000</td></tr><tr><td>Placed in service</td><td>July 2026; 7-year MACRS, half-year convention</td></tr><tr><td>Elections</td><td>Bryce elects out of bonus depreciation and takes no Section 179. Year-1 7-year rate: 14.29%.</td></tr></table>` },
    { name: "Other assets", body: `<table class="ex"><tr><td>Personal car converted to 100% business use</td><td>Cost $30,000; fair value at conversion $18,000</td></tr><tr><td>Building lot received as a gift from his father</td><td>Father's basis $40,000; fair value at the gift $52,000; no gift tax paid</td></tr><tr><td>Stock</td><td>Bought 100 shares at $50 on March 1; sold them at $40 on March 10; bought 100 shares of the same stock at $42 on March 20</td></tr></table>` },
    { name: "Startup costs", body: `<p>Bryce spent $53,000 investigating and setting up the business before it opened July 1, 2026. He elects to deduct and amortize startup costs. Rule: deduct up to $5,000, reduced dollar for dollar above $50,000; amortize the rest over 180 months from the month the business starts.</p>` }
  ],
  cells: [
    { id: "mach", type: "num", label: "Basis of the machine", answer: 54000, tol: 0, explain: "All costs to buy it and get it ready: $48,000 + $3,000 + $1,000 + $2,000 = $54,000." },
    { id: "dep", type: "num", label: "2026 MACRS depreciation on the machine", answer: 7717, tol: 1, explain: "$54,000 × 14.29% = $7,717." },
    { id: "bonus", type: "select", label: "If Bryce had not elected out, bonus depreciation on the machine would be", options: ["100% of basis, because it was acquired after January 19, 2025", "40% of basis", "60% of basis", "Not allowed for a sole proprietor"], answer: "100% of basis, because it was acquired after January 19, 2025", explain: "The 2025 law made 100% bonus permanent for qualified property acquired after January 19, 2025." },
    { id: "car", type: "num", label: "Depreciable basis of the car", answer: 18000, tol: 0, explain: "Converted personal-use property: the lower of adjusted basis ($30,000) or fair value at conversion ($18,000)." },
    { id: "lot", type: "num", label: "Basis of the gifted lot", answer: 40000, tol: 0, explain: "Fair value exceeds the donor's basis, so the donee takes the donor's $40,000 (no gift tax adjustment)." },
    { id: "wash", type: "num", label: "Basis of the 100 shares bought March 20", answer: 5200, tol: 0, explain: "The $1,000 loss is a wash sale (repurchase within 30 days), so it's added to the new shares: $4,200 + $1,000 = $5,200." },
    { id: "start", type: "num", label: "Total 2026 startup cost deduction", answer: 3700, tol: 0, explain: "Immediate: $5,000 − ($53,000 − $50,000) = $2,000. Amortize $51,000 / 180 × 6 months = $1,700. Total $3,700." }
  ]
},
{
  id: "TBS-REG-CONTRACT", gap: "REG-II.B", grp: "II.B", area: "II Business law", minutes: 15,
  title: "Contract formation, agency authority and remedies",
  task: "Read the timeline for Corbin Supply (a merchant) and answer each question.",
  exhibits: [
    { name: "Timeline", body: `<table class="ex"><tr><td>Feb 1</td><td>Corbin's sales manager signs a letter to Reyes Builders: "We will sell you 2,000 tiles at $10 each. This offer stays open until April 1."</td></tr><tr><td>Feb 20</td><td>Corbin emails Reyes revoking the offer.</td></tr><tr><td>Mar 5</td><td>Reyes mails a signed acceptance. It arrives Mar 8.</td></tr><tr><td>Mar 6</td><td>Corbin fires its buyer, Dale. Corbin's regular vendors are not told.</td></tr><tr><td>Mar 9</td><td>Dale orders $6,000 of grout for Corbin from a vendor he has used for years.</td></tr><tr><td>Mar 15</td><td>Corbin refuses to deliver the tiles. Reyes buys equivalent tiles elsewhere for $23,500 in a reasonable, good-faith purchase and spends $400 on extra freight.</td></tr></table>` }
  ],
  cells: [
    { id: "law", type: "select", label: "The tile deal is governed by", options: ["UCC Article 2 (sale of goods)", "Common law (services)", "UCC Article 9", "The statute of frauds only"], answer: "UCC Article 2 (sale of goods)", explain: "Tiles are goods." },
    { id: "rev", type: "select", label: "Corbin's February 20 revocation is", options: ["Ineffective: it was a merchant's firm offer", "Effective when sent", "Effective when received", "Effective because there was no consideration"], answer: "Ineffective: it was a merchant's firm offer", explain: "A merchant's signed written assurance to hold an offer open is irrevocable for the stated time, up to three months (UCC 2-205). Feb 1 to Apr 1 is under three months." },
    { id: "when", type: "select", label: "The contract was formed on", options: ["March 5, when the acceptance was mailed", "March 8, when it arrived", "February 1", "No contract was formed"], answer: "March 5, when the acceptance was mailed", explain: "Mailbox rule: an acceptance by a reasonable means is effective when sent." },
    { id: "grout", type: "select", label: "Is Corbin bound by Dale's March 9 grout order?", options: ["Yes, by apparent authority, because the vendor had no notice", "No, Dale's authority ended when he was fired", "Only if Corbin ratifies it", "Only if the order was in writing"], answer: "Yes, by apparent authority, because the vendor had no notice", explain: "Apparent authority continues for third parties who dealt with the agent until they get notice of termination." },
    { id: "dmg", type: "num", label: "Reyes's damages from Corbin (cover)", answer: 3900, tol: 0, explain: "Cover price $23,500 − contract price $20,000 + incidental $400 = $3,900 (UCC 2-712)." },
    { id: "sof", type: "select", label: "Does the statute of frauds block Reyes's claim?", options: ["No: Corbin's signed letter satisfies it", "Yes: there's no writing signed by Reyes", "Yes: goods over $500 need a notarized contract", "No: the statute of frauds doesn't apply to merchants"], answer: "No: Corbin's signed letter satisfies it", explain: "Goods of $500 or more need a writing signed by the party being sued. Corbin signed the offer letter." }
  ]
},
{
  id: "TBS-REG-PASSIVE", gap: "REG-IV.D", grp: "IV.D", area: "IV Individuals", minutes: 16,
  title: "Passive activity and at-risk limits",
  task: "Kim Tran's 2026 modified AGI (before any passive losses) is $130,000. Apply the loss limits in order.",
  exhibits: [
    { name: "Activities", body: `<table class="ex"><tr><td>Rental duplex (Kim actively participates; not a real estate professional)</td><td>Loss $30,000</td></tr><tr><td>Limited partnership interest (no participation)</td><td>Income $6,000</td></tr><tr><td>Graphic design LLC (Kim materially participates)</td><td>Kim's share of loss $9,000. Kim's basis $8,000, of which $3,000 comes from nonrecourse debt (not qualified real property financing)</td></tr></table>` },
    { name: "Rule reminder", body: `<p>Rental real estate allowance for active participants: up to $25,000, reduced by 50% of modified AGI above $100,000.</p>` }
  ],
  cells: [
    { id: "net", type: "num", label: "Net passive loss before the rental allowance", answer: 24000, tol: 0, explain: "Rental loss $30,000 − passive income $6,000 = $24,000." },
    { id: "allow", type: "num", label: "Rental allowance Kim can use against nonpassive income", answer: 10000, tol: 0, explain: "$25,000 − 50% × ($130,000 − $100,000) = $10,000." },
    { id: "susp", type: "num", label: "Suspended rental loss carried forward", answer: 14000, tol: 0, explain: "$24,000 − $10,000 = $14,000." },
    { id: "basis", type: "num", label: "Design LLC loss allowed by the basis limit", answer: 8000, tol: 0, explain: "Losses can't exceed basis: $8,000." },
    { id: "atrisk", type: "num", label: "Design LLC loss Kim can deduct after the at-risk limit", answer: 5000, tol: 0, explain: "At-risk excludes the $3,000 of nonrecourse debt: $8,000 − $3,000 = $5,000. Material participation means the passive rules don't limit it further." },
    { id: "disp", type: "select", label: "If Kim sells the duplex to an unrelated buyer next year, the suspended rental losses", options: ["Become fully deductible", "Are lost", "Can only offset the gain on the sale", "Carry over to the buyer"], answer: "Become fully deductible", explain: "A fully taxable disposition of the entire interest to an unrelated party frees suspended passive losses." }
  ]
},
{
  id: "TBS-REG-FILING", gap: "REG-IV.F", grp: "IV.F", area: "IV Individuals", minutes: 15,
  title: "Filing status, dependents and credits",
  task: "Alex Moreno is unmarried, with 2026 AGI of $70,000 (below every phase-out here). Determine the status and credits.",
  exhibits: [
    { name: "Household", body: `<table class="ex"><tr><td>Son, age 17 at year-end</td><td>Lived with Alex all year; Alex provides all support</td></tr><tr><td>Daughter, age 20</td><td>Full-time first-year college student; lived with Alex except while at school; Alex provides all support</td></tr><tr><td>Alex's mother</td><td>Lives in a nursing home Alex pays for; her gross income is $3,000; Alex provides over half her support</td></tr><tr><td>Home</td><td>Alex pays all costs of the home</td></tr></table>` },
    { name: "Expenses and given amounts", body: `<table class="ex"><tr><td>Daughter's qualified tuition and books</td><td>$4,600</td></tr><tr><td>Child tax credit</td><td>Qualifying child under age 17 at year-end</td></tr><tr><td>Credit for other dependents</td><td>$500 per dependent who doesn't qualify for the child tax credit</td></tr><tr><td>American Opportunity credit</td><td>100% of the first $2,000 + 25% of the next $2,000; 40% refundable</td></tr></table>` }
  ],
  cells: [
    { id: "status", type: "select", label: "Alex's filing status", options: ["Head of household", "Single", "Qualifying surviving spouse", "Married filing separately"], answer: "Head of household", explain: "Unmarried, pays the cost of a home where qualifying children live (temporary absence at school counts as living there)." },
    { id: "ctc", type: "num", label: "Number of children qualifying for the child tax credit", answer: 0, tol: 0, explain: "The son is 17 at year-end, so he's not under 17. The daughter is 20." },
    { id: "odc", type: "num", label: "Credit for other dependents", answer: 1500, tol: 0, explain: "Son, daughter (qualifying child as a student under 24) and mother (qualifying relative: income under the exemption amount, over half support): 3 × $500 = $1,500." },
    { id: "aotc", type: "num", label: "American Opportunity credit", answer: 2500, tol: 0, explain: "$2,000 + 25% × $2,000 = $2,500 (the maximum; expenses above $4,000 don't add more)." },
    { id: "ref", type: "num", label: "Refundable part of the American Opportunity credit", answer: 1000, tol: 0, explain: "40% × $2,500 = $1,000." },
    { id: "nonref", type: "num", label: "Total nonrefundable credits from these items", answer: 3000, tol: 0, explain: "Other dependents $1,500 + nonrefundable AOTC $1,500 = $3,000." }
  ]
},
{
  id: "TBS-REG-CAPGAIN", gap: "REG-IV.A", grp: "IV.A", area: "IV Individuals", minutes: 20,
  title: "Capital gains and losses: gifts, inheritance, digital assets, wash sale",
  task: "Jordan Pike is single. Using the 2026 sales below, compute Jordan's capital gain amounts. Enter losses as positive numbers where the label says loss.",
  exhibits: [
    { name: "2026 sales", body: `<table class="ex"><tr><th>Item</th><th>Facts</th></tr><tr><td>1. Stock A</td><td>Bought March 1, 2025 for $10,000; sold February 15, 2026 for $14,000</td></tr><tr><td>2. Stock B (gift)</td><td>Gifted in 2024. Donor's basis $20,000; value at the gift $15,000. Sold for $17,000</td></tr><tr><td>3. Stock C (gift)</td><td>Donor bought it in 2015 for $6,000; value at the gift (January 2026) $9,000. Sold June 2026 for $11,000. No gift tax was paid</td></tr><tr><td>4. Land (inherited)</td><td>Decedent's basis $40,000; value at death (April 2026) $90,000. Sold October 2026 for $85,000</td></tr><tr><td>5. Bitcoin</td><td>Bought in 2023 for $3,000. Used in August 2026 to buy a personal laptop worth $8,000</td></tr><tr><td>6. Stock D</td><td>Bought January 10, 2026 for $30,000; sold September 1, 2026 for $18,000. Bought the same stock again on September 20, 2026 for $19,000</td></tr><tr><td>7. Personal car</td><td>Bought for $25,000; sold for $18,000</td></tr></table>` },
    { name: "Carryover", body: `<p>Short-term capital loss carryover from 2025: $15,000.</p>` }
  ],
  cells: [
    { id: "b", type: "num", label: "Gain or loss recognized on Stock B (enter 0 if none)", answer: 0, tol: 0, explain: "Gain basis $20,000 gives a loss; loss basis $15,000 gives a gain. $17,000 sits between them, so neither." },
    { id: "c", type: "num", label: "Gain on Stock C", answer: 5000, tol: 0, explain: "Gain basis = donor's $6,000: $11,000 − $6,000 = $5,000. Long-term: the donor's holding period since 2015 tacks on." },
    { id: "land", type: "num", label: "Loss on the inherited land", answer: 5000, tol: 0, explain: "Basis is the value at death, $90,000: $85,000 − $90,000 = $5,000 loss." },
    { id: "landc", type: "select", label: "Character of the land loss", options: ["Long-term", "Short-term", "Ordinary", "Not deductible"], answer: "Long-term", explain: "Inherited property is treated as held more than 1 year, even though Jordan held it 6 months." },
    { id: "btc", type: "num", label: "Gain on the bitcoin", answer: 5000, tol: 0, explain: "Spending a digital asset is a disposition: $8,000 − $3,000 = $5,000 long-term gain." },
    { id: "dbasis", type: "num", label: "Basis of the Stock D shares bought September 20", answer: 31000, tol: 0, explain: "Wash sale: the $12,000 loss is disallowed and added to the $19,000 cost." },
    { id: "car", type: "select", label: "The $7,000 loss on the personal car", options: ["Not deductible", "Short-term capital loss", "Long-term capital loss", "Ordinary loss"], answer: "Not deductible", explain: "Losses on personal-use property aren't deductible." },
    { id: "st", type: "num", label: "Net short-term capital loss, after the carryover", answer: 11000, tol: 0, explain: "Stock A gain $4,000 (held under a year) − carryover $15,000 = $11,000 loss. Stock D's loss is disallowed." },
    { id: "lt", type: "num", label: "Net long-term capital gain", answer: 5000, tol: 0, explain: "Stock C $5,000 + bitcoin $5,000 − land $5,000 = $5,000." },
    { id: "ded", type: "num", label: "Capital loss deducted against ordinary income", answer: 3000, tol: 0, explain: "Net loss $11,000 − $5,000 = $6,000; the limit is $3,000." },
    { id: "cf", type: "num", label: "Capital loss carried to 2027", answer: 3000, tol: 0, explain: "$6,000 − $3,000 = $3,000, carried forward as short-term." }
  ]
}
];
