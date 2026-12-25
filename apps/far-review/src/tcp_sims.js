// Canon CPA Review — TCP sims. Original practice; keys re-derived in tests/verify.js.
window.TCP_SIMS = [
{
  id: "TBS-TCP-GIFT", gap: "TCP-I.C", grp: "I.C", area: "I Individuals", minutes: 18,
  title: "Gift tax: split gifts, exclusions and Form 709",
  task: "Sam and Jordan Patel, married US citizens, made the 2026 transfers below and elect to split all gifts to third parties. Neither made taxable gifts before. Compute the amounts per spouse unless told otherwise.",
  exhibits: [
    { name: "2026 transfers (all from Sam's separate funds)", body: `<table class="ex"><tr><td>Cash to their son</td><td>$80,000</td></tr><tr><td>Daughter's tuition, paid directly to her university</td><td>$40,000</td></tr><tr><td>To an irrevocable trust for their grandchildren, who can't receive anything until age 25</td><td>$60,000</td></tr><tr><td>Cash to a public charity</td><td>$25,000</td></tr><tr><td>Cash to Jordan (spouse)</td><td>$100,000</td></tr></table>` },
    { name: "Given amounts", body: `<table class="ex"><tr><td>2026 annual exclusion</td><td>$19,000 per donee</td></tr><tr><td>2026 basic exclusion amount</td><td>$15,000,000</td></tr></table>` }
  ],
  cells: [
    { id: "son", type: "num", label: "Taxable gift to the son, per spouse", answer: 21000, tol: 0, explain: "Split: $40,000 each − $19,000 exclusion = $21,000." },
    { id: "tuit", type: "num", label: "Taxable gift for the tuition, per spouse", answer: 0, tol: 0, explain: "Tuition paid directly to the school is excluded." },
    { id: "trust", type: "num", label: "Taxable gift to the trust, per spouse", answer: 30000, tol: 0, explain: "A future interest gets no annual exclusion: $60,000 / 2 = $30,000 each." },
    { id: "char", type: "num", label: "Taxable gift to the charity, per spouse", answer: 0, tol: 0, explain: "Fully offset by the charitable deduction." },
    { id: "spouse", type: "num", label: "Taxable gift to Jordan", answer: 0, tol: 0, explain: "Unlimited marital deduction for a US-citizen spouse." },
    { id: "tot", type: "num", label: "Total taxable gifts, per spouse", answer: 51000, tol: 0, explain: "$21,000 + $30,000 = $51,000." },
    { id: "left", type: "num", label: "Basic exclusion left for each spouse after 2026", answer: 14949000, tol: 0, explain: "$15,000,000 − $51,000 = $14,949,000. No gift tax is due." },
    { id: "f709", type: "select", label: "Who files Form 709?", options: ["Both spouses, by April 15, 2027", "Only Sam", "Nobody, because no tax is due", "Only if the trust gift exceeds $1 million"], answer: "Both spouses, by April 15, 2027", explain: "Each spouse has taxable gifts, and gift splitting needs both spouses' consent on a return." }
  ]
},
{
  id: "TBS-TCP-FORMLIQ", gap: "TCP-III.A", grp: "III.A", area: "III Entity planning", minutes: 18,
  title: "Forming a corporation under Section 351, and liquidating one",
  task: "Part 1: Ana, Ben and Cal form Delta Corp. Part 2 is a separate company. Compute each amount.",
  exhibits: [
    { name: "Part 1: Delta Corp formation", body: `<table class="ex"><tr><th>Person</th><th>Gives</th><th>Gets</th></tr><tr><td>Ana</td><td>Land: basis $60,000, fair value $100,000</td><td>Stock worth $90,000 + $10,000 cash</td></tr><tr><td>Ben</td><td>Cash $50,000</td><td>Stock worth $50,000</td></tr><tr><td>Cal</td><td>Legal and setup services</td><td>Stock worth $15,000</td></tr></table>` },
    { name: "Part 2: Omega Inc. liquidation", body: `<p>Omega, a C corporation, completely liquidates. It distributes a building (adjusted basis $200,000, fair value $260,000) to its sole shareholder, an individual whose stock basis is $150,000 (held 6 years). No liabilities.</p>` }
  ],
  cells: [
    { id: "ctl", type: "select", label: "Does Section 351 apply to Ana and Ben?", options: ["Yes: property transferors own 140/155 (about 90%), at least 80%", "No: Cal's stock breaks control", "No: Ana received boot", "Only to Ben"], answer: "Yes: property transferors own 140/155 (about 90%), at least 80%", explain: "Cal's services stock doesn't count, but Ana and Ben together still have 80% or more." },
    { id: "again", type: "num", label: "Gain Ana recognizes", answer: 10000, tol: 0, explain: "Realized $40,000; recognized up to boot, $10,000." },
    { id: "abasis", type: "num", label: "Ana's basis in her Delta stock", answer: 60000, tol: 0, explain: "$60,000 + $10,000 gain − $10,000 boot = $60,000." },
    { id: "land", type: "num", label: "Delta's basis in the land", answer: 70000, tol: 0, explain: "$60,000 + $10,000 gain recognized by Ana." },
    { id: "cal", type: "num", label: "Cal's ordinary income", answer: 15000, tol: 0, explain: "Stock received for services is compensation: $15,000 (also his stock basis)." },
    { id: "ocorp", type: "num", label: "Omega's recognized gain on the distribution", answer: 60000, tol: 0, explain: "Section 336: as if sold. $260,000 − $200,000 = $60,000." },
    { id: "osh", type: "num", label: "Shareholder's long-term capital gain", answer: 110000, tol: 0, explain: "Section 331: $260,000 − $150,000 = $110,000." },
    { id: "obld", type: "num", label: "Shareholder's basis in the building", answer: 260000, tol: 0, explain: "Fair value at distribution." }
  ]
},
{
  id: "TBS-TCP-DISPOSE", gap: "TCP-IV.B", grp: "IV.B", area: "IV Property transactions", minutes: 20,
  title: "Business asset sales: recapture, Section 1231 netting and lookback",
  task: "Rosa Lin, a sole proprietor, sold these business assets in 2026, all held more than a year. Her net Section 1231 losses from 2021-2025 not yet recaptured total $8,000.",
  exhibits: [
    { name: "Sales", body: `<table class="ex"><tr><th>Asset</th><th>Cost</th><th>Accumulated depreciation</th><th>Sale price</th></tr><tr><td>Machine A</td><td>$80,000</td><td>$50,000</td><td>$45,000</td></tr><tr><td>Machine B</td><td>$40,000</td><td>$10,000</td><td>$52,000</td></tr><tr><td>Land (parking lot)</td><td>$27,000</td><td>—</td><td>$20,000</td></tr><tr><td>Building (straight-line)</td><td>$300,000</td><td>$60,000</td><td>$330,000</td></tr></table>` }
  ],
  cells: [
    { id: "a1245", type: "num", label: "Section 1245 ordinary income on Machine A", answer: 15000, tol: 0, explain: "Gain $45,000 − $30,000 = $15,000, all within the $50,000 of depreciation." },
    { id: "b1245", type: "num", label: "Section 1245 ordinary income on Machine B", answer: 10000, tol: 0, explain: "Gain $22,000; recapture limited to depreciation $10,000. The other $12,000 is Section 1231." },
    { id: "u1250", type: "num", label: "Unrecaptured Section 1250 gain on the building", answer: 60000, tol: 0, explain: "Gain $90,000; straight-line depreciation $60,000 is unrecaptured 1250 gain (up to 25%). No ordinary 1250 recapture with straight-line." },
    { id: "net1231", type: "num", label: "Net Section 1231 gain", answer: 95000, tol: 0, explain: "Machine B $12,000 + building $90,000 − land loss $7,000 = $95,000." },
    { id: "look", type: "num", label: "Net Section 1231 gain treated as ordinary under the 5-year lookback", answer: 8000, tol: 0, explain: "Recapture the $8,000 of prior unrecaptured net 1231 losses." },
    { id: "ltcg", type: "num", label: "Net Section 1231 gain treated as long-term capital gain", answer: 87000, tol: 0, explain: "$95,000 − $8,000 = $87,000." },
    { id: "ord", type: "num", label: "Total ordinary income from these sales", answer: 33000, tol: 0, explain: "$15,000 + $10,000 + $8,000 = $33,000." }
  ]
},
{
  id: "TBS-TCP-ESTTAX", gap: "TCP-I.A", grp: "I.A", area: "I Individuals", minutes: 14,
  title: "Estimated tax safe harbor",
  task: "Priya Shah wants to avoid any 2026 underpayment penalty while paying as little as possible during the year. Compute the amounts.",
  exhibits: [
    { name: "Facts", body: `<table class="ex"><tr><td>2025 total tax (full 12-month year, return filed)</td><td>$40,000</td></tr><tr><td>2025 AGI</td><td>$180,000</td></tr><tr><td>Projected 2026 total tax</td><td>$52,000</td></tr><tr><td>2026 federal withholding from wages (treated as paid evenly through the year)</td><td>$30,000</td></tr></table>` }
  ],
  cells: [
    { id: "req", type: "num", label: "Required annual payment (smallest safe harbor)", answer: 44000, tol: 0, explain: "Lesser of 90% × $52,000 = $46,800 or 110% × $40,000 = $44,000 (110% because 2025 AGI was over $150,000)." },
    { id: "inst", type: "num", label: "Required amount per quarterly installment", answer: 11000, tol: 0, explain: "$44,000 ÷ 4 = $11,000." },
    { id: "est", type: "num", label: "Total estimated payments needed beyond withholding", answer: 14000, tol: 0, explain: "$44,000 − $30,000 = $14,000 ($3,500 a quarter, since withholding counts as $7,500 a quarter)." },
    { id: "low", type: "num", label: "Required annual payment if 2025 AGI had been $140,000 instead", answer: 40000, tol: 0, explain: "Then the prior-year test is 100%: lesser of $46,800 or $40,000." },
    { id: "q4", type: "select", label: "The fourth 2026 installment is due", options: ["January 15, 2027", "December 15, 2026", "April 15, 2027", "September 15, 2026"], answer: "January 15, 2027", explain: "Individual installments: April 15, June 15, September 15 and January 15 of the next year." },
    { id: "small", type: "select", label: "No penalty applies at all if the tax shown on the return, less withholding, is", options: ["Under $1,000", "Under $5,000", "Under 10% of the tax", "Paid by April 15"], answer: "Under $1,000", explain: "IRC 6654(e)(1): the $1,000 exception." }
  ]
},
{
  id: "TBS-TCP-SDIST", gap: "TCP-II.B", grp: "II.B", area: "II Entities", minutes: 15,
  title: "S corporation distribution with accumulated E&P",
  task: "Orbit Inc. was a C corporation before electing S status. Its sole shareholder, Lena, receives a $70,000 cash distribution at year-end, after this year's income has been added to AAA and to her basis. No elections are made to change the ordering.",
  exhibits: [
    { name: "Balances before the distribution", body: `<table class="ex"><tr><td>Accumulated adjustments account (AAA)</td><td>$30,000</td></tr><tr><td>Accumulated E&P from C years</td><td>$20,000</td></tr><tr><td>Lena's stock basis</td><td>$45,000</td></tr></table>` }
  ],
  cells: [
    { id: "aaa", type: "num", label: "Tax-free return of basis from AAA", answer: 30000, tol: 0, explain: "First tier: up to AAA, $30,000, reduces basis tax-free." },
    { id: "div", type: "num", label: "Dividend income", answer: 20000, tol: 0, explain: "Second tier: accumulated E&P, $20,000, is a taxable dividend and doesn't reduce basis." },
    { id: "rob", type: "num", label: "Further tax-free return of basis", answer: 15000, tol: 0, explain: "Remaining distribution $20,000; remaining basis $45,000 − $30,000 = $15,000." },
    { id: "gain", type: "num", label: "Capital gain", answer: 5000, tol: 0, explain: "$20,000 − $15,000 = $5,000 in excess of basis." },
    { id: "end", type: "num", label: "Lena's ending stock basis", answer: 0, tol: 0, explain: "$45,000 − $30,000 − $15,000 = $0." },
    { id: "big", type: "select", label: "If Orbit sells an asset it held on the conversion date, at a built-in gain, within the recognition period, the corporation", options: ["Pays tax on the built-in gain at the top corporate rate", "Pays nothing; S corporations never pay tax", "Passes the tax to Lena as a credit", "Must revoke its S election"], answer: "Pays tax on the built-in gain at the top corporate rate", explain: "IRC 1374: built-in gains tax during the 5-year recognition period." }
  ]
},
{
  id: "TBS-TCP-PDIST", gap: "TCP-II.C", grp: "II.C", area: "II Entities", minutes: 14,
  title: "Partnership current distribution",
  task: "Sam's outside basis in the Cedar partnership is $40,000 before a current (non-liquidating) distribution. The partnership has no hot-asset issues and makes no Section 754 election.",
  exhibits: [
    { name: "Distribution to Sam", body: `<table class="ex"><tr><th>Item</th><th>Partnership basis</th><th>Fair value</th></tr><tr><td>Cash</td><td>$15,000</td><td>$15,000</td></tr><tr><td>Inventory</td><td>$10,000</td><td>$12,000</td></tr><tr><td>Land</td><td>$30,000</td><td>$50,000</td></tr></table>` }
  ],
  cells: [
    { id: "g", type: "num", label: "Gain Sam recognizes", answer: 0, tol: 0, explain: "Gain arises only if cash exceeds outside basis: $15,000 < $40,000." },
    { id: "inv", type: "num", label: "Sam's basis in the inventory", answer: 10000, tol: 0, explain: "Basis after cash $25,000. Inventory takes its partnership basis first, $10,000." },
    { id: "land", type: "num", label: "Sam's basis in the land", answer: 15000, tol: 0, explain: "Capped at remaining outside basis: $25,000 − $10,000 = $15,000." },
    { id: "out", type: "num", label: "Sam's outside basis after the distribution", answer: 0, tol: 0, explain: "$40,000 − $15,000 − $10,000 − $15,000 = $0." },
    { id: "char", type: "select", label: "If Sam sells the land later, the $15,000 basis means", options: ["More gain is taxed later; the step-down defers, not removes, gain", "The $15,000 basis cut is a deductible loss now", "The partnership recognizes $15,000 now", "Nothing; land basis is always the partnership's"], answer: "More gain is taxed later; the step-down defers, not removes, gain", explain: "No loss is recognized on a current distribution; the lower basis carries the gain forward." }
  ]
},
{
  id: "TBS-TCP-1031", gap: "TCP-IV.A", grp: "IV.A", area: "IV Property", minutes: 18,
  title: "Like-kind exchange with boot, and an involuntary conversion",
  task: "Ridge LLC (a disregarded entity owned by Maya) completes two transactions this year. Compute Maya's results.",
  exhibits: [
    { name: "1. Exchange of office buildings", body: `<table class="ex"><tr><td>Building given up: fair value $500,000, adjusted basis $300,000, mortgage $100,000 (assumed by the other party)</td></tr><tr><td>Received: building worth $420,000, subject to a $40,000 mortgage Maya assumes, plus $20,000 cash</td></tr><tr><td>Both buildings are held for investment. The replacement was identified within 45 days and received within 180 days</td></tr></table>` },
    { name: "2. Warehouse fire", body: `<table class="ex"><tr><td>Warehouse (business property) adjusted basis $150,000</td></tr><tr><td>Insurance proceeds $260,000</td></tr><tr><td>A replacement warehouse bought within the replacement period for $230,000; Maya elects to defer</td></tr></table>` }
  ],
  cells: [
    { id: "real", type: "num", label: "Realized gain on the exchange", answer: 200000, tol: 0, explain: "Amount realized: $420,000 + $20,000 cash + $100,000 relief − $40,000 assumed = $500,000. Less basis $300,000." },
    { id: "boot", type: "num", label: "Boot received on the exchange", answer: 80000, tol: 0, explain: "Net liability relief $100,000 − $40,000 = $60,000, plus $20,000 cash. Liabilities assumed offset liabilities relieved, not cash received." },
    { id: "rec", type: "num", label: "Recognized gain on the exchange", answer: 80000, tol: 0, explain: "Lesser of realized gain $200,000 or boot $80,000." },
    { id: "nb", type: "num", label: "Basis of the new building", answer: 300000, tol: 0, explain: "Fair value $420,000 − deferred gain $120,000 = $300,000." },
    { id: "frec", type: "num", label: "Recognized gain on the fire", answer: 30000, tol: 0, explain: "Realized $110,000; proceeds not reinvested $260,000 − $230,000 = $30,000." },
    { id: "fnb", type: "num", label: "Basis of the replacement warehouse", answer: 150000, tol: 0, explain: "$230,000 − deferred gain $80,000 = $150,000." },
    { id: "per", type: "select", label: "Replacement period if the warehouse had been condemned instead of burned", options: ["3 years after the end of the first tax year with gain", "2 years after the end of the first tax year with gain", "180 days", "1 year"], answer: "3 years after the end of the first tax year with gain", explain: "IRC 1033(g)(4): 3 years for condemned business or investment real property (2 years for a fire)." }
  ]
}
];
