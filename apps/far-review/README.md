# Canon CPA Review (v0.7, all four sections live)

Jonathon's own CPA review system. One app, four sections: FAR, REG, TCP (his discipline) and AUD, all built on the 2027 AICPA blueprints. Every lesson lists which rules were checked against a cited source and which weren't, so nothing unverified reads as settled.

**REG:** 23 lessons (one per 2027 REG blueprint group; Area III has only A and B in 2027, but Area IV still tests capital gains on stocks, digital assets, gifted and inherited property, netting and wash sales), 60 MCQs, 9 sims. Content: `src/reg_*.js`. Indexed dollar amounts are given as facts in each item, because they change yearly.

**TCP:** 16 lessons, 36 MCQs, 7 sims (gift tax, estimated tax, S corp and partnership distributions, Section 351 and liquidation, like-kind exchange and involuntary conversion, Section 1231 netting). Content: `src/tcp_*.js`.

**AUD:** 27 lessons (one per 2027 AUD blueprint group), 50 MCQs, 7 sims (materiality, sampling, uncorrected misstatements, report choice, independence, risk model and assertions, confirmation exceptions). Content: `src/aud_*.js`. AICPA standards text is paywalled, so rules confirmed against PCAOB standards and SEC rules are marked checked; AICPA-only rules stay "not yet checked".

FAR content is organized by the 22 groups of the AICPA 2027 FAR blueprint and his FAR 2027 gap queue (FAR-G01 to G22).
One engine, three shells: GitHub Pages, a NucBox copy, and a Claude artifact all run the same `index.html`.

## What's in it
- **Learn:** one lesson per FAR blueprint group (22): big idea, rules, a worked example revealed step by step, traps, then 5 cold questions on that group and its sim. Flow: lesson → worked example → questions → sim → review misses. The tutor can teach freely on a lesson page.
- **Coverage map:** all four sections, every blueprint group marked covered / thin / missing against his ACC course files, plus app content counts. Also in `/mnt/project-files/far-review/coverage-map.md` (project files).
- **Daily review:** 10 cold mixed MCQs, no hints until submit. Picks due items, recent misses and untested gaps first. Then score, explanation per question, 2-3 transfer questions on what you missed, and a sim suggestion.
- **Claude tutor (artifact only):** chat panel that reads the app through tools (current sim and your entries, answer key after submit, gap progress). Hint ladder during practice, full explanations after submit, OFF during daily review and the mock. "Plan my next session" coach. "3 more like this" writes Claude questions labeled unverified (they never count toward gap status). Progress syncs across devices in the artifact's private per-person database.
- **Task-based sims (19):** exhibits on the left (incl. distractor emails), response grid on the right: number cells, dropdowns, journal-entry grids, Codification Topic-Subtopic research. Partial credit per cell.
  - G14 Lessee lease · G13 EPS · G19 Tax provision · G17 Equity method + JEs · G01 PP&E rollforward · G06 Debt modification 10% test · G18 Consolidation/NCI · G15/16 Investments + CECL · G21 Subsequent events · G11 Statement of changes in equity · Bank rec + cash equivalents · Revenue allocation + contract costs · Cash-to-accrual · NFP statement of activities · CECL + factoring · Intangibles, software, cloud, goodwill · ARO + warranty + exit costs · Ratios · Government funds vs government-wide
- **210 MCQs** across all 22 FAR blueprint groups.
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
