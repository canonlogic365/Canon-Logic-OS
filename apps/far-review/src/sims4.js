// Canon CPA Review — sims batch 4: groups that had no sim. Original practice; keys re-derived in tests/verify.js.
window.FAR_SIMS.push(
{
  id: "TBS-IIB-CECL", gap: "FAR-OTHER", grp: "II.B", area: "II.B Trade receivables", minutes: 16,
  title: "CECL allowance rollforward and a factoring sale",
  task: "Complete Redfield Supply's December 31, 2027 receivables work. Redfield uses an aging (loss-rate) method for expected credit losses.",
  exhibits: [
    { name: "Aging and loss rates", body: `<table class="ex"><tr><th>Bucket</th><th>Balance</th><th>Expected loss rate</th></tr><tr><td>Current</td><td>$400,000</td><td>1%</td></tr><tr><td>1–30 days past due</td><td>$120,000</td><td>4%</td></tr><tr><td>31–60 days</td><td>$60,000</td><td>10%</td></tr><tr><td>61–90 days</td><td>$25,000</td><td>25%</td></tr><tr><td>Over 90 days</td><td>$15,000</td><td>50%</td></tr></table><p class="small">Loss rates already include management's reasonable and supportable forecast.</p>` },
    { name: "Allowance activity, 2027", body: `<table class="ex"><tr><td>Allowance, January 1 (credit)</td><td>$22,000</td></tr><tr><td>Accounts written off during 2027</td><td>$18,500</td></tr><tr><td>Recoveries of accounts written off in 2026</td><td>$2,300</td></tr><tr><td>Credit loss expense booked so far in 2027</td><td>$0</td></tr></table>` },
    { name: "Factoring memo", body: `<p>On December 1, Redfield transferred $50,000 of receivables (not in the aging above) to Northgate Capital <b>without recourse</b>. Northgate can pledge or sell them, and Redfield kept no control. Northgate charged a 3% fee and held back 5% of the face amount for returns, payable to Redfield in January.</p>` },
    { name: "Email from the controller", body: `<p>"Last year we used 2% of sales for bad debts. Sales were $3.1 million this year, so just book $62,000 and move on."</p>` }
  ],
  cells: [
    { id: "req", type: "num", label: "Required allowance for credit losses at December 31", answer: 28550, tol: 0, explain: "$4,000 + $4,800 + $6,000 + $6,250 + $7,500 = $28,550." },
    { id: "unadj", type: "num", label: "Allowance balance before the year-end adjustment (credit)", answer: 5800, tol: 0, explain: "$22,000 − $18,500 write-offs + $2,300 recoveries = $5,800 credit. Recoveries go back into the allowance." },
    { id: "exp", type: "num", label: "Credit loss expense for 2027", answer: 22750, tol: 0, explain: "$28,550 − $5,800 = $22,750. The aging method sets the ending balance; the expense is the plug. The controller's 2%-of-sales figure ignores the balance-sheet target." },
    { id: "net", type: "num", label: "Accounts receivable, net, on the balance sheet", answer: 591450, tol: 0, explain: "$620,000 − $28,550 = $591,450." },
    { id: "cash", type: "num", label: "Cash received from Northgate on December 1", answer: 46000, tol: 0, explain: "$50,000 − 3% fee $1,500 − 5% holdback $2,500 = $46,000. The holdback is a receivable from the factor." },
    { id: "loss", type: "num", label: "Loss on sale of receivables", answer: 1500, tol: 0, explain: "Only the fee is a loss: $1,500. The $2,500 holdback is still Redfield's asset." },
    { id: "sale", type: "select", label: "The transfer to Northgate is accounted for as", options: ["A sale (derecognize the receivables)", "A secured borrowing (keep the receivables, record a liability)"], answer: "A sale (derecognize the receivables)", explain: "Isolated from Redfield, the transferee can pledge or exchange them, and Redfield kept no effective control: all three ASC 860 conditions are met." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for credit losses measured at amortized cost (000-00)", answer: "326-20", explain: "ASC 326-20 is Financial Instruments — Credit Losses > Measured at Amortized Cost (the CECL model)." }
  ]
},
{
  id: "TBS-IIF-INTANG", gap: "FAR-OTHER", grp: "II.F", area: "II.F Intangible assets", minutes: 18,
  title: "Patents, internal-use software, cloud costs and goodwill",
  task: "Lakeshore Analytics has a December 31, 2027 year-end. Use the exhibits to fill in the 2027 amounts.",
  exhibits: [
    { name: "Intangible activity", body: `<table class="ex"><tr><td>Patent bought January 1, 2027</td><td>$180,000; 15 years of legal life left; Lakeshore expects to use it for 9 years</td></tr><tr><td>Research and development on a new model</td><td>$250,000</td></tr><tr><td>Trademark (indefinite life), carrying amount</td><td>$120,000; fair value at year-end $135,000</td></tr></table>` },
    { name: "Internal-use software project", body: `<table class="ex"><tr><td>Preliminary project stage (evaluating vendors)</td><td>$40,000</td></tr><tr><td>Application development stage (coding, testing)</td><td>$300,000</td></tr><tr><td>Training users</td><td>$15,000</td></tr><tr><td>Data conversion</td><td>$10,000</td></tr><tr><td>Placed in service</td><td>July 1, 2027; 5-year life, straight-line</td></tr></table>` },
    { name: "Cloud computing arrangement", body: `<p>On October 1, 2027 Lakeshore signed a 3-year hosted CRM service contract (no software license). It paid $60,000 of implementation costs that would be capitalized under the internal-use software rules. Monthly hosting fees are $4,000.</p>` },
    { name: "Goodwill test", body: `<table class="ex"><tr><td>Reporting unit carrying amount (incl. goodwill)</td><td>$2,250,000</td></tr><tr><td>Goodwill in that unit</td><td>$400,000</td></tr><tr><td>Fair value of the reporting unit</td><td>$2,100,000</td></tr></table>` }
  ],
  cells: [
    { id: "pat", type: "num", label: "Patent amortization for 2027", answer: 20000, tol: 0, explain: "Shorter of legal and useful life: $180,000 / 9 = $20,000." },
    { id: "swcap", type: "num", label: "Internal-use software capitalized", answer: 300000, tol: 0, explain: "Only the application development stage: $300,000." },
    { id: "swam", type: "num", label: "Software amortization for 2027", answer: 30000, tol: 0, explain: "$300,000 / 5 × 6/12 = $30,000, starting when placed in service." },
    { id: "expd", type: "num", label: "Total of these costs expensed as incurred in 2027 (R&D, preliminary, training, data conversion)", answer: 315000, tol: 0, explain: "$250,000 + $40,000 + $15,000 + $10,000 = $315,000." },
    { id: "cca", type: "num", label: "Amortization of the cloud implementation costs for 2027", answer: 5000, tol: 0, explain: "$60,000 over the 36-month hosting term × 3 months = $5,000." },
    { id: "ccapres", type: "select", label: "In the income statement, the cloud implementation amortization is presented", options: ["In the same line as the hosting fees (operating expense)", "As amortization of intangible assets", "As interest expense", "As depreciation of PP&E"], answer: "In the same line as the hosting fees (operating expense)", explain: "A hosting service contract is a service, not an intangible. Capitalized implementation costs sit with prepaid assets and are expensed in the same line as the fees." },
    { id: "gw", type: "num", label: "Goodwill impairment loss", answer: 150000, tol: 0, explain: "Carrying $2,250,000 − fair value $2,100,000 = $150,000, limited to the $400,000 of goodwill. One-step test." },
    { id: "tm", type: "select", label: "The trademark in 2027", options: ["Not amortized; no impairment", "Amortized over 40 years", "Written up to $135,000", "Impaired by $15,000"], answer: "Not amortized; no impairment", explain: "Indefinite-lived intangibles are not amortized. Fair value exceeds carrying amount, so no loss, and US GAAP never writes them up." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for internal-use software (000-00)", answer: "350-40", explain: "ASC 350-40 is Intangibles — Goodwill and Other > Internal-Use Software. Cloud implementation costs point here too." }
  ]
},
{
  id: "TBS-IIG-ARO", gap: "FAR-OTHER", grp: "II.G", area: "II.G Payables and accrued liabilities", minutes: 18,
  title: "Asset retirement obligation, warranty and exit costs",
  task: "Bluewater Terminals has a December 31, 2027 year-end. Round to the nearest dollar.",
  exhibits: [
    { name: "Loading platform", body: `<p>On January 1, 2027 Bluewater put a loading platform in service on leased land. The lease requires removal at the end of 10 years. Estimated removal cash flows in 10 years: 60% chance of $500,000, 40% chance of $700,000. Credit-adjusted risk-free rate: 6%. The platform is depreciated straight-line over 10 years with no salvage. PV of $1 for 10 periods at 6% = 0.558395.</p>` },
    { name: "Warranty", body: `<table class="ex"><tr><td>Warranty liability, January 1</td><td>$8,000</td></tr><tr><td>Units sold in 2027 with a 1-year warranty</td><td>2,000</td></tr><tr><td>Expected cost</td><td>5% of units fail, $300 to repair each</td></tr><tr><td>Warranty costs paid in 2027</td><td>$12,000</td></tr></table>` },
    { name: "Restructuring memo", body: `<p>On December 15, 2027 management told 40 staff at a closing site that they will get one-time termination pay if they stay until March 31, 2028 (well past the minimum retention period).</p>` }
  ],
  cells: [
    { id: "ecf", type: "num", label: "Expected removal cash flow", answer: 580000, tol: 0, explain: "0.6 × $500,000 + 0.4 × $700,000 = $580,000." },
    { id: "aro0", type: "num", label: "ARO recognized on January 1, 2027", answer: 323869, tol: 1, explain: "$580,000 × 0.558395 = $323,869. The same amount is added to the platform's cost." },
    { id: "acc", type: "num", label: "Accretion expense for 2027", answer: 19432, tol: 1, explain: "$323,869 × 6% = $19,432." },
    { id: "aro27", type: "num", label: "ARO at December 31, 2027", answer: 343301, tol: 2, explain: "$323,869 + $19,432 = $343,301." },
    { id: "arcdep", type: "num", label: "2027 depreciation on the capitalized retirement cost", answer: 32387, tol: 1, explain: "$323,869 / 10 = $32,387." },
    { id: "acccls", type: "select", label: "Accretion expense is reported as", options: ["An operating expense (not interest)", "Interest expense", "Part of the ARO's other comprehensive income", "A reduction of depreciation"], answer: "An operating expense (not interest)", explain: "ASC 410-20 says accretion is an operating item, not interest cost, and it can't be capitalized as interest." },
    { id: "wexp", type: "num", label: "Warranty expense for 2027", answer: 30000, tol: 0, explain: "2,000 × 5% × $300 = $30,000, accrued in the year of sale." },
    { id: "wliab", type: "num", label: "Warranty liability at December 31, 2027", answer: 26000, tol: 0, explain: "$8,000 + $30,000 − $12,000 = $26,000." },
    { id: "term", type: "select", label: "The one-time termination pay is recognized", options: ["Ratably from December 15, 2027 to March 31, 2028", "In full on December 15, 2027", "When paid in 2028", "Only if the site sale closes"], answer: "Ratably from December 15, 2027 to March 31, 2028", explain: "Employees must render service beyond the minimum retention period, so the cost is spread over that future service period (ASC 420)." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for asset retirement obligations (000-00)", answer: "410-20", explain: "ASC 410-20 is Asset Retirement and Environmental Obligations > Asset Retirement Obligations." }
  ]
},
{
  id: "TBS-IF-RATIOS", gap: "FAR-OTHER", grp: "I.F", area: "I.F Financial statement analysis", minutes: 15,
  title: "Liquidity, activity, solvency and return ratios",
  task: "Compute Crestline Outfitters' 2027 ratios. Use averages of beginning and ending balances where a ratio mixes an income-statement amount with a balance. Use a 365-day year.",
  exhibits: [
    { name: "Balance sheet data", body: `<table class="ex"><tr><th></th><th>12/31/2026</th><th>12/31/2027</th></tr><tr><td>Cash</td><td>$45,000</td><td>$60,000</td></tr><tr><td>Accounts receivable, net</td><td>$120,000</td><td>$140,000</td></tr><tr><td>Inventory</td><td>$180,000</td><td>$200,000</td></tr><tr><td>Prepaid expenses</td><td>$15,000</td><td>$20,000</td></tr><tr><td>Total current liabilities</td><td>$230,000</td><td>$250,000</td></tr><tr><td>Total assets</td><td>$900,000</td><td>$1,000,000</td></tr><tr><td>Total liabilities</td><td>$340,000</td><td>$400,000</td></tr><tr><td>Total equity</td><td>$560,000</td><td>$600,000</td></tr></table>` },
    { name: "2027 income statement", body: `<table class="ex"><tr><td>Sales (all on credit)</td><td>$1,300,000</td></tr><tr><td>Cost of goods sold</td><td>$760,000</td></tr><tr><td>Interest expense</td><td>$20,000</td></tr><tr><td>Income tax expense</td><td>$25,000</td></tr><tr><td>Net income</td><td>$95,000</td></tr></table>` }
  ],
  cells: [
    { id: "cur", type: "num", label: "Current ratio, 12/31/2027", answer: 1.68, tol: 0.005, dp: 2, explain: "($60,000 + $140,000 + $200,000 + $20,000) / $250,000 = 1.68." },
    { id: "quick", type: "num", label: "Quick (acid-test) ratio, 12/31/2027", answer: 0.80, tol: 0.005, dp: 2, explain: "(Cash + receivables) / current liabilities = $200,000 / $250,000 = 0.80. Inventory and prepaids are left out." },
    { id: "art", type: "num", label: "Receivables turnover", answer: 10.0, tol: 0.05, dp: 1, explain: "$1,300,000 / average AR $130,000 = 10.0 times." },
    { id: "dso", type: "num", label: "Days sales outstanding", answer: 36.5, tol: 0.05, dp: 1, explain: "365 / 10.0 = 36.5 days." },
    { id: "invt", type: "num", label: "Inventory turnover", answer: 4.0, tol: 0.05, dp: 1, explain: "COGS $760,000 / average inventory $190,000 = 4.0 times. Use COGS, not sales." },
    { id: "tie", type: "num", label: "Times interest earned", answer: 7.0, tol: 0.05, dp: 1, explain: "EBIT = $95,000 + $25,000 + $20,000 = $140,000; / $20,000 = 7.0." },
    { id: "de", type: "num", label: "Debt-to-equity ratio, 12/31/2027", answer: 0.67, tol: 0.005, dp: 2, explain: "$400,000 / $600,000 = 0.67." },
    { id: "roe", type: "num", label: "Return on equity (%), e.g. 12.34", answer: 16.38, tol: 0.01, dp: 2, explain: "$95,000 / average equity $580,000 = 16.38%." },
    { id: "eff", type: "select", label: "If Crestline paid $50,000 of accounts payable with cash on 12/31/2027, its current ratio would", options: ["Increase", "Decrease", "Stay the same"], answer: "Increase", explain: "With a ratio above 1, cutting both sides by the same amount raises it: $370,000 / $200,000 = 1.85." }
  ]
},
{
  id: "TBS-IC-GOV", gap: "FAR-OTHER", grp: "I.C", area: "I.C State and local governments", minutes: 20,
  title: "Fund statements vs government-wide: property tax, capital and debt",
  task: "The City of Marlow has a December 31, 2027 fiscal year-end. Its availability period for property taxes is 60 days. Complete the grid.",
  exhibits: [
    { name: "Property taxes (General Fund)", body: `<table class="ex"><tr><td>2027 levy</td><td>$5,000,000</td></tr><tr><td>Estimated uncollectible</td><td>2% of the levy</td></tr><tr><td>Collected during 2027</td><td>$4,600,000</td></tr><tr><td>Expected to be collected by February 28, 2028</td><td>$150,000</td></tr><tr><td>Expected to be collected later in 2028</td><td>the rest of the collectible amount</td></tr></table>` },
    { name: "Capital and debt", body: `<table class="ex"><tr><td>Fire truck bought by the General Fund, January 2, 2027</td><td>$600,000; 10-year life, straight-line</td></tr><tr><td>General obligation bonds issued at par by the Capital Projects Fund</td><td>$2,000,000</td></tr><tr><td>Debt Service Fund payments on older bonds</td><td>Principal $300,000; interest $120,000</td></tr></table>` },
    { name: "Fund totals", body: `<p>Net change in fund balances, total governmental funds, 2027: <b>$1,850,000</b>. Assume the items in these exhibits are the only reconciling items.</p>` }
  ],
  cells: [
    { id: "basis", type: "select", label: "Governmental fund statements use", options: ["Modified accrual basis, current financial resources focus", "Accrual basis, economic resources focus", "Cash basis", "Accrual basis, current financial resources focus"], answer: "Modified accrual basis, current financial resources focus", explain: "Governmental funds: modified accrual and current financial resources. Government-wide statements: accrual and economic resources." },
    { id: "gfrev", type: "num", label: "Property tax revenue in the General Fund (fund statements)", answer: 4750000, tol: 0, explain: "Measurable and available: collected $4,600,000 + collected within 60 days $150,000 = $4,750,000." },
    { id: "dio", type: "num", label: "Deferred inflows of resources for property taxes in the General Fund", answer: 150000, tol: 0, explain: "Collectible levy $4,900,000 − available revenue $4,750,000 = $150,000 not yet available." },
    { id: "gwrev", type: "num", label: "Property tax revenue in the government-wide statement of activities", answer: 4900000, tol: 0, explain: "Accrual: the levy net of the 2% uncollectible, $4,900,000, in the year it's levied for." },
    { id: "truck", type: "select", label: "In the General Fund, the fire truck is reported as", options: ["An expenditure of $600,000", "A capital asset of $600,000", "Depreciation expense of $60,000", "An other financing use"], answer: "An expenditure of $600,000", explain: "Governmental funds don't report capital assets; the purchase is a capital outlay expenditure." },
    { id: "bond", type: "select", label: "In the Capital Projects Fund, the bond proceeds are reported as", options: ["An other financing source", "Revenue", "A long-term liability", "Deferred inflow of resources"], answer: "An other financing source", explain: "Long-term debt isn't a fund liability. Proceeds are an other financing source; the liability shows only government-wide." },
    { id: "dsf", type: "num", label: "Debt Service Fund expenditures for 2027", answer: 420000, tol: 0, explain: "Both principal and interest are expenditures in the fund: $300,000 + $120,000 = $420,000." },
    { id: "adj", type: "num", label: "Net reconciling adjustment from fund balances to change in net position (negative = decrease)", answer: -1010000, tol: 0, explain: "+ capital outlay $600,000 − depreciation $60,000 − bond proceeds $2,000,000 + principal repaid $300,000 + tax revenue not available in funds $150,000 = −$1,010,000." },
    { id: "cnp", type: "num", label: "Change in net position of governmental activities", answer: 840000, tol: 0, explain: "$1,850,000 − $1,010,000 = $840,000." }
  ]
}
);
