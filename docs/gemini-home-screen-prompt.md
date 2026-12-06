# Prompt for Gemini: Canon Logic OS futuristic home screen

Upload these files first:
1. registry.json (the live app list)
2. SCHEMA.md (what each field means)
3. ARCHITECTURE.md (optional, gives the why)

---

You're designing and building the home screen for **Canon Logic OS**, my personal "AI as an operating system." Apps are small web pages (Claude artifacts and GPT builds), and this home screen is the launcher that ties them together. I'm attaching `registry.json`, the single source of truth for every app, and `SCHEMA.md`, which explains its fields.

## What to build
One self-contained `index.html` file: inline CSS and JS, no build step, no frameworks, no external images, and no fetch() calls to any server. Fonts may come from Google Fonts. It has to run as a sandboxed page that can't make network requests, so put the registry JSON inside the file in a `<script type="application/json" id="snapshot">` block and render everything from it.

## The vibe
Futuristic, like a calm command deck on a starship or a sci-fi HUD, **but usable by a parent on a phone at football practice.** Readability beats flash.
- A dark base with one strong accent color and one secondary. Light mode is optional.
- Subtle motion is fine (a slow ambient background, hover glows, a boot fade-in under 1 second). All motion must turn off under `prefers-reduced-motion`.
- No fake terminal text walls, no fake loading percentages, no lorem ipsum, no stock "AI brain" imagery.

## Layout (in priority order)
1. **Top bar:** "Canon Logic OS", today's date and time (local), and the registry `updated` date.
2. **Needs you panel:** the `needs_you` items as numbered cards. This is the most important thing on the screen, so it should be visually loudest.
3. **Running panel:** the `running` items, quieter, with a small pulsing "live" indicator.
4. **App launcher:** every app in `apps`, grouped by `group` (Football, Health, Learning, Home, Games). Each tile shows:
   - a generated monogram or icon (built in CSS or SVG, with a color per group)
   - `name` and a one-line `purpose`
   - a `status` badge: active, planned, unknown, paused or retired
   - a "Claude" or "GPT build" badge from `platform`
   - a small "unconfirmed" marker when `guess` is true
   - Clicking opens `link` in a new tab, but only if it starts with `https://`. Tiles with a null link look dimmed and say "No link yet".
   - `planned` apps (like Team Calendar) look like an empty slot waiting to be filled, not like a broken app.
5. **Search box** that filters tiles by name, purpose and group, plus filter chips by status with counts.
6. **Wallpaper picker:** 5 or more built-in futuristic backgrounds made with CSS or SVG (no image files), an "upload my own photo" option (FileReader, scaled down with a canvas), and a dim slider. Remember the choice in localStorage inside a try/catch so the page still works if storage is blocked.

## Hard rules
- Render all registry text with `textContent` or escape it. Never inject it as raw HTML.
- Works from 360px phone width up to 1440px desktop, with no horizontal scrolling. On a phone it stacks: Needs you, Running, then apps.
- Touch targets are at least 44px, focus outlines are visible, and contrast meets WCAG AA on every wallpaper (use a scrim or frosted panels behind text).
- The page must still render if the registry has 0 apps, 50 apps, missing fields, or a new group name it hasn't seen.
- Keep the data model exactly as in `SCHEMA.md`. Don't rename fields. If you want a new field, list it at the end as a suggestion.
- Do not invent apps, stats, users or features that aren't in the registry.

## What to give me back
1. The complete `index.html` in one code block.
2. A short list of your design choices (palette hex codes, fonts, the one main visual idea).
3. Anything you had to guess, and 3 honest weaknesses in your own build, each scored out of 10.
