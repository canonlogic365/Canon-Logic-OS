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
}
];
