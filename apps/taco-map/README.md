# Taco Truck Map

Personal San Antonio map of taco trucks, smash burgers, food trucks and food truck parks.
Live artifact: https://claude.ai/artifact/PULYCEWnnNLwXk4hyLZ2c9 (owner-only db, collection `tacos`).

## Files served by the artifact
- `index.html` (this folder)
- `leaflet.js`, `leaflet.css` from npm `leaflet@1.9.4` `dist/` (shipped as artifact files; no CDN)
- `places.json` (`data/places.json`) seed spots
- `roads.json` packed main roads (not committed, 1 MB; rebuild with tools)

## Data
Seed = Overture Maps places release 2026-11-18.0 (free, no API key), read with pyarrow over HTTPS.
`tools/scan.py` finds row groups in the San Antonio bbox, `tools/pull.py` / `tools/pull_seg.py` download places / roads,
`tools/build_data.py` classifies: taco, smash (name list + CultureMap Jul 2025 smash list), truck, park, shop (off by default), burger (off by default).

## db docs (`tacos/<id>`)
- `spot-*` {t:"spot", n, k, lat, lon, a, at}: spots he adds
- `log-*` {t:"log", spot, score 0-10, dish, note, at}: food log; spot score = average
- `sig-*` {t:"sig", lat, lon, spot|null, name, note, at}: "truck here tonight" pins, fade after 6 h / 24 h / 7 d
- `meta-<spotId>` {t:"meta", spot, smash?, hide?}

Location: Claude artifact pages can't read GPS. The page tries, then falls back to tap-the-map, area picker or pasted coordinates.
