// Canon FAR Review — sims batch 2 (v0.2). Original practice; keys re-derived in tests/verify.js.
window.FAR_SIMS.push(
{
  id: "TBS-G06-DEBTMOD", gap: "FAR-G06", area: "II.H Debt modifications", minutes: 18,
  title: "Debt modification vs extinguishment: the 10% test",
  task: "Brightwater Marine Inc. renegotiated a note with its existing lender on January 1, 2027. Brightwater is NOT experiencing financial difficulty. Complete the grid. Round to the nearest dollar; percentages to one decimal.",
  exhibits: [
    { name: "Original note", body: `<table class="ex"><tr><td>Face / carrying amount at 1/1/2027</td><td>$1,000,000 (no discount or issue costs)</td></tr><tr><td>Stated and effective rate</td><td>8%, paid annually December 31</td></tr><tr><td>Remaining term at 1/1/2027</td><td>4 years</td></tr></table>` },
    { name: "Modified terms", body: `<table class="ex"><tr><td>New rate</td><td>5%, paid annually December 31</td></tr><tr><td>Term</td><td>4 years (unchanged), principal at maturity</td></tr><tr><td>Fee paid to the LENDER at 1/1/2027</td><td>$20,000</td></tr><tr><td>Legal fees paid to outside counsel (third party)</td><td>$5,000</td></tr></table>` },
    { name: "PV factors at 8%", body: `<table class="ex"><tr><th>4 periods</th><th>Factor</th></tr><tr><td>PV of $1</td><td>0.73503</td></tr><tr><td>PV of ordinary annuity of $1</td><td>3.31213</td></tr></table>` },
    { name: "Treasurer's email", body: `<p>"The rate dropped three full points, that's obviously a new loan. Book a gain and expense the lender fee."</p>` }
  ],
  cells: [
    { id: "pvold", type: "num", label: "PV of the remaining ORIGINAL cash flows at the original effective rate", answer: 1000000, tol: 5, explain: "Rate = 8% and the note is at par, so PV = $1,000,000." },
    { id: "pvnew", type: "num", label: "PV of the NEW cash flows at the original effective rate (include amounts paid to the lender)", answer: 920636, tol: 5,
      explain: "Interest $50,000 × 3.31213 = $165,606; principal $1,000,000 × 0.73503 = $735,030; plus the $20,000 lender fee paid now = $920,636. Lender fees go in the test; third-party fees do not." },
    { id: "pct", type: "num", label: "Percentage difference (enter 7.9 for 7.9%)", answer: 7.9, tol: 0.1, dp: 1, explain: "($1,000,000 − $920,636) / $1,000,000 = 7.9%." },
    { id: "concl", type: "select", label: "Accounting conclusion", options: ["Modification (difference under 10%)", "Extinguishment (difference 10% or more)", "Troubled debt restructuring"], answer: "Modification (difference under 10%)",
      explain: "Under 10% means not substantially different: modification, no gain or loss. Not a TDR because the debtor isn't in financial difficulty. The treasurer's 'obviously a new loan' isn't the test." },
    { id: "gain", type: "num", label: "Gain (loss) recognized on January 1, 2027", answer: 0, tol: 0, explain: "A modification recognizes no gain or loss. A new effective rate is computed going forward." },
    { id: "carry", type: "num", label: "Carrying amount of the note right after the modification", answer: 980000, tol: 0, explain: "In a modification, fees paid to the lender reduce the carrying amount and are amortized as interest: $1,000,000 − $20,000 = $980,000." },
    { id: "legal", type: "select", label: "Treatment of the $5,000 third-party legal fee", options: ["Expense as incurred", "Reduce the carrying amount and amortize", "Capitalize as an intangible", "Include in the 10% test"], answer: "Expense as incurred",
      explain: "Modification: third-party costs are expensed (in an extinguishment they'd be capitalized/amortized as costs of the new debt). The rules flip between the two." },
    { id: "alt", type: "select", label: "If the new rate were 4% (everything else the same), the result would be", options: ["Modification", "Extinguishment"], answer: "Extinguishment",
      explain: "Interest $40,000 × 3.31213 = $132,485 + $735,030 + $20,000 = $887,515: an 11.2% difference, at least 10%, so extinguishment." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for debt modifications and extinguishments (000-00)", answer: "470-50", explain: "ASC 470-50 is Debt > Modifications and Extinguishments." }
  ]
},
{
  id: "TBS-G18-CONSOL", gap: "FAR-G18", area: "I.A.6 Consolidations", minutes: 20,
  title: "Acquisition-date goodwill, NCI and year-1 eliminations",
  task: "Pinecrest Holdings acquired 80% of Lowell Supply on January 1, 2027. Complete the consolidation schedule for 2027. Round to the nearest dollar.",
  exhibits: [
    { name: "Acquisition", body: `<table class="ex"><tr><td>Cash paid for 80%</td><td>$640,000</td></tr><tr><td>Fair value of the 20% NCI at 1/1/2027</td><td>$160,000</td></tr><tr><td>Lowell equity (book): common stock / retained earnings</td><td>$200,000 / $400,000</td></tr><tr><td>Fair value vs book</td><td>Equipment FV exceeds book by $50,000 (5-year remaining life, straight-line). All else book = FV.</td></tr></table>` },
    { name: "Lowell 2027", body: `<table class="ex"><tr><td>Net income (Lowell's own books)</td><td>$100,000</td></tr><tr><td>Dividends declared and paid</td><td>$20,000</td></tr></table>` },
    { name: "Intercompany sales", body: `<p>During 2027 Pinecrest (parent) sold inventory costing $60,000 to Lowell for $80,000. At 12/31/2027 Lowell still held 25% of it.</p>` },
    { name: "Controller note", body: `<p>"I put NCI between liabilities and equity, and I split the unrealized inventory profit 80/20 with the NCI."</p>` }
  ],
  cells: [
    { id: "gw", type: "num", label: "Goodwill at acquisition", answer: 150000, tol: 0, explain: "Total FV $640,000 + $160,000 = $800,000 − FV of identifiable net assets ($600,000 + $50,000) = $150,000 (full goodwill method under ASC 805/810)." },
    { id: "nci0", type: "num", label: "NCI at acquisition", answer: 160000, tol: 0, explain: "NCI is measured at fair value at acquisition: $160,000." },
    { id: "dep", type: "num", label: "2027 excess depreciation on the equipment step-up", answer: 10000, tol: 0, explain: "$50,000 / 5 = $10,000." },
    { id: "sales", type: "num", label: "Intercompany sales eliminated", answer: 80000, tol: 0, explain: "Eliminate the full intra-entity sale and purchase: $80,000 (Dr Sales, Cr COGS)." },
    { id: "upi", type: "num", label: "Unrealized profit in Lowell's ending inventory", answer: 5000, tol: 0, explain: "($80,000 − $60,000) × 25% = $5,000. Dr COGS, Cr Inventory." },
    { id: "nciinc", type: "num", label: "NCI share of 2027 consolidated net income", answer: 18000, tol: 0, explain: "20% × (Lowell $100,000 − excess depreciation $10,000) = $18,000. The sale was downstream (parent to sub), so its unrealized profit is all the parent's; NCI isn't charged." },
    { id: "nciend", type: "num", label: "NCI balance at December 31, 2027", answer: 174000, tol: 0, explain: "$160,000 + $18,000 − 20% × $20,000 dividends = $174,000." },
    { id: "pres", type: "select", label: "Where NCI goes on the consolidated balance sheet", options: ["Liabilities", "Mezzanine, between liabilities and equity", "Equity, separate from the parent's equity", "Notes only"], answer: "Equity, separate from the parent's equity", explain: "ASC 810: NCI is equity, shown separately. The controller's mezzanine placement is wrong (that's for certain redeemable instruments, not ordinary NCI)." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for consolidation overall (000-00)", answer: "810-10", explain: "ASC 810-10 is Consolidation > Overall." }
  ]
},
{
  id: "TBS-G16-INVEST", gap: "FAR-G16", area: "II.E Investments (fair value, AFS, HTM, CECL)", minutes: 20,
  title: "Investment portfolio: classify, measure, and route gains to NI or OCI",
  task: "Fenwick Analytics bought three investments on January 1, 2027. Complete the grid for 2027. Round to the nearest dollar.",
  exhibits: [
    { name: "Portfolio", body: `<table class="ex"><tr><th>Holding</th><th>Facts</th></tr>
<tr><td>A. Alpha Corp common stock</td><td>5% of voting shares, listed. Cost $50,000; FV 12/31/2027 $58,000.</td></tr>
<tr><td>B. Delta Corp bonds</td><td>Bought at par $200,000, 5% annual coupon. Management may sell to manage liquidity. FV 12/31/2027 $194,000 (decline caused by market rates; no credit concern; no intent or requirement to sell).</td></tr>
<tr><td>C. Omega Corp bonds</td><td>Face $100,000, 6% coupon paid each Dec 31, 5-year term. Positive intent and ability to hold to maturity. Price paid: $95,900 (7% market yield).</td></tr></table>` },
    { name: "Credit memo (Omega)", body: `<p>Using the company's CECL model, lifetime expected credit losses on the Omega bonds at 12/31/2027 are <b>$1,200</b>.</p>` },
    { name: "Analyst note", body: `<p>"For the Alpha shares, put the $8,000 gain in OCI like we used to. For Omega, interest income is just the $6,000 coupon."</p>` }
  ],
  cells: [
    { id: "aclass", type: "select", label: "Alpha shares: where do the unrealized gains go?", options: ["Net income", "OCI", "Not recognized until sold", "Equity method"], answer: "Net income", explain: "ASC 321: equity securities with readily determinable FV go through net income. AFS for equity ended in 2018 (the analyst is using old rules)." },
    { id: "again", type: "num", label: "Alpha unrealized gain recognized in 2027", answer: 8000, tol: 0, explain: "$58,000 − $50,000 = $8,000, in net income." },
    { id: "bclass", type: "select", label: "Delta bonds classification", options: ["Trading", "Available-for-sale", "Held-to-maturity", "Equity security"], answer: "Available-for-sale", explain: "Debt that may be sold (not trading, no HTM intent) is AFS." },
    { id: "boci", type: "num", label: "Delta: amount reported in OCI for 2027 (loss as negative)", answer: -6000, tol: 0, explain: "$194,000 − $200,000 = ($6,000) to OCI. Decline is rate-driven, not credit, and no intent to sell: no allowance, no NI impact." },
    { id: "cint", type: "num", label: "Omega: 2027 interest revenue (effective interest)", answer: 6713, tol: 1, explain: "$95,900 × 7% = $6,713. Cash $6,000; $713 amortizes the discount. The analyst's '$6,000' ignores the discount." },
    { id: "camort", type: "num", label: "Omega: amortized cost basis at 12/31/2027 (before allowance)", answer: 96613, tol: 1, explain: "$95,900 + $713 = $96,613." },
    { id: "ccl", type: "num", label: "Omega: credit loss expense recognized in 2027", answer: 1200, tol: 0, explain: "CECL allowance for lifetime expected credit losses on HTM debt: $1,200 to net income." },
    { id: "cnet", type: "num", label: "Omega: net carrying amount on the balance sheet", answer: 95413, tol: 1, explain: "$96,613 − $1,200 allowance = $95,413. HTM is NOT marked to fair value." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for debt securities overall (000-00)", answer: "320-10", explain: "ASC 320-10 is Investments—Debt Securities > Overall. Equity securities are 321-10; credit losses 326." }
  ]
},
{
  id: "TBS-G21-SUBSEQ", gap: "FAR-G21", area: "III.G Subsequent events", minutes: 15,
  title: "Subsequent events: adjust, disclose, or neither",
  task: "Harbor Pointe Foods (not an SEC filer) has a December 31, 2027 year-end. The financial statements were available to be issued on March 1, 2028. Classify each event and compute the total adjustment.",
  exhibits: [
    { name: "Event log", body: `<table class="ex"><tr><th>#</th><th>Date</th><th>Event</th></tr>
<tr><td>1</td><td>Jan 15</td><td>Customer owing $40,000 filed bankruptcy. Its finances had been deteriorating throughout 2027. No allowance was recorded for it.</td></tr>
<tr><td>2</td><td>Feb 3</td><td>Flood destroyed a warehouse ($300,000 carrying amount), material.</td></tr>
<tr><td>3</td><td>Feb 10</td><td>Lawsuit over a 2027 injury settled for $90,000. $60,000 was accrued at year-end.</td></tr>
<tr><td>4</td><td>Jan 20</td><td>Issued $5,000,000 of bonds.</td></tr>
<tr><td>5</td><td>Feb 20</td><td>Sold obsolete inventory (carried at $120,000) for $100,000 net. Obsolescence was identified in December 2027.</td></tr>
<tr><td>6</td><td>Mar 10</td><td>Lost its largest customer.</td></tr></table>` },
    { name: "Owner email", body: `<p>"The settlement happened in February, so it's a 2028 thing, right? And let's not mention the flood, it'll scare the bank."</p>` }
  ],
  cells: [
    { id: "e1", type: "select", label: "1. Customer bankruptcy", options: ["Recognized: adjust", "Nonrecognized: disclose if material", "Neither"], answer: "Recognized: adjust", explain: "The condition (customer's weak finances) existed at year-end; bankruptcy is evidence of it. Adjust." },
    { id: "e2", type: "select", label: "2. Warehouse flood", options: ["Recognized: adjust", "Nonrecognized: disclose if material", "Neither"], answer: "Nonrecognized: disclose if material", explain: "Condition arose after year-end. Material, so disclose. The owner can't skip it." },
    { id: "e3", type: "select", label: "3. Lawsuit settlement", options: ["Recognized: adjust", "Nonrecognized: disclose if material", "Neither"], answer: "Recognized: adjust", explain: "Underlying event (2027 injury) existed at year-end. The settlement gives better evidence of the amount." },
    { id: "e4", type: "select", label: "4. Bond issuance", options: ["Recognized: adjust", "Nonrecognized: disclose if material", "Neither"], answer: "Nonrecognized: disclose if material", explain: "New financing after year-end: disclose." },
    { id: "e5", type: "select", label: "5. Obsolete inventory sale", options: ["Recognized: adjust", "Nonrecognized: disclose if material", "Neither"], answer: "Recognized: adjust", explain: "Obsolescence existed at year-end; the sale shows net realizable value. Write down." },
    { id: "e6", type: "select", label: "6. Lost largest customer (Mar 10)", options: ["Recognized: adjust", "Nonrecognized: disclose if material", "Neither"], answer: "Neither", explain: "After the statements were available to be issued (March 1), so outside the subsequent-events period for these statements." },
    { id: "adj", type: "num", label: "Total adjustment to 2027 pretax income (decrease as negative)", answer: -90000, tol: 0, explain: "Bad debt $40,000 + additional settlement $30,000 + inventory write-down $20,000 = ($90,000)." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for subsequent events overall (000-00)", answer: "855-10", explain: "ASC 855-10 is Subsequent Events > Overall." }
  ]
},
{
  id: "TBS-G11-EQUITY", gap: "FAR-G11", area: "I.A.4 Statement of changes in equity", minutes: 18,
  title: "Build the statement of changes in equity from the records",
  task: "Use Cobalt Ridge Corp.'s 2027 records to complete the ending balances. Treasury stock uses the cost method. $1 par common stock.",
  exhibits: [
    { name: "Opening balances 1/1/2027", body: `<table class="ex"><tr><td>Common stock (100,000 shares, $1 par)</td><td>$100,000</td></tr><tr><td>APIC — common</td><td>$900,000</td></tr><tr><td>Retained earnings</td><td>$1,500,000</td></tr><tr><td>AOCI</td><td>$20,000</td></tr><tr><td>Treasury stock</td><td>$0</td></tr></table>` },
    { name: "2027 equity events", body: `<table class="ex"><tr><th>Date</th><th>Event</th></tr>
<tr><td>Mar 1</td><td>Issued 10,000 shares at $15 cash</td></tr>
<tr><td>Jun 1</td><td>Reacquired 5,000 shares at $18</td></tr>
<tr><td>Sep 1</td><td>Reissued 2,000 treasury shares at $20</td></tr>
<tr><td>Dec 1</td><td>Declared cash dividend of $0.50 per OUTSTANDING share (paid January 2028)</td></tr>
<tr><td>Year</td><td>Net income $400,000; unrealized loss on AFS debt securities $12,000 (net of tax)</td></tr></table>` }
  ],
  cells: [
    { id: "cs", type: "num", label: "Common stock, ending", answer: 110000, tol: 0, explain: "$100,000 + 10,000 shares × $1 = $110,000. Treasury transactions don't change common stock." },
    { id: "apic", type: "num", label: "Total APIC (common + treasury stock), ending", answer: 1044000, tol: 0, explain: "$900,000 + $140,000 (10,000 × $14 over par) + $4,000 APIC–treasury (2,000 × $2 above cost) = $1,044,000." },
    { id: "div", type: "num", label: "Cash dividends declared", answer: 53500, tol: 0, explain: "Outstanding shares Dec 1: 100,000 + 10,000 − 5,000 + 2,000 = 107,000 × $0.50 = $53,500. Treasury shares get no dividend." },
    { id: "re", type: "num", label: "Retained earnings, ending", answer: 1846500, tol: 0, explain: "$1,500,000 + $400,000 − $53,500 = $1,846,500 (declared, so it reduces RE even though unpaid)." },
    { id: "aoci", type: "num", label: "AOCI, ending", answer: 8000, tol: 0, explain: "$20,000 − $12,000 = $8,000." },
    { id: "ts", type: "num", label: "Treasury stock, ending (enter as a positive cost)", answer: 54000, tol: 0, explain: "3,000 shares still held × $18 cost = $54,000 (a contra-equity)." },
    { id: "tot", type: "num", label: "Total stockholders' equity, ending", answer: 2954500, tol: 0, explain: "$110,000 + $1,044,000 + $1,846,500 + $8,000 − $54,000 = $2,954,500." },
    { id: "ci", type: "num", label: "2027 comprehensive income", answer: 388000, tol: 0, explain: "Net income $400,000 + OCI ($12,000) = $388,000." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for equity overall (000-00)", answer: "505-10", explain: "ASC 505-10 is Equity > Overall." }
  ]
}
);
