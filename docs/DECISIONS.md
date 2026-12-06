# Decision log

Newest first. Status: Decided (Jonathon said so), Proposed (Claude's call, open to change), Guess (inferred, needs checking).

## 2026-12-06

| # | Decision | Status | Why |
|---|---|---|---|
| D9 | Home screen arranged by what you do (Today, Tools, Life, Play) with games and kids' learning in folders | Decided | Jonathon: games shouldn't dominate; practical tools first |
| D10 | Food Space runs as a Claude artifact; Claude replaces the outside recipe and photo APIs | Decided | Jonathon: "if I run it in Claude it can turn out the way it was supposed to" |
| D8 | Next apps: Verba Studio, Canon Mail (Gmail connector, send behind confirm), in that order | Decided | Jonathon chose a, b, c in order |
| D7 | Main home screen is the Gemini-designed Command Deck (option B), wired by Claude | Decided | Jonathon picked it; scored 7.8 vs 7.0 for option A (A had a CSS class collision) |
| D6 | Wallpaper choice is saved into the page itself (artifact capability); uploaded photos go to artifact assets, not the public repo | Proposed | Sticks across devices without a database; keeps personal photos out of GitHub |
| D5 | Don't port the old boot sequence or the ALIGN > TI-22 > MPML > CMB > Context Guard load order | Decided (coordinator brief) | v0.1 stays small; old "load canon" phrasing tripped Claude's injection defenses |
| D4 | Live registry in Claude project files, snapshot in this repo | Proposed | Only place the home screen artifact can read live; repo gives GPT a public copy and history |
| D3 | "Running" and "Needs you" are registry lists, maintained by Claude | Proposed | No API exposes thread state to an artifact |
| D2 | First planned app: Team Calendar for 1st and 10 / Junior Raiders | Decided | Parents and trainers are the first real users |
| D1 | This repo holds the dev package (docs, schema, changelog, home screen source) | Decided | Matches how the other Canon apps are tracked |
