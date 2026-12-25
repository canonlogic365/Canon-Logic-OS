// Canon CPA Review — REG sims. Original practice; keys re-derived in tests/verify.js.
// Indexed amounts (standard deduction etc.) are given as facts, so the sims test method, not memorized tables.
window.REG_SIMS = [
{
  id: "TBS-REG-1040", gap: "REG-IV.C", grp: "IV.C", area: "IV Individuals", minutes: 20,
  title: "Form 1040: gross income to taxable income",
  task: "Dana Ruiz is single, age 34, with no dependents. Compute the amounts below for the current year. Round to the nearest dollar.",
  exhibits: [
    { name: "Income", body: `<table class="ex"><tr><td>Wages (W-2)</td><td>$78,000</td></tr><tr><td>Interest on corporate bonds</td><td>$1,200</td></tr><tr><td>Interest on City of Austin bonds</td><td>$900</td></tr><tr><td>Qualified dividends</td><td>$2,000</td></tr><tr><td>Net profit, freelance design (Schedule C)</td><td>$20,000</td></tr><tr><td>Gift from her aunt</td><td>$5,000</td></tr><tr><td>State income tax refund (she took the standard deduction last year)</td><td>$600</td></tr></table>` },
    { name: "Payments and expenses", body: `<table class="ex"><tr><td>Student loan interest paid (no phase-out applies)</td><td>$2,500</td></tr><tr><td>Traditional IRA contribution (not covered by a workplace plan)</td><td>$4,000</td></tr><tr><td>State income tax withheld</td><td>$4,000</td></tr><tr><td>Real estate tax on her home</td><td>$2,500</td></tr><tr><td>Home mortgage interest (acquisition debt under $750,000)</td><td>$6,000</td></tr><tr><td>Cash gifts to her church</td><td>$1,500</td></tr><tr><td>Unreimbursed medical expenses</td><td>$5,000</td></tr></table>` },
    { name: "Given amounts", body: `<table class="ex"><tr><td>Standard deduction, single</td><td>$16,100</td></tr><tr><td>Self-employment tax</td><td>15.3% × 92.35% of net SE earnings (below the wage base)</td></tr><tr><td>QBI deduction</td><td>20% of qualified business income; she is under the threshold, and the taxable-income limit doesn't bind</td></tr></table>` }
  ],
  cells: [
    { id: "gi", type: "num", label: "Gross income", answer: 101200, tol: 0, explain: "$78,000 + $1,200 + $2,000 + $20,000 = $101,200. Excluded: muni interest, the gift, and the state refund (no tax benefit last year)." },
    { id: "se", type: "num", label: "Self-employment tax", answer: 2826, tol: 1, explain: "$20,000 × 92.35% = $18,470 × 15.3% = $2,826." },
    { id: "adj", type: "num", label: "Total deductions for AGI (adjustments)", answer: 7913, tol: 1, explain: "Half of SE tax $1,413 + student loan interest $2,500 + IRA $4,000 = $7,913." },
    { id: "agi", type: "num", label: "Adjusted gross income", answer: 93287, tol: 1, explain: "$101,200 − $7,913 = $93,287." },
    { id: "item", type: "num", label: "Total itemized deductions she could claim", answer: 14000, tol: 0, explain: "Taxes $6,500 (under the cap) + mortgage interest $6,000 + charity $1,500 = $14,000. Medical $5,000 is below the 7.5% floor ($6,997), so $0." },
    { id: "ded", type: "select", label: "She should deduct", options: ["The standard deduction of $16,100", "Itemized deductions of $14,000", "Both", "Neither; QBI replaces them"], answer: "The standard deduction of $16,100", explain: "Take the larger: $16,100 beats $14,000." },
    { id: "qbi", type: "num", label: "Qualified business income deduction", answer: 3717, tol: 2, explain: "QBI is reduced by the deductible half of SE tax: ($20,000 − $1,413) × 20% = $3,717." },
    { id: "ti", type: "num", label: "Taxable income", answer: 73470, tol: 3, explain: "$93,287 − $16,100 − $3,717 = $73,470." }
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
  task: "Halsey Corp., a calendar-year C corporation with $14 million of total assets, reports book net income of $410,000. Compute its federal taxable income and tax. Rate: 21%.",
  exhibits: [
    { name: "Items in book income", body: `<table class="ex"><tr><td>Federal income tax expense</td><td>$90,000</td></tr><tr><td>Municipal bond interest</td><td>$12,000</td></tr><tr><td>Dividends from a 15%-owned domestic corporation</td><td>$40,000</td></tr><tr><td>Business meals (50% deductible)</td><td>$8,000</td></tr><tr><td>Fines paid to a state agency</td><td>$3,000</td></tr><tr><td>Net capital loss</td><td>$7,000</td></tr><tr><td>Premiums on officer life insurance (Halsey is beneficiary)</td><td>$2,000</td></tr><tr><td>Charitable contributions (cash)</td><td>$45,000</td></tr></table>` },
    { name: "Depreciation", body: `<p>Tax depreciation exceeds book depreciation by $25,000.</p>` }
  ],
  cells: [
    { id: "pre", type: "num", label: "Taxable income before the charitable deduction and the DRD", answer: 524000, tol: 0, explain: "$410,000 + tax $90,000 − muni $12,000 + meals $4,000 + fines $3,000 − depreciation $25,000 + capital loss $7,000 + life insurance $2,000 + charity added back $45,000 = $524,000." },
    { id: "lim", type: "num", label: "Charitable contribution limit", answer: 52400, tol: 0, explain: "10% × $524,000 = $52,400." },
    { id: "char", type: "num", label: "Charitable deduction allowed", answer: 45000, tol: 0, explain: "$45,000 is under the limit, so it's all deductible." },
    { id: "drd", type: "num", label: "Dividends-received deduction", answer: 20000, tol: 0, explain: "Under 20% owned: 50% × $40,000 = $20,000." },
    { id: "ti", type: "num", label: "Taxable income", answer: 459000, tol: 0, explain: "$524,000 − $45,000 − $20,000 = $459,000." },
    { id: "tax", type: "num", label: "Federal income tax", answer: 96390, tol: 0, explain: "21% × $459,000 = $96,390." },
    { id: "cap", type: "select", label: "The $7,000 net capital loss", options: ["Is carried back 3 years and forward 5 years as a short-term capital loss", "Is deducted up to $3,000 this year", "Is carried forward indefinitely", "Is deducted in full against ordinary income"], answer: "Is carried back 3 years and forward 5 years as a short-term capital loss", explain: "Corporations can't deduct net capital losses against ordinary income." },
    { id: "m3", type: "select", label: "Halsey reconciles book and taxable income on", options: ["Schedule M-3", "Schedule M-1", "Schedule M-2 only", "No schedule; it's optional"], answer: "Schedule M-3", explain: "Corporations with total assets of $10 million or more file Schedule M-3." }
  ]
}
];
