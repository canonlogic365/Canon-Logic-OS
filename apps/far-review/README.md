# Canon FAR Review (v0.1)

Jonathon's own FAR review system, built around his FAR 2027 gap queue (FAR-G01 to G22).
One engine, three shells: GitHub Pages, a NucBox copy, and a Claude artifact all run the same `index.html`.

## What's in it
- **Daily review:** 10 cold mixed MCQs, no hints until submit. Picks due items, recent misses and untested gaps first. Then score, explanation per question, 2-3 transfer questions on what you missed, and a sim suggestion.
- **Task-based sims (5):** exhibits on the left (incl. distractor emails), response grid on the right: number cells, dropdowns, journal-entry grids, Codification Topic-Subtopic research. Partial credit per cell.
  - G14 Lessee lease (ASC 842) · G13 Basic/diluted EPS · G19 Tax provision + valuation allowance · G17 Equity method + JEs · G01 PP&E rollforward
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
Add content in `src/sims.js` and `src/mcq.js`, then run both commands.
