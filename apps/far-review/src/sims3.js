// Canon CPA Review — sims batch 3. Original practice; keys re-derived in tests/verify.js.
window.FAR_SIMS.push(
{
  id: "TBS-IIA-BANKREC", gap: "FAR-OTHER", grp: "II.A", area: "II.A Cash and cash equivalents", minutes: 15,
  title: "Bank reconciliation and cash reported",
  task: "Prepare Juniper Coffee Roasters' June 30, 2027 bank reconciliation and the cash and cash equivalents amount for its balance sheet.",
  exhibits: [
    { name: "Bank statement summary", body: `<table class="ex"><tr><td>Balance per bank, June 30</td><td>$42,750</td></tr><tr><td>Service fee charged June 30</td><td>$35</td></tr><tr><td>Customer check returned NSF</td><td>$1,250</td></tr><tr><td>Note receivable collected for Juniper ($2,000 + $60 interest)</td><td>$2,060</td></tr><tr><td>Collection fee on the note</td><td>$25</td></tr><tr><td>Check #2210 of <i>Juniper Landscaping</i> charged to our account in error</td><td>$410</td></tr></table>` },
    { name: "Cash ledger", body: `<table class="ex"><tr><td>Balance per books, June 30</td><td>$40,900</td></tr><tr><td>June 30 deposit (not on bank statement)</td><td>$5,200</td></tr><tr><td>Checks not yet cleared</td><td>#1041 $2,150 · #1047 $3,480 · #1050 $990</td></tr><tr><td>Check #1044 for supplies</td><td>Written for $780, recorded in the books as $870</td></tr></table>` },
    { name: "Other cash items", body: `<table class="ex"><tr><td>Petty cash fund</td><td>$300</td></tr><tr><td>Treasury bill bought June 15, matures August 14 (60 days)</td><td>$10,000</td></tr><tr><td>Certificate of deposit bought June 1, 6-month term</td><td>$20,000</td></tr><tr><td>Customer check dated July 10 (postdated), on hand</td><td>$1,500</td></tr></table>` }
  ],
  cells: [
    { id: "dit", type: "select", label: "The $5,200 deposit in transit is an adjustment to", options: ["Bank side", "Book side (needs a journal entry)"], answer: "Bank side", explain: "Already in the books; the bank hasn't recorded it yet. Bank-side items need no entry." },
    { id: "nsf", type: "select", label: "The NSF check is an adjustment to", options: ["Bank side", "Book side (needs a journal entry)"], answer: "Book side (needs a journal entry)", explain: "The bank already took it out; the books still count it as cash. Dr AR, Cr Cash." },
    { id: "err", type: "select", label: "The $410 check of Juniper Landscaping is an adjustment to", options: ["Bank side", "Book side (needs a journal entry)"], answer: "Bank side", explain: "A bank error. Add it back to the bank balance and ask the bank to fix it. No book entry." },
    { id: "bank", type: "num", label: "Adjusted (true) balance per bank", answer: 41740, tol: 0, explain: "$42,750 + $5,200 − ($2,150 + $3,480 + $990) + $410 = $41,740." },
    { id: "book", type: "num", label: "Adjusted (true) balance per books", answer: 41740, tol: 0, explain: "$40,900 − $35 − $1,250 + $2,060 − $25 + $90 (check #1044 overstated by $90) = $41,740. Both sides agree." },
    { id: "bookadj", type: "num", label: "Net increase to the books from the reconciling entries", answer: 840, tol: 0, explain: "−$35 − $1,250 + $2,060 − $25 + $90 = +$840." },
    { id: "ce", type: "num", label: "Cash and cash equivalents on the June 30 balance sheet", answer: 52040, tol: 0, explain: "True bank cash $41,740 + petty cash $300 + T-bill $10,000 (original maturity 60 days) = $52,040. The 6-month CD is a short-term investment; the postdated check is a receivable." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for cash flows overall, where cash equivalents are defined (000-00)", answer: "230-10", explain: "ASC 230-10 is Statement of Cash Flows > Overall; the glossary defines cash equivalents (original maturity 3 months or less)." }
  ]
},
{
  id: "TBS-IIIC-REVENUE", gap: "FAR-OTHER", grp: "III.C", area: "III.C Revenue recognition", minutes: 18,
  title: "Five-step model: allocate a bundle and roll revenue forward",
  task: "Tidewater Systems signed one contract on January 1, 2027. Apply ASC 606 and complete the grid. Round to the nearest dollar.",
  exhibits: [
    { name: "Contract summary", body: `<table class="ex"><tr><td>Customer</td><td>Bayline Clinics (creditworthy, collection probable)</td></tr><tr><td>Price</td><td>$120,000, paid in full January 1, 2027</td></tr><tr><td>Includes</td><td>(1) Scanner hardware delivered January 1; (2) installation, completed February 28 (other vendors could install it); (3) 24 months of support starting March 1, 2027</td></tr></table>` },
    { name: "Standalone selling prices", body: `<table class="ex"><tr><td>Hardware</td><td>$90,000</td></tr><tr><td>Installation</td><td>$10,000</td></tr><tr><td>24 months of support</td><td>$50,000</td></tr></table>` },
    { name: "Sales memo", body: `<p>The salesperson earned a $4,800 commission for signing the contract (paid only because the contract was signed). The sales manager wants to book all $120,000 as revenue on January 1 "since we have the cash."</p>` }
  ],
  cells: [
    { id: "po", type: "num", label: "Number of performance obligations", answer: 3, tol: 0, explain: "Hardware, installation (distinct: others could install it), and support." },
    { id: "hw", type: "num", label: "Transaction price allocated to the hardware", answer: 72000, tol: 0, explain: "$120,000 × 90/150 = $72,000. The $30,000 discount is spread across all three by relative SSP." },
    { id: "inst", type: "num", label: "Allocated to installation", answer: 8000, tol: 0, explain: "$120,000 × 10/150 = $8,000." },
    { id: "sup", type: "num", label: "Allocated to support", answer: 40000, tol: 0, explain: "$120,000 × 50/150 = $40,000." },
    { id: "rev", type: "num", label: "Total revenue recognized in 2027", answer: 96667, tol: 1, explain: "Hardware $72,000 (Jan 1) + installation $8,000 (Feb 28) + support $40,000 × 10/24 (Mar–Dec) = $16,667 → $96,667." },
    { id: "cl", type: "num", label: "Contract liability (deferred revenue) at December 31, 2027", answer: 23333, tol: 1, explain: "Cash received $120,000 − revenue $96,667 = $23,333 for the 14 months of support left." },
    { id: "comm", type: "select", label: "The $4,800 commission is", options: ["Expensed when paid", "Capitalized as a contract cost and amortized as the related goods and services transfer", "Deducted from revenue", "Added to the hardware's inventory cost"], answer: "Capitalized as a contract cost and amortized as the related goods and services transfer", explain: "Incremental cost of obtaining a contract with a benefit period over one year: capitalize and amortize on a systematic basis (ASC 340-40)." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for revenue from contracts with customers overall (000-00)", answer: "606-10", explain: "ASC 606-10 is Revenue from Contracts with Customers > Overall. Contract costs are in 340-40." }
  ]
},
{
  id: "TBS-IE-CASH2ACC", gap: "FAR-OTHER", grp: "I.E", area: "I.E Special purpose frameworks", minutes: 15,
  title: "Convert cash-basis records to accrual",
  task: "Marlow Design Studio keeps cash-basis books. Its lender wants 2027 accrual-basis net income. Use the exhibits.",
  exhibits: [
    { name: "Cash receipts and payments, 2027", body: `<table class="ex"><tr><td>Collected from customers</td><td>$410,000</td></tr><tr><td>Paid salaries</td><td>$150,000</td></tr><tr><td>Paid rent</td><td>$36,000</td></tr><tr><td>Paid for supplies</td><td>$12,000</td></tr><tr><td>Paid insurance premiums</td><td>$9,000</td></tr></table>` },
    { name: "Balances", body: `<table class="ex"><tr><th>Account</th><th>1/1/2027</th><th>12/31/2027</th></tr><tr><td>Accounts receivable</td><td>$30,000</td><td>$42,000</td></tr><tr><td>Unearned revenue</td><td>$8,000</td><td>$5,000</td></tr><tr><td>Salaries payable</td><td>$4,000</td><td>$6,500</td></tr><tr><td>Prepaid rent</td><td>$3,000</td><td>$0</td></tr><tr><td>Supplies on hand</td><td>$2,000</td><td>$3,500</td></tr><tr><td>Prepaid insurance</td><td>$1,500</td><td>$2,400</td></tr></table><p>Equipment depreciation for 2027 under GAAP: $7,000.</p>` }
  ],
  cells: [
    { id: "rev", type: "num", label: "Accrual-basis revenue", answer: 425000, tol: 0, explain: "$410,000 + AR increase $12,000 + unearned decrease $3,000 = $425,000." },
    { id: "sal", type: "num", label: "Salaries expense", answer: 152500, tol: 0, explain: "$150,000 + payable increase $2,500 = $152,500." },
    { id: "rent", type: "num", label: "Rent expense", answer: 39000, tol: 0, explain: "$36,000 + prepaid used up $3,000 = $39,000." },
    { id: "sup", type: "num", label: "Supplies expense", answer: 10500, tol: 0, explain: "$12,000 + beginning $2,000 − ending $3,500 = $10,500." },
    { id: "ins", type: "num", label: "Insurance expense", answer: 8100, tol: 0, explain: "$9,000 + beginning prepaid $1,500 − ending $2,400 = $8,100." },
    { id: "ni", type: "num", label: "Accrual-basis net income", answer: 207900, tol: 0, explain: "$425,000 − $152,500 − $39,000 − $10,500 − $8,100 − $7,000 depreciation = $207,900." },
    { id: "cashni", type: "num", label: "Cash-basis excess of receipts over payments (for comparison)", answer: 203000, tol: 0, explain: "$410,000 − ($150,000 + $36,000 + $12,000 + $9,000) = $203,000." },
    { id: "title", type: "select", label: "Proper title for the cash-basis operating statement", options: ["Income statement", "Statement of revenue collected and expenses paid", "Statement of comprehensive income", "Statement of operations — GAAP"], answer: "Statement of revenue collected and expenses paid", explain: "Special purpose framework statements must use titles that show the basis (AU-C 800 reporting)." }
  ]
},
{
  id: "TBS-IB-NFP", gap: "FAR-OTHER", grp: "I.B", area: "I.B Not-for-profit reporting", minutes: 18,
  title: "NFP statement of activities: restrictions, releases and contributed services",
  task: "Hope Harbor Youth Center is a nongovernmental not-for-profit. Use its 2027 data to complete the statement of activities amounts.",
  exhibits: [
    { name: "2027 activity", body: `<table class="ex"><tr><td>Contributions with no donor restrictions</td><td>$300,000</td></tr><tr><td>Contribution restricted by the donor to the youth mentoring program</td><td>$120,000</td></tr><tr><td>Gift to be held in perpetuity (endowment); income unrestricted by the donor</td><td>$200,000</td></tr><tr><td>Program service fees</td><td>$50,000</td></tr><tr><td>Endowment investment income (donor placed no restriction on income)</td><td>$8,000</td></tr><tr><td>Spent on the youth mentoring program (meets the restriction)</td><td>$90,000</td></tr><tr><td>Other program expenses</td><td>$180,000</td></tr><tr><td>Management and general expenses (cash)</td><td>$60,000</td></tr><tr><td>Fundraising expenses</td><td>$40,000</td></tr></table>` },
    { name: "Volunteers", body: `<p>Unskilled volunteers staffed events (would have cost $15,000 to hire). A CPA firm donated the annual audit (fair value $12,000); Hope Harbor would otherwise have paid for it.</p>` }
  ],
  cells: [
    { id: "vol", type: "select", label: "The unskilled volunteer time is", options: ["Recognized as revenue and expense", "Not recognized (may be disclosed)", "Recognized as an asset"], answer: "Not recognized (may be disclosed)", explain: "Contributed services are recognized only if they create or enhance nonfinancial assets, or require specialized skills the NFP would otherwise buy." },
    { id: "audit", type: "select", label: "The donated audit is", options: ["Recognized as contribution revenue and management and general expense of $12,000", "Not recognized", "Recognized as program expense only"], answer: "Recognized as contribution revenue and management and general expense of $12,000", explain: "Specialized skills (CPA) the NFP would otherwise purchase: recognize at fair value, revenue and expense (management and general)." },
    { id: "endow", type: "select", label: "The $200,000 endowment gift is reported in", options: ["Net assets without donor restrictions", "Net assets with donor restrictions", "A liability"], answer: "Net assets with donor restrictions", explain: "Perpetual donor restrictions stay in net assets with donor restrictions." },
    { id: "rel", type: "num", label: "Net assets released from restrictions", answer: 90000, tol: 0, explain: "Spending $90,000 on the mentoring program meets that portion of the purpose restriction." },
    { id: "prog", type: "num", label: "Total program services expense", answer: 270000, tol: 0, explain: "$90,000 mentoring + $180,000 other programs = $270,000." },
    { id: "mg", type: "num", label: "Total management and general expense", answer: 72000, tol: 0, explain: "$60,000 + donated audit $12,000 = $72,000." },
    { id: "wo", type: "num", label: "Change in net assets WITHOUT donor restrictions", answer: 78000, tol: 0, explain: "Revenue $300,000 + $50,000 + $8,000 + $12,000 = $370,000; + releases $90,000; − expenses ($270,000 + $72,000 + $40,000 = $382,000) = $78,000." },
    { id: "wr", type: "num", label: "Change in net assets WITH donor restrictions", answer: 230000, tol: 0, explain: "$120,000 + $200,000 − $90,000 released = $230,000." },
    { id: "res", type: "research", label: "Research: Topic-Subtopic for NFP contributions received (000-00)", answer: "958-605", explain: "ASC 958-605 is Not-for-Profit Entities > Revenue Recognition (contributions). This one has a 3-digit subtopic; enter 958-605. The right Topic with the wrong subtopic earns half credit." }
  ]
}
);
