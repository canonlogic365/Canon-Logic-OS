# Canon CPA Review (v0.5, FAR, REG and TCP live)

Jonathon's own CPA review system. One app, four sections: FAR, REG and TCP (his discipline) are live; AUD shows its 2027 blueprint and course coverage and is built next.

**REG:** 23 lessons (one per 2027 REG blueprint group; Area III has only A and B in 2027), 52 MCQs, 8 sims. Each lesson lists which rules were checked against a primary source and which weren't.

**TCP:** 16 lessons, 36 MCQs, 3 sims (gift tax, Section 351 formation and liquidation, Section 1231 netting). Content: `src/tcp_*.js`. Indexed dollar amounts are given as facts in each item, because they change yearly. Content: `src/reg_lessons.js`, `src/reg_mcq.js`, `src/reg_sims.js`.
FAR content is organized by the 22 groups of the AICPA 2027 FAR blueprint and his FAR 2027 gap queue (FAR-G01 to G22).
One engine, three shells: GitHub Pages, a NucBox copy, and a Claude artifact all run the same `index.html`.

## What's in it
- **Learn:** one lesson per FAR blueprint group (22): big idea, rules, a worked example revealed step by step, traps, then 5 cold questions on that group and its sim. Flow: lesson → worked example → questions → sim → review misses. The tutor can teach freely on a lesson page.
- **Coverage map:** all four sections, every blueprint group marked covered / thin / missing against his ACC course files, plus app content counts. Also in `/mnt/project-files/far-review/coverage-map.md` (project files).
- **Daily review:** 10 cold mixed MCQs, no hints until submit. Picks due items, recent misses and untested gaps first. Then score, explanation per question, 2-3 transfer questions on what you missed, and a sim suggestion.
- **Claude tutor (artifact only):** chat panel that reads the app through tools (current sim and your entries, answer key after submit, gap progress). Hint ladder during practice, full explanations after submit, OFF during daily review and the mock. "Plan my next session" coach. "3 more like this" writes Claude questions labeled unverified (they never count toward gap status). Progress syncs across devices in the artifact's private per-person database.
- **Task-based sims (19):** exhibits on the left (incl. distractor emails), response grid on the right: number cells, dropdowns, journal-entry grids, Codification Topic-Subtopic research. Partial credit per cell.
  - G14 Lessee lease · G13 EPS · G19 Tax provision · G17 Equity method + JEs · G01 PP&E rollforward · G06 Debt modification 10% test · G18 Consolidation/NCI · G15/16 Investments + CECL · G21 Subsequent events · G11 Statement of changes in equity · Bank rec + cash equivalents · Revenue allocation + contract costs · Cash-to-accrual · NFP statement of activities · CECL + factoring · Intangibles, software, cloud, goodwill · ARO + warranty + exit costs · Ratios · Government funds vs government-wide
- **154 MCQs** across all 22 FAR blueprint groups.
- **Mock exam:** a 60-min cut (12 MCQ, then 2 sims) or the full 4-hour FAR layout (25 · 25 MCQ, then TBS testlets of 2 · 3 · 2). No going back. Scored 50/50 like the real exam. Raw %, not a scaled score.
- **Error log + spacing:** every miss is logged with a retry date (1, 3, 7, 14, 30, 60 days).
- **Gap status:** Open → Practicing → "Stable for now" only after 80%+ wins on 3 different days spread over a week, latest attempt a win.
- **Export / import** progress JSON to move between devices (each shell stores progress in its own browser storage).

## Content rules
- Original practice only, written from the AICPA 2027 blueprints and his ACC course topics. No Becker, Farhat, UWorld or AICPA released items.
- Every calculated answer key is re-derived from the raw facts in `tests/verify.js`.

## Build and check
```
node tests/verify.js   # answer-key checks
node build.js          # src/ -> index.html (single file, no dependencies)
```
Content: `src/sims*.js`, `src/mcq*.js` (newer items carry a `grp` blueprint group), `src/lessons.js`, `src/blueprint.js` (2027 formats, areas, weights, course coverage for all four sections). The Claude layer is `src/tutor.js`. Then run both commands.
