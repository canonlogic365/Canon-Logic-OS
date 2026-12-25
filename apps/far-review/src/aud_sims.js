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
}
];
