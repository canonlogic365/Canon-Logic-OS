// Canon CPA Review — AUD sims. Original practice; keys re-derived in tests/verify.js.
window.AUD_SIMS = [
{
  id: "TBS-AUD-MAT", gap: "AUD-II.D", grp: "II.D", area: "II Risk", minutes: 15,
  title: "Materiality, performance materiality and clearly trivial",
  task: "You're planning the audit of Harbor Tools, a profitable private manufacturer. Firm policy is in the exhibit. Compute the amounts and make the choices.",
  exhibits: [
    { name: "Draft numbers", body: `<table class="ex"><tr><td>Revenue</td><td>$48,000,000</td></tr><tr><td>Pretax income from continuing operations</td><td>$3,600,000</td></tr><tr><td>Total assets</td><td>$30,000,000</td></tr><tr><td>Pretax income last 3 years</td><td>$3.1M, $3.4M, $3.6M (stable)</td></tr></table>` },
    { name: "Firm policy", body: `<table class="ex"><tr><td>Pretax income benchmark</td><td>5%</td></tr><tr><td>Revenue benchmark</td><td>0.5%</td></tr><tr><td>Performance materiality</td><td>75% of materiality if risk is low; 50% if prior-year misstatements were significant</td></tr><tr><td>Clearly trivial</td><td>5% of materiality</td></tr></table><p>Last year the audit found several significant misstatements.</p>` }
  ],
  cells: [
    { id: "bench", type: "select", label: "Most appropriate benchmark", options: ["Pretax income from continuing operations", "Total assets", "Revenue", "Equity"], answer: "Pretax income from continuing operations", explain: "A stable, profitable company whose users focus on earnings: pretax income." },
    { id: "mat", type: "num", label: "Overall materiality", answer: 180000, tol: 0, explain: "5% × $3,600,000 = $180,000." },
    { id: "pm", type: "num", label: "Performance materiality", answer: 90000, tol: 0, explain: "Significant misstatements last year: 50% × $180,000 = $90,000." },
    { id: "triv", type: "num", label: "Clearly trivial threshold", answer: 9000, tol: 0, explain: "5% × $180,000 = $9,000." },
    { id: "rev", type: "num", label: "Materiality if revenue were used instead (for comparison)", answer: 240000, tol: 0, explain: "0.5% × $48,000,000 = $240,000. Higher, so less conservative." },
    { id: "rp", type: "select", label: "For the CEO's related-party loan disclosure, the auditor should", options: ["Consider a lower materiality for that item", "Use overall materiality", "Ignore it if below $90,000", "Use the clearly trivial amount as materiality"], answer: "Consider a lower materiality for that item", explain: "Users care about related-party and executive items even when small." }
  ]
},
{
  id: "TBS-AUD-SAMPLE", gap: "AUD-III.C", grp: "III.C", area: "III Evidence", minutes: 16,
  title: "Attributes sampling for a control, and a projected misstatement",
  task: "Part 1 tests the control that a manager approves every purchase order over $5,000. Part 2 projects a misstatement from a test of details of inventory pricing.",
  exhibits: [
    { name: "Part 1: control test", body: `<table class="ex"><tr><td>Sample size</td><td>80 purchase orders</td></tr><tr><td>Deviations found</td><td>2 (missing approval)</td></tr><tr><td>Tolerable deviation rate</td><td>5%</td></tr><tr><td>Upper deviation rate from the firm's table for 80 items and 2 deviations at the chosen risk</td><td>7.6%</td></tr></table>` },
    { name: "Part 2: test of details", body: `<table class="ex"><tr><td>Population book value</td><td>$4,500,000</td></tr><tr><td>Sample book value</td><td>$150,000</td></tr><tr><td>Overstatement found in the sample</td><td>$3,000</td></tr><tr><td>Tolerable misstatement for the account</td><td>$120,000</td></tr></table>` }
  ],
  cells: [
    { id: "sdr", type: "num", label: "Sample deviation rate (%)", answer: 2.5, tol: 0.01, explain: "2 / 80 = 2.5%." },
    { id: "allow", type: "num", label: "Allowance for sampling risk (%)", answer: 5.1, tol: 0.01, explain: "Upper rate 7.6% − sample rate 2.5% = 5.1%." },
    { id: "rely", type: "select", label: "Conclusion on the control", options: ["Can't rely on it as planned; upper rate exceeds tolerable rate", "Rely on it; the sample rate is below 5%", "Rely on it; only 2 deviations", "Expand the sample until no deviations are found"], answer: "Can't rely on it as planned; upper rate exceeds tolerable rate", explain: "7.6% > 5%. Increase assessed control risk and do more substantive work." },
    { id: "proj", type: "num", label: "Projected misstatement in the population (ratio method)", answer: 90000, tol: 0, explain: "$3,000 / $150,000 = 2%; 2% × $4,500,000 = $90,000." },
    { id: "accept", type: "select", label: "Compared with tolerable misstatement of $120,000, the auditor should", options: ["Consider sampling risk: the $30,000 gap may be too small, so more work may be needed", "Accept the balance with no further thought", "Conclude the balance is misstated by $120,000", "Disclaim an opinion"], answer: "Consider sampling risk: the $30,000 gap may be too small, so more work may be needed", explain: "Projected misstatement is close to tolerable misstatement; the allowance for sampling risk may push the upper limit over it." }
  ]
},
{
  id: "TBS-AUD-MISSTATE", gap: "AUD-III.F", grp: "III.F", area: "III Evidence", minutes: 15,
  title: "Summary of uncorrected misstatements",
  task: "Overall materiality is $200,000 and clearly trivial is $10,000. Management has declined to record the items below. Each item overstates pretax income unless noted.",
  exhibits: [
    { name: "Items found", body: `<table class="ex"><tr><th>#</th><th>Item</th><th>Type</th><th>Amount</th></tr><tr><td>1</td><td>Sales cutoff: December shipment recorded, goods shipped January 3</td><td>Factual</td><td>$85,000</td></tr><tr><td>2</td><td>Warranty reserve below the auditor's point estimate</td><td>Judgmental</td><td>$70,000</td></tr><tr><td>3</td><td>Projected pricing error from an inventory sample</td><td>Projected</td><td>$60,000</td></tr><tr><td>4</td><td>Unrecorded utility bill</td><td>Factual</td><td>$6,000</td></tr><tr><td>5</td><td>Prepaid insurance overstated (understates income)</td><td>Factual</td><td>($15,000)</td></tr></table>` }
  ],
  cells: [
    { id: "acc", type: "num", label: "Number of items to accumulate (above clearly trivial)", answer: 4, tol: 0, explain: "Item 4 ($6,000) is below $10,000, so it isn't accumulated." },
    { id: "tot", type: "num", label: "Net uncorrected misstatement of pretax income (accumulated items)", answer: 200000, tol: 0, explain: "$85,000 + $70,000 + $60,000 − $15,000 = $200,000." },
    { id: "fact", type: "num", label: "Factual misstatements accumulated (net)", answer: 70000, tol: 0, explain: "$85,000 − $15,000 = $70,000." },
    { id: "eval", type: "select", label: "Evaluation", options: ["At materiality in aggregate; ask management to correct items, or the opinion will be modified", "Immaterial; every item is below $200,000", "Immaterial; judgmental and projected items don't count", "Material only if fraud is involved"], answer: "At materiality in aggregate; ask management to correct items, or the opinion will be modified", explain: "Aggregate $200,000 reaches materiality before considering sampling risk; request correction." },
    { id: "cutoff", type: "select", label: "If corrected, the cutoff error mainly affects which assertion?", options: ["Cutoff (occurrence) of revenue", "Completeness of revenue", "Valuation of inventory only", "Presentation of cash"], answer: "Cutoff (occurrence) of revenue", explain: "A sale recorded in the wrong period: cutoff, an occurrence issue for the current year." }
  ]
},
{
  id: "TBS-AUD-REPORT", gap: "AUD-IV.A", grp: "IV.A", area: "IV Reporting", minutes: 15,
  title: "Choose the report: opinions and added paragraphs",
  task: "For each separate situation in a nonissuer audit, choose the auditor's report. Assume each matter is material unless stated.",
  exhibits: [
    { name: "Situations", body: `<table class="ex"><tr><td>A</td><td>The client won't record an impairment loss on one plant. The misstatement is material but confined to PP&E and net income.</td></tr><tr><td>B</td><td>Records for most of the year were destroyed in a fire; the auditor can't obtain evidence for most accounts.</td></tr><tr><td>C</td><td>Substantial doubt about going concern exists; the disclosures are adequate.</td></tr><tr><td>D</td><td>The client changed inventory method and applied it retrospectively with proper disclosure.</td></tr><tr><td>E</td><td>The client uses the income tax basis of accounting, properly described.</td></tr><tr><td>F</td><td>The client won't capitalize leases; the effect is material and pervasive across assets, liabilities and expenses.</td></tr></table>` }
  ],
  cells: [
    { id: "a", type: "select", label: "Situation A", options: ["Qualified opinion", "Adverse opinion", "Disclaimer of opinion", "Unmodified opinion"], answer: "Qualified opinion", explain: "Material misstatement, not pervasive." },
    { id: "b", type: "select", label: "Situation B", options: ["Disclaimer of opinion", "Adverse opinion", "Qualified opinion", "Unmodified opinion"], answer: "Disclaimer of opinion", explain: "Pervasive scope limitation." },
    { id: "c", type: "select", label: "Situation C", options: ["Unmodified opinion with a going concern section", "Qualified opinion", "Adverse opinion", "Disclaimer of opinion"], answer: "Unmodified opinion with a going concern section", explain: "Adequately disclosed substantial doubt: unmodified, with a separate going concern section." },
    { id: "d", type: "select", label: "Situation D", options: ["Unmodified opinion with an emphasis-of-matter paragraph", "Qualified opinion", "Unmodified opinion with an other-matter paragraph", "Adverse opinion"], answer: "Unmodified opinion with an emphasis-of-matter paragraph", explain: "Consistency matter properly accounted for." },
    { id: "e", type: "select", label: "Situation E", options: ["Unmodified opinion on the tax basis, with a paragraph describing the basis", "Adverse opinion because it isn't GAAP", "Qualified opinion", "Disclaimer of opinion"], answer: "Unmodified opinion on the tax basis, with a paragraph describing the basis", explain: "Special purpose framework: opine on that basis and alert readers to it." },
    { id: "f", type: "select", label: "Situation F", options: ["Adverse opinion", "Qualified opinion", "Disclaimer of opinion", "Unmodified opinion with an emphasis-of-matter paragraph"], answer: "Adverse opinion", explain: "Material and pervasive misstatement." }
  ]
},
{
  id: "TBS-AUD-INDEP", gap: "AUD-I.A", grp: "I.A", area: "I Ethics", minutes: 14,
  title: "Independence: impaired or not?",
  task: "For each separate situation, decide whether independence is impaired under the rules that apply. Assume a nonissuer audit client unless the situation says issuer.",
  exhibits: [
    { name: "Situations", body: `<table class="ex"><tr><td>1</td><td>The engagement partner's spouse owns 100 shares of the client.</td></tr><tr><td>2</td><td>The firm prepares the client's income tax return; management reviews and approves it.</td></tr><tr><td>3</td><td>A staff auditor on the engagement has a car loan from the client bank on normal terms, secured by the car.</td></tr><tr><td>4</td><td>The firm records the client's monthly journal entries. The client's controller (qualified) oversees the work, approves the entries and takes responsibility.</td></tr><tr><td>5</td><td>Same bookkeeping service as #4, but the client is an issuer.</td></tr><tr><td>6</td><td>Fees for last year's audit are still unpaid more than a year after they were billed, when this year's report is issued.</td></tr></table>` }
  ],
  cells: [
    { id: "s1", type: "select", label: "Situation 1", options: ["Impaired", "Not impaired"], answer: "Impaired", explain: "An immediate family member's direct financial interest is attributed to the covered member." },
    { id: "s2", type: "select", label: "Situation 2", options: ["Not impaired", "Impaired"], answer: "Not impaired", explain: "Tax preparation is allowed when management takes responsibility for the return." },
    { id: "s3", type: "select", label: "Situation 3", options: ["Not impaired", "Impaired"], answer: "Not impaired", explain: "A secured automobile loan from a financial institution client on normal terms is a permitted loan." },
    { id: "s4", type: "select", label: "Situation 4", options: ["Not impaired", "Impaired"], answer: "Not impaired", explain: "Nonattest services are OK if a qualified person oversees them and management takes responsibility." },
    { id: "s5", type: "select", label: "Situation 5", options: ["Impaired", "Not impaired"], answer: "Impaired", explain: "SEC rules bar bookkeeping for issuer audit clients (17 CFR 210.2-01(c)(4))." },
    { id: "s6", type: "select", label: "Situation 6", options: ["Impaired", "Not impaired"], answer: "Impaired", explain: "Fees unpaid for more than a year before the current report act like a loan to the client (self-interest)." },
    { id: "threat", type: "select", label: "If the partner's brother were the client's CFO, the main threat is", options: ["Familiarity", "Advocacy", "Self-review", "Adverse interest"], answer: "Familiarity", explain: "A close relative in a key position creates a familiarity threat." }
  ]
},
{
  id: "TBS-AUD-RISK", gap: "AUD-II.E", grp: "II.E", area: "II Risk", minutes: 15,
  title: "Audit risk model, assertions and fraud response",
  task: "You're planning revenue and receivables at Lark Devices. The CFO's bonus depends on hitting a revenue target. Answer each part.",
  exhibits: [
    { name: "Risk assessment", body: `<table class="ex"><tr><td>Acceptable audit risk</td><td>5%</td></tr><tr><td>Inherent risk</td><td>100%</td></tr><tr><td>Control risk (controls tested and partly effective)</td><td>50%</td></tr></table><p>Audit risk = inherent risk × control risk × detection risk.</p>` },
    { name: "Planned procedures", body: `<table class="ex"><tr><td>P1</td><td>Trace shipping documents to recorded sales invoices</td></tr><tr><td>P2</td><td>Confirm receivable balances with customers</td></tr><tr><td>P3</td><td>Compare the allowance with the aging and with cash collected after year-end</td></tr><tr><td>P4</td><td>Examine sales invoices from the last week of December and first week of January for shipping dates</td></tr></table>` }
  ],
  cells: [
    { id: "dr", type: "num", label: "Allowable detection risk (%)", answer: 10, tol: 0.01, explain: "5% ÷ (100% × 50%) = 10%." },
    { id: "dr2", type: "num", label: "Detection risk if control risk were 100% (%)", answer: 5, tol: 0.01, explain: "5% ÷ (100% × 100%) = 5%: more substantive work." },
    { id: "p1", type: "select", label: "P1 mainly tests", options: ["Completeness", "Existence", "Valuation", "Cutoff"], answer: "Completeness", explain: "From source documents into the records." },
    { id: "p2", type: "select", label: "P2 mainly tests", options: ["Existence", "Completeness", "Valuation", "Presentation"], answer: "Existence", explain: "Confirmations show recorded receivables exist." },
    { id: "p3", type: "select", label: "P3 mainly tests", options: ["Valuation", "Existence", "Completeness", "Rights"], answer: "Valuation", explain: "Collectibility = valuation of receivables." },
    { id: "p4", type: "select", label: "P4 mainly tests", options: ["Cutoff", "Completeness", "Valuation", "Classification"], answer: "Cutoff", explain: "Sales recorded in the right period." },
    { id: "tri", type: "select", label: "The CFO's bonus is which fraud triangle element?", options: ["Incentive/pressure", "Opportunity", "Rationalization", "Capability"], answer: "Incentive/pressure", explain: "Pay tied to targets creates pressure." },
    { id: "resp", type: "select", label: "A good overall response to the revenue fraud risk", options: ["Add unpredictability, such as testing unexpected locations or timing", "Rely more on management inquiry", "Raise materiality", "Shift testing to interim dates"], answer: "Add unpredictability, such as testing unexpected locations or timing", explain: "Unpredictability, skepticism and more experienced staff respond to fraud risk; interim testing and higher materiality go the wrong way." }
  ]
},
{
  id: "TBS-AUD-CONFIRM", gap: "AUD-III.D", grp: "III.D", area: "III Evidence", minutes: 16,
  title: "Receivable confirmation exceptions",
  task: "You sent positive confirmations to five customers selected from a receivables population with a book value of $920,000. Evaluate the results.",
  exhibits: [
    { name: "Results", body: `<table class="ex"><tr><th>Customer</th><th>Book</th><th>Reply</th><th>Follow-up found</th></tr><tr><td>A</td><td>$12,000</td><td>$9,000</td><td>Customer mailed $3,000 on Dec 30; client received it Jan 3</td></tr><tr><td>B</td><td>$8,000</td><td>$0</td><td>Invoice dated Dec 28, but goods shipped Jan 2 (FOB shipping point)</td></tr><tr><td>C</td><td>$15,000</td><td>$14,000</td><td>Client billed the wrong price; the customer is right</td></tr><tr><td>D</td><td>$6,000</td><td>No reply after a second request</td><td>—</td></tr><tr><td>E</td><td>$5,000</td><td>$5,500</td><td>Client under-billed by $500; the customer is right</td></tr></table>` }
  ],
  cells: [
    { id: "a", type: "select", label: "Customer A's difference is", options: ["A timing difference, not a misstatement", "A $3,000 overstatement", "A $3,000 understatement", "Fraud"], answer: "A timing difference, not a misstatement", explain: "Payment in transit at year-end; the client's balance was right on Dec 31." },
    { id: "b", type: "select", label: "Customer B's exception mainly affects", options: ["Cutoff (existence of the receivable and occurrence of the sale)", "Completeness", "Valuation only", "Classification"], answer: "Cutoff (existence of the receivable and occurrence of the sale)", explain: "A January shipment recorded as a December sale." },
    { id: "d", type: "select", label: "Best alternative procedure for Customer D", options: ["Examine cash received after year-end that applies to the Dec 31 balance", "Send a negative confirmation", "Accept the balance", "Ask the sales manager"], answer: "Examine cash received after year-end that applies to the Dec 31 balance", explain: "Subsequent receipts give strong evidence of existence; then shipping documents if needed." },
    { id: "mis", type: "num", label: "Net overstatement of receivables in the sample", answer: 8500, tol: 0, explain: "B $8,000 + C $1,000 − E $500 = $8,500. A is a timing difference." },
    { id: "proj", type: "num", label: "Projected misstatement for the population (ratio of misstatement to sample book value)", answer: 170000, tol: 0, explain: "Sample book value $46,000. $8,500 ÷ $46,000 × $920,000 = $170,000." }
  ]
}
];
