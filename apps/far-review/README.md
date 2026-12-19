# Canon FAR Review (v0.2)

Jonathon's own FAR review system, built around his FAR 2027 gap queue (FAR-G01 to G22).
One engine, three shells: GitHub Pages, a NucBox copy, and a Claude artifact all run the same `index.html`.

## What's in it
- **Daily review:** 10 cold mixed MCQs, no hints until submit. Picks due items, recent misses and untested gaps first. Then score, explanation per question, 2-3 transfer questions on what you missed, and a sim suggestion.
- **Claude tutor (artifact only):** chat panel that reads the app through tools (current sim and your entries, answer key after submit, gap progress). Hint ladder during practice, full explanations after submit, OFF during daily review and the mock. "Plan my next session" coach. "3 more like this" writes Claude questions labeled unverified (they never count toward gap status). Progress syncs across devices in the artifact's private per-person database.
- **Task-based sims (10):** exhibits on the left (incl. distractor emails), response grid on the right: number cells, dropdowns, journal-entry grids, Codification Topic-Subtopic research. Partial credit per cell.
  - G14 Lessee lease · G13 EPS · G19 Tax provision · G17 Equity method + JEs · G01 PP&E rollforward · G06 Debt modification 10% test · G18 Consolidation/NCI · G15/16 Investments + CECL · G21 Subsequent events · G11 Statement of changes in equity
- **80 MCQs** across G01–G22 plus other FAR areas.
- **Mock testlet (60 min):** 12-MCQ testlet, then 2 sims, no going back. Scored 50/50 like the real exam. Raw %, not a scaled score.
- **Error log + spacing:** every miss is logged with a retry date (1, 3, 7, 14, 30, 60 days).
- **Gap status:** Open → Practicing → "Stable for now" only after 80%+ wins on 3 different days spread over a week, latest attempt a win.
- **Export / import** progress JSON to move between devices (each shell stores progress in its own browser storage).

## Content rules
- Original practice only, written from the AICPA 2027 FAR blueprint and his ACC421-423 topics. No Becker, Farhat, UWorld or AICPA released items.
- Every calculated answer key is re-derived from the raw facts in `tests/verify.js`.

## Build and check
```
node tests/verify.js   # answer-key checks
node build.js          # src/ -> index.html (single file, no dependencies)
```
Add content in `src/sims2.js` and `src/mcq2.js` (batch 1 is `sims.js`/`mcq.js`); the Claude layer is `src/tutor.js`, then run both commands.
