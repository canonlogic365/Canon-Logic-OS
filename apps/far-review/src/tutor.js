// Canon FAR Review — Claude layer (artifact only). Tutor chat with app-reading tools, unverified
// question generator, study coach, and per-person progress sync. Everything here is optional:
// when claude.use(...) resolves null (NucBox file, GitHub Pages), the app runs without it.
(() => {
const A = window.FARAPP, $ = A.$, esc = A.esc;
const strip = h => String(h).replace(/<\/(td|th)>/g, ' | ').replace(/<\/tr>|<br\s*\/?>|<\/p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
let sample = null, chat = [], busyAI = false, ctrl = null;

const RULES = `You are the built-in tutor of "Canon CPA Review", Jonathon's personal CPA exam study app (2027 blueprints). FAR covers US GAAP and governmental/NFP reporting; REG covers federal taxation, tax procedure and ethics, and business law. TCP (his discipline) covers tax compliance and planning: individuals, gift tax, entities, trusts, property dispositions. AUD covers auditing and attestation: ethics and independence, risk assessment, evidence and sampling, and reports (GAAS for nonissuers, PCAOB for issuers, AT-C attestation, SSARS). When AUD rules differ between issuers and nonissuers, say which one applies. get_screen tells you which section he's in. For REG, say when a dollar amount is indexed yearly and use the amounts given in the question.
How to work:
- Call get_screen first to see what he is looking at. Call get_progress for study-plan questions. Call get_answer_key only after he has submitted.
- PRACTICE mode (an untimed sim he has not submitted): hints only, one rung at a time: 1) name the concept/rule, 2) point to the exhibit that matters, 3) give the setup or formula, 4) a partial step. Never state a final answer or the correct option before he submits, even if asked. Say he can submit to see the full explanation.
- LEARN mode (a lesson page): teach freely. Use the lesson's rules and worked example, explain differently if asked, quiz him with fresh mini-problems and wait for his answer before revealing yours.
- REVIEW mode (after submit): explain using the verified answer key and its explanation. Show the calculation. Name the ASC Topic when useful.
- The app's answer keys are hand-verified. If you think a key is wrong, say "possible key error" and why, rather than silently contradicting it.
- If you are not sure of a rule, say so. Never invent ASC paragraph numbers.
- Style: direct, conversational, short. Bullets and bold sparingly. Under 180 words unless he asks for more. No praise padding; give an honest read of his weak spots when relevant.`;

function screen() {
  const C = A.CTX, out = { section: A.section, mode: C.mode, view: C.kind };
  if (C.mode === 'locked') return { mode: 'locked', note: 'Cold set or mock in progress. The tutor is off until he submits.' };
  if (C.kind === 'sim') {
    const sim = C.sim; out.sim = { id: sim.id, gap: sim.gap, title: sim.title, task: sim.task, exhibits: sim.exhibits.map(e => ({ name: e.name, text: strip(e.body) })) };
    out.cells = sim.cells.map(c => {
      const o = { id: c.id, type: c.type, label: c.label };
      if (c.options) o.options = c.options;
      const el = document.querySelector(`[data-cell="${c.id}"]`); if (el) o.his_entry = el.value || '(blank)';
      if (c.type === 'je') o.his_entry = c.entries.map((e, ei) => ({ ref: e.ref, rows: [...document.querySelectorAll(`[data-je="${c.id}-${ei}"]`)].map(r => [r.querySelector('select').value, r.querySelectorAll('input')[0].value, r.querySelectorAll('input')[1].value]).filter(x => x.join('')) }));
      if (C.mode === 'review' && C.grade) { const g = C.grade.out[c.id]; o.result = g.ok ? 'correct' : (g.half || g.part) ? 'partial' : 'wrong'; }
      return o;
    });
    if (C.mode === 'review') out.score = C.grade.pts + '/' + C.grade.max;
  } else if (C.kind === 'lesson') {
    const L = C.lesson; out.lesson = { group: L.grp, title: L.title, big_idea: L.big, rules: L.rules, example: L.example, traps: L.traps };
  } else if (C.kind === 'mcq-review') {
    out.questions = C.results.map(({ m, pick, ok }) => ({ id: m.id, gap: m.gap, q: m.q, choices: m.c, his_pick: pick == null ? null : m.c[pick], correct: m.c[m.a], result: ok ? 'correct' : 'wrong', explanation: m.why, unverified: !!m.unverified }));
  }
  return out;
}
function key() {
  const C = A.CTX;
  if (C.mode !== 'review') throw new Error('Locked: he has not submitted yet. Give a hint instead.');
  if (C.kind === 'sim') return C.sim.cells.map(c => ({ id: c.id, label: c.label, answer: c.type === 'je' ? c.entries : c.answer, explanation: c.explain }));
  return screen().questions;
}
function progress() {
  const S = A.S, t = A.today();
  return {
    today: t,
    gaps: Object.keys(A.GAPS).filter(g => g !== 'FAR-OTHER').map(g => { const s = A.gapStatus(g); return { gap: g, name: A.GAPS[g], status: s.label, attempts: s.n, accuracy: s.n ? Math.round(s.acc * 100) + '%' : null, win_days: s.winDays || 0, sims: A.SIMS.filter(x => x.gap === g).map(x => x.id) }; }),
    recent_errors: S.errors.slice(0, 15).map(e => ({ date: e.d, item: e.id, gap: e.gap, detail: e.detail, retry: e.retry })),
    sessions_last_14_days: S.sessions.filter(x => A.daysBetween(x.d, t) < 14).map(x => ({ date: x.d, kind: x.kind, score: x.score + '/' + x.max, minutes: Math.round((x.ms || 0) / 60000) })),
    due_today: Object.entries(S.items).filter(([, v]) => v.due <= t).map(([k]) => k),
    study_budget: '1 hour per day'
  };
}
const TOOLS = [
  { name: 'get_screen', description: 'What Jonathon is looking at now: mode (locked/practice/review/free), the sim facts and his entries, or the reviewed questions.', execute: screen },
  { name: 'get_answer_key', description: 'Verified answer key and explanations for the current sim or reviewed set. Only works after he submits.', execute: key },
  { name: 'get_progress', description: 'His gap statuses, recent errors, sessions in the last 14 days, and items due today.', execute: progress }
];

// ---------- panel ----------
function add(role, text) { const d = document.createElement('div'); d.className = 'msg ' + role; d.textContent = text; $('#tutLog').appendChild(d); $('#tutLog').scrollTop = 1e9; return d; }
function refresh() {
  if (!sample) return;
  const m = A.CTX.mode, locked = m === 'locked';
  $('#tutMode').textContent = locked ? 'off during cold sets' : m === 'practice' ? 'hints only' : m === 'review' ? 'full explanations' : '';
  $('#tutIn').disabled = locked || busyAI; $('#tutSend').disabled = locked || busyAI;
  $('#tutIn').placeholder = locked ? 'Off until you submit, like exam day.' : 'Ask about this question, a rule, or your plan…';
  const q = [];
  if (m === 'practice') q.push(['Give me a hint', 'Give me the next hint rung for the cell I am most likely stuck on. Do not give the answer.']);
  if (m === 'review') q.push(['Explain my misses', 'Explain each item I got wrong or partial, shortest path first. What rule did I miss?']);
  if (!locked) q.push(['Plan my next session', 'Look at my progress and plan my next 1-hour session: what to do, in what order, and why. Be specific and honest about my weakest gaps.']);
  $('#tutQuick').innerHTML = q.map((x, i) => `<button class="btn ghost" data-q="${i}">${esc(x[0])}</button>`).join('');
  $('#tutQuick').querySelectorAll('button').forEach(b => b.onclick = () => ask(q[+b.dataset.q][1], q[+b.dataset.q][0]));
}
async function ask(text, shown) {
  if (busyAI || A.CTX.mode === 'locked' || !text.trim()) return;
  busyAI = true; refresh(); add('u', shown || text);
  chat.push({ role: 'user', content: text });
  let msgs = chat.slice(-12); while (msgs.length && msgs[0].role !== 'user') msgs = msgs.slice(1);
  msgs = msgs.map((m, i) => i === 0 ? { role: 'user', content: RULES + '\n\nCurrent mode: ' + A.CTX.mode + '.\n\n' + m.content } : m);
  const box = add('a', 'Thinking…'); ctrl = new AbortController();
  try {
    const r = await sample(msgs, { tools: TOOLS, cache: false, signal: ctrl.signal, onText: ({ text }) => { box.textContent = text; $('#tutLog').scrollTop = 1e9; } });
    box.textContent = r.text; chat.push({ role: 'assistant', content: r.text });
  } catch (e) {
    chat.pop();
    box.className = 'msg sys';
    box.textContent = e && e.code === 'not_granted' ? 'Claude access was not allowed. Allow it to use the tutor.' : e && e.code === 'rate_limited' ? 'Claude is rate limited right now. Try again in a bit.' : 'Tutor error: ' + ((e && e.message) || e);
  }
  busyAI = false; refresh();
}
// mode changes reset the chat so hints from one item never leak into a cold set
let lastKey = '';
window.tutorRefresh = () => { const k = A.CTX.mode + ':' + A.CTX.kind + ':' + (A.CTX.sim ? A.CTX.sim.id : A.CTX.lesson ? A.CTX.lesson.grp : ''); if (k !== lastKey) { lastKey = k; if (ctrl && A.CTX.mode === 'locked') ctrl.abort(); if (A.CTX.mode === 'locked') { chat = []; $('#tutLog').innerHTML = ''; add('sys', 'Tutor is off during cold sets and the mock, like exam day. It comes back when you submit.'); } } refresh(); };

// ---------- unverified question generator ----------
window.genMoreReady = false;
async function genMore(gaps) {
  const names = gaps.map(g => g + ' ' + (A.GAPS[g] || '')).join('; ');
  const examples = A.MCQ.filter(m => gaps.includes(m.gap)).slice(0, 2).map(m => ({ q: m.q, c: m.c, a: m.a, why: m.why }));
  A.$('#app').insertAdjacentHTML('afterbegin', '<div class="card note" id="genNote">Claude is writing 3 new questions… (about 20 seconds)</div>'); window.scrollTo(0, 0);
  try {
    const v = await sample.json(`Write 3 NEW original CPA exam ${A.section} multiple-choice questions (${A.section === 'FAR' ? 'US GAAP' : 'federal tax law' + (A.section === 'REG' ? ' and business law' : ' compliance and planning') + '; state any indexed dollar amounts in the question'}, 2027 blueprint) on: ${names}.
Make them application-level with realistic numbers, one clearly correct answer and three plausible distractors built from common mistakes. Do not copy any review-course question. Check your arithmetic twice.
Style examples (do not repeat them): ${JSON.stringify(examples)}
Return ONLY a JSON array of 3 objects: {"gap": one of ${JSON.stringify(gaps)}, "q": string, "c": [4 strings], "a": index 0-3 of the correct choice, "why": 1-3 sentence explanation with the calculation}.`, { modelTier: 'complex' });
    const list = (Array.isArray(v) ? v : []).filter(x => x && typeof x.q === 'string' && Array.isArray(x.c) && x.c.length === 4 && x.c.every(y => typeof y === 'string') && Number.isInteger(x.a) && x.a >= 0 && x.a < 4 && typeof x.why === 'string')
      .map((x, i) => ({ id: 'GEN-' + Date.now().toString(36) + i, gap: gaps.includes(x.gap) ? x.gap : gaps[0], grp: A.section === 'FAR' ? undefined : String(gaps.includes(x.gap) ? x.gap : gaps[0]).replace(/^[A-Z]+-/, ''), area: 'Claude-written · unverified', q: x.q, c: x.c, a: x.a, why: x.why + ' (Claude-written, not checked by the answer-key script.)', unverified: true }));
    if (!list.length) throw new Error('Claude did not return usable questions.');
    A.mcqRunner(list, { title: 'Unverified practice · Claude-written', onDone: res => {
      res.forEach(({ m, ok, pick }) => A.record(m.id, m.gap, ok ? 1 : 0, 'unverified practice: ' + (pick == null ? 'unanswered' : 'picked ' + 'ABCD'[pick])));
      A.save();
      A.$('#app').innerHTML = `<div class="card"><h2>Unverified practice: ${res.filter(x => x.ok).length}/${res.length}</h2><p class="note">These were written by Claude just now and did not go through the answer-key checker. They don't count toward gap status. If one looks wrong, ask the tutor to check it.</p><div class="row"><button class="btn ghost" data-go="home">Home</button></div></div>` + A.mcqReview(res);
      A.wire();
    } });
  } catch (e) {
    const n = A.$('#genNote'); if (n) n.textContent = 'Could not generate questions: ' + ((e && e.message) || e);
  }
}

// ---------- boot ----------
(async () => {
  const use = window.claude && window.claude.use;
  if (!use) return;
  // sync first (works even if Claude calls are not allowed)
  try {
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (db && user) {
      const id = await user.id(); const ref = db.doc('data/users/' + id + '/progress');
      let writing = false, pending = false, ready = false, timer = null;
      const push = async () => { if (!ready) return; if (writing) { pending = true; return; } writing = true;
        try { await ref.set({ json: JSON.stringify(A.S), updatedAt: A.S.updatedAt || Date.now() }); $('#sync').textContent = '☁ synced'; } catch (e) { $('#sync').textContent = '☁ not saved'; }
        writing = false; if (pending) { pending = false; push(); } };
      window.cloudSave = () => { clearTimeout(timer); timer = setTimeout(push, 1200); };
      $('#sync').textContent = '☁ connecting…';
      const to = setTimeout(() => { $('#sync').textContent = '☁ offline (saved on this device)'; }, 10000);
      const unsub = ref.onSnapshot(snap => {
        if (snap.metadata && snap.metadata.fromCache && !snap.exists) return; // not an answer yet
        clearTimeout(to);
        const remote = snap.exists ? snap.data() : null;
        if (!ready) {
          ready = true;
          if (remote && (remote.updatedAt || 0) > (A.S.updatedAt || 0)) { try { A.S = JSON.parse(remote.json); localStorage.setItem('canonFAR.v1', remote.json); } catch (e) {} if (A.CTX.mode === 'free') A.rerender(); }
          else if (A.S.updatedAt) push();
          $('#sync').textContent = '☁ synced';
        } else if (remote && (remote.updatedAt || 0) > (A.S.updatedAt || 0) && !writing) {
          try { A.S = JSON.parse(remote.json); } catch (e) {} if (A.CTX.mode === 'free') A.rerender();
        }
      }, () => { clearTimeout(to); $('#sync').textContent = '☁ offline (saved on this device)'; });
    }
  } catch (e) {}
  sample = await window.claude.use('sample');
  if (!sample) return;
  window.genMore = genMore;
  $('#tutBtn').hidden = false;
  const open = v => { $('#tutor').hidden = !v; document.body.classList.toggle('tut', v); if (v && !$('#tutLog').children.length) add('sys', 'Ask about the question in front of you, a FAR rule, or your plan. Hints only while a sim is in progress; full explanations after you submit. Uses your Claude usage.'); refresh(); };
  $('#tutBtn').onclick = () => open($('#tutor').hidden);
  $('#tutClose').onclick = () => open(false);
  $('#tutForm').onsubmit = e => { e.preventDefault(); const t = $('#tutIn').value; $('#tutIn').value = ''; ask(t); };
  $('#tutIn').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#tutForm').requestSubmit(); } };
  if (A.CTX.mode === 'free') A.rerender(); // show the "more like this" buttons where relevant
})();
})();
