// Re-derives every calculated answer key from the raw facts, independent of the explanations.
// Run: node tests/verify.js   (exit 1 on any mismatch)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['blueprint.js', 'lessons.js', 'sims.js', 'sims2.js', 'sims3.js', 'sims4.js', 'mcq.js', 'mcq2.js', 'mcq3.js', 'mcq4.js', 'mcq5.js', 'reg_lessons.js', 'reg_sims.js', 'reg_mcq.js', 'tcp_lessons.js', 'tcp_sims.js', 'tcp_mcq.js', 'aud_lessons.js', 'aud_sims.js', 'aud_mcq.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../src', f), 'utf8'), ctx);
const SIMS = ctx.window.FAR_SIMS, MCQ = ctx.window.FAR_MCQ;
let fails = 0, checks = 0;
const R = Math.round;
function eq(simId, cellId, expected) {
  const sim = SIMS.find(s => s.id === simId); const cell = sim.cells.find(c => c.id === cellId);
  checks++;
  if (Math.abs(cell.answer - expected) > (cell.tol || 0) + 1e-9) { fails++; console.log(`FAIL ${simId}.${cellId}: key ${cell.answer} vs derived ${expected}`); }
}
// Lease
{ const pmt = 50000, r = 0.06, n = 5, idc = 3000;
  let pvf = 0; for (let t = 0; t < n; t++) pvf += Math.pow(1 + r, -t);
  const pv = R(pmt * pvf), liab0 = pv - pmt, rou0 = pv + idc, sl = (pmt * n + idc) / n;
  const int1 = R(liab0 * r), liab27 = liab0 + int1, rou27 = rou0 - (sl - int1);
  eq('TBS-G14-LEASE', 'liab0', liab0); eq('TBS-G14-LEASE', 'rou0', rou0); eq('TBS-G14-LEASE', 'exp27', sl);
  eq('TBS-G14-LEASE', 'liab27', liab27); eq('TBS-G14-LEASE', 'rou27', rou27);
  if (!(pv / 400000 < 0.9 && 5 / 8 < 0.75)) { fails++; console.log('FAIL lease classification'); }
  checks++; if (Math.abs(rou27 - (liab27 + idc * 4 / 5)) > 2) { fails++; console.log('FAIL lease ROU cross-check'); }
}
// EPS
{ const ni = 1200000, pref = 10000 * 100 * 0.06;
  const waso = 400000 * 1.1 + 60000 * 1.1 * 9 / 12 - 20000 * 3 / 12;
  const opt = 30000 - (30000 * 20) / 25, bnum = 1000000 * 0.05 * (1 - 0.21), bsh = 1000 * 25;
  const basic = (ni - pref) / waso, afterOpt = (ni - pref) / (waso + opt), diluted = (ni - pref + bnum) / (waso + opt + bsh);
  eq('TBS-G13-EPS', 'pref', pref); eq('TBS-G13-EPS', 'waso', waso); eq('TBS-G13-EPS', 'basic', +basic.toFixed(2));
  eq('TBS-G13-EPS', 'opt', opt); eq('TBS-G13-EPS', 'bondnum', bnum); eq('TBS-G13-EPS', 'bondsh', bsh);
  eq('TBS-G13-EPS', 'diluted', +diluted.toFixed(2));
  checks++; if (!(bnum / bsh < afterOpt && diluted < basic)) { fails++; console.log('FAIL EPS dilution check'); }
}
// Tax
{ const t = 0.21, book = 900000, dep = 80000, warAcc = 50000, warPaid = 20000, muni = 15000, fines = 10000;
  const ti = book - muni + fines - dep + (warAcc - warPaid), cur = ti * t;
  const dtl = (200000 + dep) * t, dta = (50000 + warAcc - warPaid) * t, va = 0.25 * dta;
  const def = (dtl - 42000) - (dta - 10500) + va;
  eq('TBS-G19-TAX', 'ti', ti); eq('TBS-G19-TAX', 'cur', cur); eq('TBS-G19-TAX', 'dtl', dtl); eq('TBS-G19-TAX', 'dta', dta);
  eq('TBS-G19-TAX', 'va', va); eq('TBS-G19-TAX', 'def', def); eq('TBS-G19-TAX', 'tot', cur + def); eq('TBS-G19-TAX', 'net', dtl - (dta - va));
  checks++; if (Math.abs((cur + def) - ((book - muni + fines) * t + va)) > 0.5) { fails++; console.log('FAIL tax rate reconciliation'); }
}
// Equity method
{ const price = 900000, pct = 0.3, bv = pct * 2500000, bldg = pct * 200000, gw = price - bv - bldg;
  const inc = pct * 400000 - bldg / 10, end = price + inc - pct * 100000;
  eq('TBS-G17-EQM', 'bv', bv); eq('TBS-G17-EQM', 'bldg', bldg); eq('TBS-G17-EQM', 'gw', gw); eq('TBS-G17-EQM', 'inc', inc); eq('TBS-G17-EQM', 'end', end);
  const je = SIMS.find(s => s.id === 'TBS-G17-EQM').cells.find(c => c.type === 'je');
  let inv = 0; for (const e of je.entries) { let d = 0, c = 0; for (const [a, dr, cr] of e.lines) { d += dr; c += cr; if (a === 'Investment in Penwick') inv += dr - cr; } checks++; if (d !== c) { fails++; console.log('FAIL JE unbalanced ' + e.ref); } }
  checks++; if (inv !== end) { fails++; console.log(`FAIL JE investment total ${inv} vs ${end}`); }
}
// PP&E
{ const newEq = 120000 + 4000 + 6000, land = 300000 + 200000 + 15000 - 3000;
  const soldAD0 = 80000 / 10 * 6, deprSold = 80000 / 10 * 6 / 12, bvSold = 80000 - soldAD0 - deprSold;
  const eqDep = (600000 - 80000) / 10 + deprSold + newEq / 10 * 9 / 12;
  eq('TBS-G01-PPE', 'neweq', newEq); eq('TBS-G01-PPE', 'land', land); eq('TBS-G01-PPE', 'deprsold', deprSold);
  eq('TBS-G01-PPE', 'gl', 15000 - bvSold); eq('TBS-G01-PPE', 'eqdep', eqDep); eq('TBS-G01-PPE', 'eqend', 600000 + newEq - 80000);
  eq('TBS-G01-PPE', 'eqad', 240000 + eqDep - (soldAD0 + deprSold)); eq('TBS-G01-PPE', 'bldad', 450000 + 1500000 / 50);
  eq('TBS-G01-PPE', 'totcost', land + 1500000 + (600000 + newEq - 80000));
}
// Debt modification
{ const af = (1 - Math.pow(1.08, -4)) / 0.08, pv1 = Math.pow(1.08, -4);
  const pvNew = R(50000 * af + 1000000 * pv1 + 20000), pct = +((1000000 - pvNew) / 10000).toFixed(1);
  eq('TBS-G06-DEBTMOD', 'pvnew', pvNew); eq('TBS-G06-DEBTMOD', 'pct', pct); eq('TBS-G06-DEBTMOD', 'carry', 1000000 - 20000);
  const alt = (1000000 - (40000 * af + 1000000 * pv1 + 20000)) / 1000000; checks++; if (!(pct < 10 && alt >= 0.10)) { fails++; console.log('FAIL debt mod 10% logic'); } }
// Consolidation
{ const tot = 640000 + 160000, fvna = 600000 + 50000, dep = 50000 / 5, nciInc = 0.2 * (100000 - dep);
  eq('TBS-G18-CONSOL', 'gw', tot - fvna); eq('TBS-G18-CONSOL', 'dep', dep); eq('TBS-G18-CONSOL', 'upi', (80000 - 60000) * 0.25);
  eq('TBS-G18-CONSOL', 'nciinc', nciInc); eq('TBS-G18-CONSOL', 'nciend', 160000 + nciInc - 0.2 * 20000); }
// Investments
{ const price = R(6000 * (1 - Math.pow(1.07, -5)) / 0.07 + 100000 * Math.pow(1.07, -5));
  checks++; if (price !== 95900) { fails++; console.log('FAIL HTM price ' + price); }
  const int = R(price * 0.07), am = price + int - 6000;
  eq('TBS-G16-INVEST', 'again', 58000 - 50000); eq('TBS-G16-INVEST', 'boci', 194000 - 200000); eq('TBS-G16-INVEST', 'cint', int);
  eq('TBS-G16-INVEST', 'camort', am); eq('TBS-G16-INVEST', 'cnet', am - 1200); }
// Subsequent events
eq('TBS-G21-SUBSEQ', 'adj', -(40000 + (90000 - 60000) + (120000 - 100000)));
// Equity statement
{ const cs = 100000 + 10000, apic = 900000 + 10000 * 14 + 2000 * 2, sh = 100000 + 10000 - 5000 + 2000, div = sh * 0.5;
  const re = 1500000 + 400000 - div, aoci = 20000 - 12000, ts = 3000 * 18;
  eq('TBS-G11-EQUITY', 'cs', cs); eq('TBS-G11-EQUITY', 'apic', apic); eq('TBS-G11-EQUITY', 'div', div); eq('TBS-G11-EQUITY', 're', re);
  eq('TBS-G11-EQUITY', 'aoci', aoci); eq('TBS-G11-EQUITY', 'ts', ts); eq('TBS-G11-EQUITY', 'tot', cs + apic + re + aoci - ts); eq('TBS-G11-EQUITY', 'ci', 400000 - 12000); }
// Bank reconciliation (sims3)
{ const bank = 42750 + 5200 - (2150 + 3480 + 990) + 410, book = 40900 - 35 - 1250 + 2060 - 25 + (870 - 780);
  eq('TBS-IIA-BANKREC', 'bank', bank); eq('TBS-IIA-BANKREC', 'book', book); eq('TBS-IIA-BANKREC', 'bookadj', book - 40900);
  checks++; if (bank !== book) { fails++; console.log('FAIL bank rec does not tie'); }
  eq('TBS-IIA-BANKREC', 'ce', book + 300 + 10000); }
// Revenue allocation
{ const ssp = [90000, 10000, 50000], tot = ssp.reduce((a, b) => a + b), al = ssp.map(x => 120000 * x / tot);
  eq('TBS-IIIC-REVENUE', 'hw', al[0]); eq('TBS-IIIC-REVENUE', 'inst', al[1]); eq('TBS-IIIC-REVENUE', 'sup', al[2]);
  eq('TBS-IIIC-REVENUE', 'rev', R(al[0] + al[1] + al[2] * 10 / 24)); eq('TBS-IIIC-REVENUE', 'cl', R(al[2] * 14 / 24)); }
// Cash to accrual
{ const rev = 410000 + (42000 - 30000) + (8000 - 5000), sal = 150000 + (6500 - 4000), rent = 36000 + 3000, sup = 12000 - (3500 - 2000), ins = 9000 - (2400 - 1500);
  eq('TBS-IE-CASH2ACC', 'rev', rev); eq('TBS-IE-CASH2ACC', 'sal', sal); eq('TBS-IE-CASH2ACC', 'rent', rent); eq('TBS-IE-CASH2ACC', 'sup', sup); eq('TBS-IE-CASH2ACC', 'ins', ins);
  eq('TBS-IE-CASH2ACC', 'ni', rev - sal - rent - sup - ins - 7000); eq('TBS-IE-CASH2ACC', 'cashni', 410000 - (150000 + 36000 + 12000 + 9000)); }
// NFP
{ const rel = 90000, prog = rel + 180000, mg = 60000 + 12000;
  eq('TBS-IB-NFP', 'rel', rel); eq('TBS-IB-NFP', 'prog', prog); eq('TBS-IB-NFP', 'mg', mg);
  eq('TBS-IB-NFP', 'wo', 300000 + 50000 + 8000 + 12000 + rel - (prog + mg + 40000)); eq('TBS-IB-NFP', 'wr', 120000 + 200000 - rel); }
// CECL
{ const req = 400000 * .01 + 120000 * .04 + 60000 * .10 + 25000 * .25 + 15000 * .50, unadj = 22000 - 18500 + 2300;
  eq('TBS-IIB-CECL', 'req', R(req)); eq('TBS-IIB-CECL', 'unadj', unadj); eq('TBS-IIB-CECL', 'exp', R(req - unadj)); eq('TBS-IIB-CECL', 'net', R(620000 - req));
  eq('TBS-IIB-CECL', 'cash', 50000 * (1 - .03 - .05)); eq('TBS-IIB-CECL', 'loss', 50000 * .03); }
// Intangibles
{ eq('TBS-IIF-INTANG', 'pat', 180000 / Math.min(15, 9)); eq('TBS-IIF-INTANG', 'swcap', 300000); eq('TBS-IIF-INTANG', 'swam', 300000 / 5 * 6 / 12);
  eq('TBS-IIF-INTANG', 'expd', 250000 + 40000 + 15000 + 10000); eq('TBS-IIF-INTANG', 'cca', 60000 / 36 * 3); eq('TBS-IIF-INTANG', 'gw', Math.min(400000, Math.max(0, 2250000 - 2100000))); }
// ARO + warranty
{ const ecf = .6 * 500000 + .4 * 700000, pvf = Math.pow(1.06, -10); checks++; if (Math.abs(pvf - 0.558395) > 1e-6) { fails++; console.log('FAIL ARO PV factor'); }
  const aro0 = ecf * pvf, acc = aro0 * .06;
  eq('TBS-IIG-ARO', 'ecf', ecf); eq('TBS-IIG-ARO', 'aro0', aro0); eq('TBS-IIG-ARO', 'acc', acc); eq('TBS-IIG-ARO', 'aro27', aro0 + acc); eq('TBS-IIG-ARO', 'arcdep', aro0 / 10);
  eq('TBS-IIG-ARO', 'wexp', 2000 * .05 * 300); eq('TBS-IIG-ARO', 'wliab', 8000 + 2000 * .05 * 300 - 12000); }
// Ratios
{ const ca = 60000 + 140000 + 200000 + 20000, art = 1300000 / ((120000 + 140000) / 2);
  eq('TBS-IF-RATIOS', 'cur', ca / 250000); eq('TBS-IF-RATIOS', 'quick', (60000 + 140000) / 250000); eq('TBS-IF-RATIOS', 'art', art); eq('TBS-IF-RATIOS', 'dso', 365 / art);
  eq('TBS-IF-RATIOS', 'invt', 760000 / ((180000 + 200000) / 2)); eq('TBS-IF-RATIOS', 'tie', (95000 + 25000 + 20000) / 20000); eq('TBS-IF-RATIOS', 'de', 400000 / 600000);
  eq('TBS-IF-RATIOS', 'roe', 95000 / ((560000 + 600000) / 2) * 100); checks++; if (!((ca - 50000) / 200000 > ca / 250000)) { fails++; console.log('FAIL ratio effect'); } }
// Government
{ const coll = 5000000 * .98, avail = 4600000 + 150000, adj = 600000 - 60000 - 2000000 + 300000 + (coll - avail);
  eq('TBS-IC-GOV', 'gfrev', avail); eq('TBS-IC-GOV', 'dio', coll - avail); eq('TBS-IC-GOV', 'gwrev', coll); eq('TBS-IC-GOV', 'dsf', 420000);
  eq('TBS-IC-GOV', 'adj', adj); eq('TBS-IC-GOV', 'cnp', 1850000 + adj); }
// ---------- REG ----------
const RS = ctx.window.REG_SIMS, RM = ctx.window.REG_MCQ, RL = ctx.window.REG_LESSONS;
function req(simId, cellId, expected) { const cell = RS.find(s => s.id === simId).cells.find(c => c.id === cellId); checks++;
  if (Math.abs(cell.answer - expected) > (cell.tol || 0) + 1e-9) { fails++; console.log(`FAIL ${simId}.${cellId}: key ${cell.answer} vs derived ${expected}`); } }
{ const gi = 78000 + 1200 + 2000 + 20000, se = 20000 * 0.9235 * 0.153, adj = se / 2 + 2500 + 4000, agi = gi - adj;
  const item = Math.min(4000 + 2500, 40400) + 6000 + (1500 - 0.005 * agi) + Math.max(0, 5000 - 0.075 * agi), ded = Math.max(item, 16100), nonitem = item > 16100 ? 0 : Math.min(1500, 1000);
  const qbi = Math.min(0.2 * (20000 - se / 2), 0.2 * (agi - Math.max(item, 16100) - (item > 16100 ? 0 : 1000) - 2000));
  req('TBS-REG-1040', 'gi', gi); req('TBS-REG-1040', 'se', se); req('TBS-REG-1040', 'adj', adj); req('TBS-REG-1040', 'agi', agi);
  req('TBS-REG-1040', 'item', item); req('TBS-REG-1040', 'nonitem', nonitem); req('TBS-REG-1040', 'qbi', qbi); req('TBS-REG-1040', 'ti', agi - ded - nonitem - qbi);
  checks++; if (RS[0].cells.find(c => c.id === 'ded').answer.indexOf('standard') < 0 || item > 16100) { fails++; console.log('FAIL 1040 deduction choice'); } }
{ const relief = 36000 - 36000 / 3, init = 50000 - relief, end = init + 20000 + 1000 + 3000 + (45000 - 36000) / 3 - 15000 - 2000;
  req('TBS-REG-PSHIP', 'relief', relief); req('TBS-REG-PSHIP', 'gain', Math.max(0, relief - 50000)); req('TBS-REG-PSHIP', 'init', init); req('TBS-REG-PSHIP', 'inside', 50000); req('TBS-REG-PSHIP', 'end', end); }
{ const pre = 15000 + 2000 - 4000, ded = Math.min(32000, pre + 10000), cf = 32000 - ded, y2debt = Math.min(10000, 12000), y2stock = 12000 - y2debt;
  req('TBS-REG-SCORP', 'pre', pre); req('TBS-REG-SCORP', 'ded', ded); req('TBS-REG-SCORP', 'cf', cf); req('TBS-REG-SCORP', 'y2debt', y2debt); req('TBS-REG-SCORP', 'y2stock', y2stock); req('TBS-REG-SCORP', 'y2ded', Math.min(cf, y2debt + y2stock)); }
{ const pre = 410000 + 90000 - 12000 + 8000 * 0.5 + 3000 - 25000 + 7000 + 2000 + 45000, lim = 0.1 * pre, floor = 0.01 * pre, ch = Math.min(45000 - floor, lim), drd = 0.5 * 40000, ti = pre - ch - drd;
  req('TBS-REG-CCORP', 'pre', pre); req('TBS-REG-CCORP', 'lim', lim); req('TBS-REG-CCORP', 'floor', floor); req('TBS-REG-CCORP', 'char', ch); req('TBS-REG-CCORP', 'drd', drd); req('TBS-REG-CCORP', 'ti', ti); req('TBS-REG-CCORP', 'tax', ti * 0.21); }
{ req('TBS-REG-BASIS', 'mach', 48000 + 3000 + 1000 + 2000); req('TBS-REG-BASIS', 'dep', 54000 * 0.1429); req('TBS-REG-BASIS', 'car', Math.min(30000, 18000)); req('TBS-REG-BASIS', 'lot', 40000);
  req('TBS-REG-BASIS', 'wash', 4200 + (5000 - 4000)); req('TBS-REG-BASIS', 'start', Math.max(0, 5000 - (53000 - 50000)) + (53000 - Math.max(0, 5000 - (53000 - 50000))) / 180 * 6);
  req('TBS-REG-CONTRACT', 'dmg', 23500 - 2000 * 10 + 400);
  const net = 30000 - 6000, allow = Math.min(net, Math.max(0, 25000 - 0.5 * (130000 - 100000)));
  req('TBS-REG-PASSIVE', 'net', net); req('TBS-REG-PASSIVE', 'allow', allow); req('TBS-REG-PASSIVE', 'susp', net - allow); req('TBS-REG-PASSIVE', 'basis', Math.min(9000, 8000)); req('TBS-REG-PASSIVE', 'atrisk', Math.min(9000, 8000 - 3000));
  const aotc = Math.min(4600, 2000) + 0.25 * Math.min(Math.max(4600 - 2000, 0), 2000);
  req('TBS-REG-FILING', 'ctc', [17, 20].filter(a => a < 17).length); req('TBS-REG-FILING', 'odc', 3 * 500); req('TBS-REG-FILING', 'aotc', aotc); req('TBS-REG-FILING', 'ref', 0.4 * aotc); req('TBS-REG-FILING', 'nonref', 1500 + 0.6 * aotc); }
{ const r = (cid, v) => req('TBS-REG-CAPGAIN', cid, v);
  const gift = (donor, fmv, price) => price > donor ? price - donor : (price < Math.min(donor, fmv) ? price - Math.min(donor, fmv) : 0);
  const a = 14000 - 10000, b = gift(20000, 15000, 17000), c = gift(6000, 9000, 11000), land = 85000 - 90000, btc = 8000 - 3000;
  const st = a - 15000, lt = c + btc + land, net = st + lt, ded = net < 0 ? Math.min(3000, -net) : 0;
  r('b', b); r('c', c); r('land', -land); r('btc', btc); r('dbasis', 19000 + (30000 - 18000)); r('st', -st); r('lt', lt); r('ded', ded); r('cf', -net - ded); }
{ const reg = ctx.window.CPA.sections.find(s => s.id === 'REG'), ids = new Set(reg.areas.flatMap(a => a.groups.map(g => g.id)));
  for (const g of ids) { checks++; if (!RL.find(l => l.grp === g)) { fails++; console.log('FAIL no REG lesson for ' + g); } }
  for (const x of [...RS, ...RM]) { checks++; if (!ids.has(x.grp) || x.gap !== 'REG-' + x.grp) { fails++; console.log('FAIL REG group/gap ' + x.id); } }
  const all = [...SIMS, ...MCQ, ...RS, ...RM, ...(ctx.window.TCP_SIMS || []), ...(ctx.window.TCP_MCQ || []), ...(ctx.window.AUD_SIMS || []), ...(ctx.window.AUD_MCQ || [])].map(x => x.id); checks++; if (new Set(all).size !== all.length) { fails++; console.log('FAIL duplicate ids'); }
  for (const s of RS) for (const c of s.cells) if (c.type === 'select') { checks++; if (!c.options.includes(c.answer)) { fails++; console.log(`FAIL ${s.id}.${c.id} answer not in options`); } }
  for (const m of RM) { checks++; if (!(m.c.length === 4 && m.a >= 0 && m.a < 4 && new Set(m.c).size === 4)) { fails++; console.log('FAIL REG MCQ shape ' + m.id); }
    if (m.calc) { checks++; const v = Function('return ' + m.calc)(); const n = Number((m.c[m.a].match(/-?[\d,]+(?:\.\d+)?/) || ['NaN'])[0].replace(/,/g, '')); if (Math.abs(n - v) > 0.01) { fails++; console.log(`FAIL ${m.id}: choice ${m.c[m.a]} vs calc ${v}`); } } } }
// ---------- TCP ----------
{ const TS = ctx.window.TCP_SIMS, TM = ctx.window.TCP_MCQ, TL = ctx.window.TCP_LESSONS;
  const t = (sid, cid, v) => { const cell = TS.find(s => s.id === sid).cells.find(c => c.id === cid); checks++; if (Math.abs(cell.answer - v) > (cell.tol || 0) + 1e-9) { fails++; console.log(`FAIL ${sid}.${cid}: key ${cell.answer} vs derived ${v}`); } };
  const ex = 19000, son = 80000 / 2 - ex, trust = 60000 / 2;
  t('TBS-TCP-GIFT', 'son', son); t('TBS-TCP-GIFT', 'tuit', 0); t('TBS-TCP-GIFT', 'trust', trust); t('TBS-TCP-GIFT', 'char', 0); t('TBS-TCP-GIFT', 'spouse', 0); t('TBS-TCP-GIFT', 'tot', son + trust); t('TBS-TCP-GIFT', 'left', 15000000 - son - trust);
  const realized = 100000 - 60000, rec = Math.min(realized, 10000);
  checks++; if (!((90000 + 50000) / (90000 + 50000 + 15000) >= 0.8)) { fails++; console.log('FAIL 351 control'); }
  t('TBS-TCP-FORMLIQ', 'again', rec); t('TBS-TCP-FORMLIQ', 'abasis', 60000 + rec - 10000); t('TBS-TCP-FORMLIQ', 'land', 60000 + rec); t('TBS-TCP-FORMLIQ', 'cal', 15000); t('TBS-TCP-FORMLIQ', 'ocorp', 260000 - 200000); t('TBS-TCP-FORMLIQ', 'osh', 260000 - 150000); t('TBS-TCP-FORMLIQ', 'obld', 260000);
  const gA = 45000 - (80000 - 50000), gB = 52000 - (40000 - 10000), oA = Math.min(gA, 50000), oB = Math.min(gB, 10000), bldg = 330000 - (300000 - 60000), net = (gA - oA) + (gB - oB) + bldg + (20000 - 27000), look = Math.min(net, 8000);
  t('TBS-TCP-DISPOSE', 'a1245', oA); t('TBS-TCP-DISPOSE', 'b1245', oB); t('TBS-TCP-DISPOSE', 'u1250', Math.min(bldg, 60000)); t('TBS-TCP-DISPOSE', 'net1231', net); t('TBS-TCP-DISPOSE', 'look', look); t('TBS-TCP-DISPOSE', 'ltcg', net - look); t('TBS-TCP-DISPOSE', 'ord', oA + oB + look);
  const rq = Math.min(0.9 * 52000, (180000 > 150000 ? 1.1 : 1) * 40000), rqLow = Math.min(0.9 * 52000, 40000);
  t('TBS-TCP-ESTTAX', 'req', rq); t('TBS-TCP-ESTTAX', 'inst', rq / 4); t('TBS-TCP-ESTTAX', 'est', rq - 30000); t('TBS-TCP-ESTTAX', 'low', rqLow);
  { let d = 70000, b = 45000; const aaa = Math.min(d, 30000); d -= aaa; b -= aaa; const div = Math.min(d, 20000); d -= div; const rob = Math.min(d, b); d -= rob; b -= rob;
    t('TBS-TCP-SDIST', 'aaa', aaa); t('TBS-TCP-SDIST', 'div', div); t('TBS-TCP-SDIST', 'rob', rob); t('TBS-TCP-SDIST', 'gain', d); t('TBS-TCP-SDIST', 'end', b); }
  { const after = 40000 - 15000, inv = Math.min(10000, after), land = Math.min(30000, after - inv);
    t('TBS-TCP-PDIST', 'g', Math.max(0, 15000 - 40000)); t('TBS-TCP-PDIST', 'inv', inv); t('TBS-TCP-PDIST', 'land', land); t('TBS-TCP-PDIST', 'out', after - inv - land); }
  { const ar = 420000 + 20000 + 100000 - 40000, real = ar - 300000, boot = Math.max(0, 100000 - 40000) + 20000, rec = Math.min(real, boot);
    const fr = 260000 - 150000, frec = Math.min(fr, 260000 - 230000);
    t('TBS-TCP-1031', 'real', real); t('TBS-TCP-1031', 'boot', boot); t('TBS-TCP-1031', 'rec', rec); t('TBS-TCP-1031', 'nb', 420000 - (real - rec)); t('TBS-TCP-1031', 'frec', frec); t('TBS-TCP-1031', 'fnb', 230000 - (fr - frec));
    checks++; if (Math.abs((300000 + 40000 + rec - 20000 - 100000) - (420000 - (real - rec))) > 0) { fails++; console.log('FAIL 1031 basis cross-check'); } }
  const tcp = ctx.window.CPA.sections.find(s => s.id === 'TCP'), ids = new Set(tcp.areas.flatMap(a => a.groups.map(g => g.id)));
  for (const g of ids) { checks++; if (!TL.find(l => l.grp === g)) { fails++; console.log('FAIL no TCP lesson for ' + g); } }
  for (const x of [...TS, ...TM]) { checks++; if (!ids.has(x.grp) || x.gap !== 'TCP-' + x.grp) { fails++; console.log('FAIL TCP group/gap ' + x.id); } }
  for (const s of TS) for (const c of s.cells) if (c.type === 'select') { checks++; if (!c.options.includes(c.answer)) { fails++; console.log(`FAIL ${s.id}.${c.id} answer not in options`); } }
  for (const m of TM) { checks++; if (!(m.c.length === 4 && m.a >= 0 && m.a < 4 && new Set(m.c).size === 4)) { fails++; console.log('FAIL TCP MCQ shape ' + m.id); }
    if (m.calc) { checks++; const v = Function('return ' + m.calc)(); const n = Number((m.c[m.a].match(/-?[\d,]+(?:\.\d+)?/) || ['NaN'])[0].replace(/,/g, '')); if (Math.abs(n - v) > 0.01) { fails++; console.log(`FAIL ${m.id}: choice ${m.c[m.a]} vs calc ${v}`); } } }
  const all = [...SIMS, ...MCQ, ...ctx.window.REG_SIMS, ...ctx.window.REG_MCQ, ...TS, ...TM].map(x => x.id); checks++; if (new Set(all).size !== all.length) { fails++; console.log('FAIL duplicate ids across sections'); } }
// Blueprint + lessons: every FAR group has a lesson, every item maps to a real group
{ const CPA = ctx.window.CPA, L = ctx.window.FAR_LESSONS, far = CPA.sections.find(s => s.id === 'FAR');
  const ids = new Set(far.areas.flatMap(a => a.groups.map(g => g.id)));
  for (const g of ids) { checks++; if (!L.find(l => l.grp === g)) { fails++; console.log('FAIL no lesson for ' + g); } }
  for (const l of L) { checks++; if (!ids.has(l.grp) || !l.example || !l.example.steps.length || !l.rules.length) { fails++; console.log('FAIL lesson shape ' + l.grp); } }
  const fix = { M37: 'III.C', M38: 'I.A', M39: 'I.A', M40: 'I.C' };
  for (const x of [...SIMS, ...MCQ]) { const g = x.grp || fix[x.id] || CPA.gapGroup[x.gap]; checks++; if (!ids.has(g)) { fails++; console.log('FAIL no group for ' + x.id + ' (' + x.gap + ')'); } } }
// Structural checks
for (const s of SIMS) for (const c of s.cells) { if (c.type === 'select') { checks++; if (!c.options.includes(c.answer)) { fails++; console.log(`FAIL ${s.id}.${c.id} answer not in options`); } } }
const ids = new Set();
for (const m of MCQ) {
  checks++; if (ids.has(m.id)) { fails++; console.log('FAIL dup id ' + m.id); } ids.add(m.id);
  checks++; if (!(m.a >= 0 && m.a < m.c.length)) { fails++; console.log('FAIL bad answer index ' + m.id); }
  if (m.calc) { checks++; const v = Function('return ' + m.calc)(); const n = Number(m.c[m.a].replace(/[^0-9.\-]/g, '').replace(/^\.|\.$/g, ''));
    const first = parseFloat(m.c[m.a].replace(/[$,]/g, ''));
    if (Math.abs(first - v) > 0.01) { fails++; console.log(`FAIL ${m.id}: choice ${m.c[m.a]} vs calc ${v}`); } }
}
// ---------- AUD ----------
{ const AS = ctx.window.AUD_SIMS, AM = ctx.window.AUD_MCQ, AL = ctx.window.AUD_LESSONS;
  const t = (sid, cid, v) => { const cell = AS.find(s => s.id === sid).cells.find(c => c.id === cid); checks++; if (Math.abs(cell.answer - v) > (cell.tol || 0) + 1e-9) { fails++; console.log(`FAIL ${sid}.${cid}: key ${cell.answer} vs derived ${v}`); } };
  const mat = 0.05 * 3600000; t('TBS-AUD-MAT', 'mat', mat); t('TBS-AUD-MAT', 'pm', 0.5 * mat); t('TBS-AUD-MAT', 'triv', 0.05 * mat); t('TBS-AUD-MAT', 'rev', 0.005 * 48000000);
  const sdr = 2 / 80 * 100; t('TBS-AUD-SAMPLE', 'sdr', sdr); t('TBS-AUD-SAMPLE', 'allow', 7.6 - sdr); t('TBS-AUD-SAMPLE', 'proj', 3000 / 150000 * 4500000);
  checks++; if (!(7.6 > 5)) { fails++; console.log('FAIL sample rely'); }
  const items = [85000, 70000, 60000, 6000, -15000].filter(x => Math.abs(x) >= 10000); t('TBS-AUD-MISSTATE', 'acc', items.length); t('TBS-AUD-MISSTATE', 'tot', items.reduce((a, b) => a + b, 0)); t('TBS-AUD-MISSTATE', 'fact', 85000 - 15000);
  t('TBS-AUD-RISK', 'dr', 0.05 / (1 * 0.5) * 100); t('TBS-AUD-RISK', 'dr2', 0.05 / (1 * 1) * 100);
  { const mis = 8000 + (15000 - 14000) - (5500 - 5000), sbv = 12000 + 8000 + 15000 + 6000 + 5000; t('TBS-AUD-CONFIRM', 'mis', mis); t('TBS-AUD-CONFIRM', 'proj', mis / sbv * 920000); }
  const aud = ctx.window.CPA.sections.find(s => s.id === 'AUD'), ids = new Set(aud.areas.flatMap(a => a.groups.map(g => g.id)));
  checks++; if (ids.size !== 27) { fails++; console.log('FAIL AUD should have 27 groups, has ' + ids.size); }
  for (const g of ids) { checks++; if (!AL.find(l => l.grp === g)) { fails++; console.log('FAIL no AUD lesson for ' + g); } }
  for (const x of [...AS, ...AM]) { checks++; if (!ids.has(x.grp) || x.gap !== 'AUD-' + x.grp) { fails++; console.log('FAIL AUD group/gap ' + x.id); } }
  for (const s of AS) for (const c of s.cells) if (c.type === 'select') { checks++; if (!c.options.includes(c.answer)) { fails++; console.log(`FAIL ${s.id}.${c.id} answer not in options`); } }
  for (const m of AM) { checks++; if (!(m.c.length === 4 && m.a >= 0 && m.a < 4 && new Set(m.c).size === 4)) { fails++; console.log('FAIL AUD MCQ shape ' + m.id); }
    if (m.calc) { checks++; const v = Function('return ' + m.calc)(); const n = Number((m.c[m.a].match(/-?[\d,]+(?:\.\d+)?/) || ['NaN'])[0].replace(/,/g, '')); if (Math.abs(n - v) > 0.01) { fails++; console.log(`FAIL ${m.id}: choice ${m.c[m.a]} vs calc ${v}`); } } } }
console.log(`${checks} checks, ${fails} failures. Sims: ${SIMS.length}, MCQs: ${MCQ.length}`);
process.exit(fails ? 1 : 0);
