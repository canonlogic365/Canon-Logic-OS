# Changelog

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
