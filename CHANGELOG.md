# Changelog

## v0.9 (2026-12-10)
- Home screen: **This week in Claude** panel under My Day. Your estimated hours this week, sittings, messages from you vs replies from Claude, a Mon-Sun bar strip and the top 6 threads (state dot, hours bar, link to the thread). **Deep review** opens the new Canon Sessions app.
- Home screen: **ESPN-style ticker** fixed along the bottom: week totals, reply ratio, top threads, threads waiting on you, at-risk items from the deep reviews, Claude solo time, and the daily brief's AI tools picks (`canon-os/ai-watch.json`). Pauses on hover; static under reduced motion.
- Home screen: **desktop mode**. Declares `desktop` (manifest permissions `shortcuts`, `menu-bar`). In a browser it offers "Install as desktop app". In the installed app: own icon, tray icon, global hotkey **Alt+Shift+C** to show/hide, and a **Back to desktop** button that hides the window. No auto-start.
- New app **Canon Sessions** (`apps/canon-sessions/`): this week / last week / all time, KPIs, hours per day, every thread with an expandable deep review (done, started, likely to pan out, at risk, next step, momentum score).
- Data: `canon-os/sessions.json` in project files, built by `tools/sessions/build_sessions.py` from `sessions-data/{events,reviews,states}.json`. Time is estimated from message timestamps: under 30 min apart = one sitting, +3 min per sitting; sittings with no message from you count as Claude solo time. A scheduled Claude task refreshes it at 5:52 AM and 5:52 PM Central. The repo only holds a synthetic sample (`registry/sessions.sample.json`).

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
