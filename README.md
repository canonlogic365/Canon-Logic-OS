# Canon Logic OS

Claude as an operating system. This repo is the **dev package**: it tracks what is being built, why, and what changed.

| OS piece | What it is in practice |
|---|---|
| Shell / coordinator | The Claude project chat ("Canon logic OS" project) |
| Process log | Project threads, one per piece of work |
| Apps | Claude artifacts (web pages at claude.ai/artifact/...) |
| Home screen | The "Canon Logic OS" launcher artifact |
| App registry | `registry.json` (live in project files, snapshot here) |
| Cross-platform bus | Jonathon's PC (NucBox_G10), reachable by Claude and GPT. Google Drive as fallback |

## Status: v0.1 (2026-12-06)

- Home screen: https://claude.ai/artifact/24TnZR31CuKjUxiqqrdwni (private to the owner)
- Registry: 14 apps, 1 planned (Team Calendar for 1st and 10 / Junior Raiders)

## Layout

| Path | What |
|---|---|
| `registry/apps.json` | Versioned snapshot of the app registry |
| `registry/SCHEMA.md` | Field-by-field registry format |
| `home/index.template.html` | Home screen source. `__SNAPSHOT__` is replaced with the registry at publish time |
| `docs/ARCHITECTURE.md` | How the pieces fit and where data lives |
| `docs/DECISIONS.md` | Decision log, newest first |
| `CHANGELOG.md` | What shipped, by version |

## Rules of the road

- This repo is **public**. No kids', parents' or team members' personal info here, ever.
- Guesses are marked (`"guess": true` in the registry, "Guess" in docs) until Jonathon confirms them.
- Changes come in through pull requests, not straight to `main`.
