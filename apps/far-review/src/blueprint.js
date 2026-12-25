// Canon CPA Review — 2027 AICPA blueprint structure (read from the official "CPA Exam Blueprints 2027" PDF,
// effective 1/1/2027) mapped to Jonathon's course files. status: covered = a course taught it directly;
// thin = partial or only touched; missing = no course source found. Course coverage is NOT mastery.
window.CPA = {
  format: { FAR: [50, 7, '25 · 25 · 2 · 3 · 2', '50/50'], AUD: [78, 7, '39 · 39 · 2 · 3 · 2', '50/50'], REG: [72, 8, '36 · 36 · 2 · 3 · 3', '50/50'], TCP: [68, 7, '34 · 34 · 2 · 3 · 2', '50/50'] },
  sections: [
  { id: 'FAR', name: 'Financial Accounting and Reporting', core: true, live: true, skills: 'Remembering 5–15% · Application 45–55% · Analysis 35–45%',
    areas: [
    { id: 'I', name: 'Financial Reporting', w: '30–40%', groups: [
      { id: 'I.A', name: 'General-purpose statements: for-profit (BS, IS, OCI, equity, cash flows, consolidation, notes, FX transactions)', src: 'ACC421 (statements), ACC423 T13–14 (cash flows), ACC422 T12–14 (equity, OCI)', status: 'thin', note: 'Consolidations/NCI, notes review (G22) and foreign-currency transaction gains have no course source.' },
      { id: 'I.B', name: 'Not-for-profit statements (position, activities, cash flows, functional expenses)', src: 'ACC460', status: 'covered', note: '' },
      { id: 'I.C', name: 'State and local government concepts (measurement focus, basis, which fund)', src: 'ACC460', status: 'covered', note: 'FAR tests concepts only; full GASB reporting moved to BAR.' },
      { id: 'I.D', name: 'Public company reporting (10-K, 10-Q, 8-K items; basic and diluted EPS)', src: 'ACC423 T7–8 (EPS)', status: 'thin', note: 'SEC forms not covered. EPS DSM has the period-end vs average price error.' },
      { id: 'I.E', name: 'Special purpose frameworks (cash, modified cash, tax basis; cash-to-accrual)', src: '—', status: 'missing', note: 'No course source found.' },
      { id: 'I.F', name: 'Ratios and performance metrics (profitability, liquidity, solvency, EBITDA, budget variances)', src: 'ACC291, ACC422 T9, ACC349 (variances)', status: 'thin', note: '' } ] },
    { id: 'II', name: 'Select Balance Sheet Accounts', w: '30–40%', groups: [
      { id: 'II.A', name: 'Cash and cash equivalents (bank reconciliation)', src: 'ACC290/291, ACC421', status: 'covered', note: '' },
      { id: 'II.B', name: 'Trade receivables (allowances, transfers, rollforward, subledger recon)', src: 'ACC421 T10', status: 'thin', note: 'Factoring/transfers and recon partial (G20).' },
      { id: 'II.C', name: 'Inventory (cost flow, LCNRV/LCM, rollforward, recon)', src: 'ACC421', status: 'covered', note: '' },
      { id: 'II.D', name: 'PP&E (cost, depreciation, disposal, impairment, held for sale, rollforward, recon)', src: 'ACC422 T1–6, ACC326', status: 'thin', note: 'Rollforward partial (G01); subledger-to-GL recon not taught (G02).' },
      { id: 'II.E', name: 'Investments (fair value, amortized cost + CECL, equity method)', src: 'ACC423 T1–3', status: 'thin', note: 'CECL gap; course mixes ASC 320/321 (G15–G17).' },
      { id: 'II.F', name: 'Intangibles (finite-lived, software, cloud computing arrangements)', src: 'ACC422', status: 'thin', note: 'Software and CCA not covered (G03).' },
      { id: 'II.G', name: 'Payables and accrued liabilities (ARO, accruals, exit/disposal, recon)', src: 'ACC421/422', status: 'thin', note: 'Exit/disposal (G05) and AP recon (G04) not covered.' },
      { id: 'II.H', name: 'Debt (bonds and notes, modification vs extinguishment, TDR, covenants)', src: 'ACC422 T9–10', status: 'thin', note: 'TDR (G07) and covenant math (G08) not covered.' },
      { id: 'II.I', name: 'Equity (issuance, stock dividends and splits, treasury stock)', src: 'ACC422 T12–14', status: 'covered', note: '' } ] },
    { id: 'III', name: 'Select Transactions', w: '25–35%', groups: [
      { id: 'III.A', name: 'Accounting changes and error corrections', src: 'ACC423 T9', status: 'covered', note: 'Disclosure exceptions flagged in your ACC423 audit.' },
      { id: 'III.B', name: 'Contingencies and commitments', src: 'ACC422 (liabilities)', status: 'covered', note: '' },
      { id: 'III.C', name: 'Revenue (5-step model, contract costs, NFP contributions)', src: 'ACC421 (revenue), ACC460 (NFP)', status: 'covered', note: 'Contract costs thin.' },
      { id: 'III.D', name: 'Income taxes (current/deferred, valuation allowance, uncertain positions)', src: 'ACC423 T10–12, ACC455', status: 'covered', note: 'Uncertain tax positions thin (G19).' },
      { id: 'III.E', name: 'Fair value measurement (hierarchy, approaches, highest and best use)', src: '—', status: 'missing', note: 'Not evidenced in any course (G10).' },
      { id: 'III.F', name: 'Lessee accounting (classification, ROU/liability, lease cost)', src: 'ACC423 T4–5', status: 'covered', note: 'CCK has the "lower of rates" error (G14).' },
      { id: 'III.G', name: 'Subsequent events', src: '—', status: 'missing', note: 'Not in ACC421/422 (G21).' } ] } ] },
  { id: 'REG', name: 'Taxation and Regulation', core: true, live: true, skills: 'Remembering 25–35% · Application 35–45% · Analysis 25–35%',
    areas: [
    { id: 'I', name: 'Ethics, Professional Responsibilities and Federal Tax Procedures', w: '10–20%', groups: [
      { id: 'I.A', name: 'Ethics and responsibilities in tax practice (Circular 230, AICPA SSTS)', src: 'ETH321 (general ethics only)', status: 'thin', note: 'No tax-practice ethics course.' },
      { id: 'I.B', name: 'Licensing and disciplinary systems', src: '—', status: 'missing' },
      { id: 'I.C', name: 'Federal tax procedures: audits, appeals, substantiation, penalties, authority', src: 'ACC456 Wk1-2', status: 'thin' },
      { id: 'I.D', name: 'Legal duties and responsibilities (privilege, liability)', src: '—', status: 'missing' }] },
    { id: 'II', name: 'Business Law', w: '15–25%', groups: [
      { id: 'II.A', name: 'Agency', src: '—', status: 'missing', note: 'No business law course found in your files.' },
      { id: 'II.B', name: 'Contracts: formation, performance, breach and remedies', src: '—', status: 'missing' },
      { id: 'II.C', name: 'Debtor-creditor relationships and bankruptcy', src: '—', status: 'missing' },
      { id: 'II.D', name: 'Federal laws and regulations: employment tax, qualified health plans, bankruptcy, worker classification, anti-bribery', src: '—', status: 'missing' },
      { id: 'II.E', name: 'Business structure: selection, formation, rights and duties', src: 'ACC455 Ch15 (tax side only)', status: 'thin' }] },
    { id: 'III', name: 'Federal Taxation of Property Transactions', w: '5–15%', groups: [
      { id: 'III.A', name: 'Basis of assets', src: 'ACC455, ACC456', status: 'covered' },
      { id: 'III.B', name: 'Cost recovery: MACRS, Section 179, bonus, amortization', src: 'ACC455', status: 'thin' }] },
    { id: 'IV', name: 'Federal Taxation of Individuals', w: '22–32%', groups: [
      { id: 'IV.A', name: 'Gross income: inclusions and exclusions', src: 'ACC455 Ch11-13, ACC456', status: 'covered' },
      { id: 'IV.B', name: 'Reporting items from pass-through entities (K-1s)', src: '—', status: 'thin' },
      { id: 'IV.C', name: 'Adjustments and deductions to AGI and taxable income', src: 'ACC455 Ch13-14, ACC456, Tax Guide', status: 'covered' },
      { id: 'IV.D', name: 'Loss limitations: basis, at-risk, passive, excess business loss', src: '—', status: 'thin' },
      { id: 'IV.E', name: 'Filing status and dependents', src: 'ACC456, Intuit training', status: 'covered' },
      { id: 'IV.F', name: 'Computation of tax and credits', src: 'ACC456, Tax Guide', status: 'covered' }] },
    { id: 'V', name: 'Federal Taxation of Entities (including tax preparation)', w: '23–33%', groups: [
      { id: 'V.A', name: 'Book-tax differences, Schedule M-1/M-3', src: 'ACC455 Ch16-17', status: 'covered' },
      { id: 'V.B', name: 'C corporations: taxable income, distributions, state nexus', src: 'ACC455 Ch16, Ch18', status: 'covered' },
      { id: 'V.C', name: 'S corporations: eligibility, income, shareholder basis', src: '—', status: 'thin' },
      { id: 'V.D', name: 'Partnerships: ordinary income, partner basis', src: '—', status: 'thin' },
      { id: 'V.E', name: 'Limited liability companies: classification', src: 'ACC455 Ch15', status: 'thin' },
      { id: 'V.F', name: 'Tax-exempt organizations', src: '—', status: 'missing' }] }
    ] },
  { id: 'TCP', name: 'Tax Compliance and Planning (discipline)', core: false, live: true, skills: 'Remembering 5–15% · Application 55–65% · Analysis 25–35%',
    areas: [
    { id: 'I', name: 'Tax Compliance and Planning for Individuals and Personal Financial Planning', w: '30–40%', groups: [
      { id: 'I.A', name: 'Individual compliance and planning: gross income, AGI, taxable income, estimated tax', src: 'ACC455 Ch11-14, ACC456', status: 'covered' },
      { id: 'I.B', name: 'Passive activity and at-risk compliance', src: '—', status: 'thin' },
      { id: 'I.C', name: 'Gift taxation compliance and planning', src: 'ACC456 Wk3-4', status: 'covered' },
      { id: 'I.D', name: 'Personal financial planning', src: 'ACC455 Ch13, ACC456 Wk5', status: 'covered' }] },
    { id: 'II', name: 'Entity Tax Compliance', w: '30–40%', groups: [
      { id: 'II.A', name: 'C corporations', src: 'ACC455 Ch16-18', status: 'covered' },
      { id: 'II.B', name: 'S corporations', src: '—', status: 'thin' },
      { id: 'II.C', name: 'Partnerships', src: '—', status: 'thin' },
      { id: 'II.D', name: 'Trusts', src: 'ACC456 Wk3-4', status: 'covered' },
      { id: 'II.E', name: 'Tax-exempt organizations', src: '—', status: 'missing' }] },
    { id: 'III', name: 'Entity Tax Planning', w: '10–20%', groups: [
      { id: 'III.A', name: 'Formation and liquidation of business entities', src: 'ACC455 Ch15', status: 'thin' },
      { id: 'III.B', name: 'Tax planning for C corporations', src: 'ACC455 Ch16, Ch18', status: 'covered' },
      { id: 'III.C', name: 'Tax planning for S corporations', src: '—', status: 'thin' },
      { id: 'III.D', name: 'Tax planning for partnerships', src: '—', status: 'thin' }] },
    { id: 'IV', name: 'Property Transactions (disposition of assets)', w: '10–20%', groups: [
      { id: 'IV.A', name: 'Nontaxable disposition of assets', src: 'ACC455 Ch11', status: 'thin' },
      { id: 'IV.B', name: 'Amount and character of gains and losses, and netting', src: 'ACC455 Ch11', status: 'thin' },
      { id: 'IV.C', name: 'Related party transactions, including imputed interest', src: '—', status: 'missing' }] }
    ] },
  { id: 'AUD', name: 'Auditing and Attestation', core: true, live: true, skills: 'Remembering 30–40% · Application 30–40% · Analysis 15–25% · Evaluation 5–15%',
    areas: [
    { id: 'I', name: 'Ethics, Professional Responsibilities and General Principles', w: '15–25%', groups: [
      { id: 'I.A', name: 'Ethics, independence and professional responsibilities (AICPA Code, SEC/PCAOB, GAO, DOL)', src: 'ETH321 (general ethics only)', status: 'thin', note: 'Auditing courses not taken yet.' },
      { id: 'I.B', name: 'Professional skepticism and professional judgment', src: '—', status: 'missing' },
      { id: 'I.C', name: 'Nature and scope (audits, GAGAS and single audits, other engagements)', src: '—', status: 'missing' },
      { id: 'I.D', name: 'Terms of engagement', src: '—', status: 'missing' },
      { id: 'I.E', name: 'Requirements for engagement documentation', src: '—', status: 'missing' },
      { id: 'I.F', name: 'Communication with management and those charged with governance', src: '—', status: 'missing' },
      { id: 'I.G', name: 'Audit and assurance quality', src: '—', status: 'missing' },
    ] },
    { id: 'II', name: 'Assessing Risk and Developing a Planned Response', w: '25–35%', groups: [
      { id: 'II.A', name: 'Planning an engagement', src: '—', status: 'missing' },
      { id: 'II.B', name: 'Understanding an entity and its environment (incl. economics basics, SOX governance)', src: 'ECO365, ECO372 (economics only)', status: 'thin' },
      { id: 'II.C', name: 'Control environment, business processes and IT (COSO, ITGCs, SOC reports)', src: 'ACC315 (controls context)', status: 'thin' },
      { id: 'II.D', name: 'Materiality', src: '—', status: 'missing' },
      { id: 'II.E', name: 'Assessing and responding to risks of material misstatement (fraud or error)', src: '—', status: 'missing' },
      { id: 'II.F', name: 'Planning for and using the work of others', src: '—', status: 'missing' },
      { id: 'II.G', name: 'Specific areas of engagement risk (laws, estimates, related parties, Uniform Guidance)', src: '—', status: 'missing' },
    ] },
    { id: 'III', name: 'Performing Further Procedures and Obtaining Evidence', w: '30–40%', groups: [
      { id: 'III.A', name: 'Use of data and information (databases, data reliability, analytics)', src: 'BIS221T (databases)', status: 'thin' },
      { id: 'III.B', name: 'Sufficient appropriate evidence', src: '—', status: 'missing' },
      { id: 'III.C', name: 'Sampling techniques', src: '—', status: 'missing' },
      { id: 'III.D', name: 'Procedures (tests of controls and details, analytics, confirmations)', src: '—', status: 'missing' },
      { id: 'III.E', name: 'Specific matters (estimates, investments, inventory, litigation, going concern, federal awards)', src: '—', status: 'missing' },
      { id: 'III.F', name: 'Misstatements and internal control deficiencies', src: '—', status: 'missing' },
      { id: 'III.G', name: 'Written representations', src: '—', status: 'missing' },
      { id: 'III.H', name: 'Subsequent events and subsequently discovered facts', src: '—', status: 'missing' },
    ] },
    { id: 'IV', name: 'Forming Conclusions and Reporting', w: '10–20%', groups: [
      { id: 'IV.A', name: 'Reporting on audit engagements (opinions, paragraphs, ICFR)', src: '—', status: 'missing' },
      { id: 'IV.B', name: 'Reporting on attestation engagements', src: '—', status: 'missing' },
      { id: 'IV.C', name: 'Accounting and review service engagements', src: '—', status: 'missing' },
      { id: 'IV.D', name: 'Reporting on compliance', src: '—', status: 'missing' },
      { id: 'IV.E', name: 'Other reporting considerations', src: '—', status: 'missing' },
    ] } ] }
  ],
  // gap queue -> blueprint group
  gapGroup: { 'FAR-G01': 'II.D', 'FAR-G02': 'II.D', 'FAR-G03': 'II.F', 'FAR-G04': 'II.G', 'FAR-G05': 'II.G', 'FAR-G06': 'II.H', 'FAR-G07': 'II.H', 'FAR-G08': 'II.H', 'FAR-G09': 'I.F', 'FAR-G10': 'III.E', 'FAR-G11': 'I.A', 'FAR-G12': 'I.A', 'FAR-G13': 'I.D', 'FAR-G14': 'III.F', 'FAR-G15': 'II.E', 'FAR-G16': 'II.E', 'FAR-G17': 'II.E', 'FAR-G18': 'I.A', 'FAR-G19': 'III.D', 'FAR-G20': 'II.B', 'FAR-G21': 'III.G', 'FAR-G22': 'I.A' }
};
