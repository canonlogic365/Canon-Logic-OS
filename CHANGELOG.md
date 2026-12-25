# Changelog

## v0.10.2 (2026-12-25)

- The home screen page is public, so its built-in fallback data is now sanitized by `home/build.py`: no thread history (sessions snapshot is empty), no to-do lists, no `data`/`notes`/`source` fields, neutral text for private apps. Live data still loads for the owner through the files capability.
- Build: `python3 home/build.py /mnt/project-files/canon-os/registry.json home/index.html`.

## v0.10.1 (2026-12-25)

- Canon CPA Review (was FAR Review; now FAR, REG, TCP, AUD) and Canon Motion in the School zone.
- Optional `version` field on apps, shown as a badge on the tile.

## v0.10 (2026-12-20): Claude-native relink

- New **School** zone (Masterclass Classroom + Canon FAR Review) and **Website** zone (public site, Canon Lab, public Tax Guide tester, Canon Spark, Verba Detect page).
- Canon Tax Guide (Claude edition) added under Tools.
- My Day "School" step gets a second button (`also` in the routine) that opens FAR Review.
- Tile badge now says where the tile opens: **Claude** (claude.ai artifact) or **Web** (GitHub Pages).
- Template synced with the live page, which had drifted (v0.9 tracker panel and health ticker were live but not in this branch).

## v0.8 (2026-12-07)
- Home screen: **My Day** at the top, built around the daily routine: School (Masterclass Classroom), Fitness (Canon Fitness Pro), Calendar, Bills, Savings. An SVG route diagram shows the steps; tap a step to mark it done. Each step has a card with a line-diagram glyph, an Open button, a 7-day strip and a streak. Done state is kept per day in this browser.
- Routine comes from a new top-level `routine` array in the registry (slot, label, verb, app id). Steps whose app isn't active yet show "Coming soon".
- New colour system: three themes (Graphite default, Blueprint, Paper light), picked under **Look**. Every colour is now a theme variable. The glowing, hue-shifting wallpapers are replaced with flat diagram-paper backgrounds (Graph paper, Dot grid, Blueprint, Contour, Plain).
- Needs You / Running / Quick Capture move under an **Inbox** heading below My Day.

## v0.7 (2026-12-07)
- Home screen: **⌘ Canon pill** next to the title opens a quick menu (Ctrl+K). Search jumps to any app (Enter launches, arrows move), Recent shows the last apps launched from this browser, Settings has Quick capture, Wallpaper, Show all apps, Close all folders, Clear recent.
- Home screen: **Quick Capture** panel under Running. Notes save to the artifact's db (`captures/<id>`, owner-only read and write) so Claude threads can read them, with a copy in this browser. Notes written offline or outside Claude sync on the next visit. Ctrl+Enter saves.
- Artifact now declares `db` alongside `files`.

## v0.6 (2026-12-06)
- Masterclass Classroom (`apps/classroom/`): runs Canon Masterclass Protocol v1.2.1 as an app. Source brief and topic spine from real sources (Google Drive, PC via Desktop Commander, upload, paste); one section at a time; controlled rep with announced 10-point rubric or 5-question mini test; hidden key; grading with confirmed error vs untested skill; Clean Notes; Context Guard HUD; checkpoint, continue, skip logging, explain again, DA on, CI-Lock capstone.
- Diagrams are drawn by the app from a JSON spec in the protocol's colour code (coral rule, purple framework, teal result, amber excluded), not raw model SVG. Bridge charts check that their steps sum to the stated end.

## v0.5 (2026-12-06)
- Food Space rebuilt as a Claude artifact app (`apps/food-space/`): same versioned vault, cook mode, thermometer gates and cook log, now saved to the person's Claude account (db) with photos in assets.
- TheMealDB and Pexels removed (artifact pages can't call outside hosts). Replaced by Claude: Kitchen (find a recipe, use what I have, paste a recipe), Tune with Claude (drafts the next version from cook notes, never overwrites), Ask while cooking, read step aloud.
- New look: saffron and white test-kitchen binder, drawn plates instead of stock photos, a rating ladder per recipe.
- Imports backups from the old phone app. Registry now points Food Space at the artifact; GitHub Pages kept as alt_link.

## v0.4 (2026-12-06)

- Home screen layout: Today (Needs you + Running), then Tools, Life, Play zones. Folder tiles: "Kids' learning" (5 apps) and "Arcade" (6 games); open state remembered per browser; folders auto-open while searching or filtering.
- Registry schema 0.2: `group` is now the zone; new optional `folder` field.

## v0.3 (2026-12-06)

- New app: Canon Mail (`apps/mail/`). Gmail via the connector (search_threads, get_thread, create_draft, send_message), thread summaries and reply drafts by Claude in the page, send behind an inline confirm.
- New app: Verba Studio (`apps/verba-studio/`). Restyle into 8 voices, translate into 16 languages (Claude in the page, Verba Omni v3 rules), and a scanner ported line-for-line from `verba_real_scanner_v4.py` (same score on a test text: 78/100, all 11 signals match).
- Registry: all apps verified against repos and artifacts; GitHub Pages links added.

## v0.2 (2026-12-06)

- Home screen replaced with the "Command Deck" design (Gemini option B, chosen by Jonathon), wired to the live registry by Claude. Previous Claude design kept at `home/claude-v0.1.1.template.html`.
- Claude edits to the Gemini build: live registry read, "Live" label on Running changed to "Logged", unknown platform badges hidden, keyboard-accessible photo upload, brighter muted text.
- Known regression: wallpaper now saves per browser only (v0.1.1 saved across devices).

## v0.1.1 (2026-12-06)

- Home screen wallpaper: 6 built-in backgrounds (Field, Game night, Dusk, Blueprint, Pinboard, Slate), your own photo, and a dim slider. Saved into the page so it sticks across devices; falls back to this browser only if saving to the page fails.

## v0.1 (2026-12-06)

- Added the app registry (14 entries: 12 existing artifacts, 2 repo-only apps, 1 planned Team Calendar).
- Added the home screen artifact: needs-you sheet, running list, app tiles by group, search, status filter, live registry read with a built-in fallback.
- Added the dev package: README, architecture, decision log, registry schema.
