# Lanchao Tide Desk — Tidal & Celestial Watch

Blueprint-drafted night-watch dashboard for a fictional coastal observatory (**Lanchao Coastal Ephemeris Observatory / 澜汐观象台**): harmonic tide and celestial altitude curves with a dual time vernier, an azimuth compass rose, weather and twilight overlays, and anomaly ledgers.

A static, dependency-free dashboard template (`html` + `css` + `javascript` + hand-built `svg`) in the `blueprint` visual style, designed for `templates/dashboard`.

## What it is for

Built for night-shift tidal, hydrographic and astronomical observers — and reusable as a dark technical-instrument dashboard template wherever cyanotype drafting aesthetics, multi-scale time plots and precision vernier readouts fit. All stations, coordinates, people and observations are fictional and synthesised locally from harmonic constituents and spherical astronomy formulas.

## Page structure

| Section | Contents | Interactions |
| --- | --- | --- |
| Station bar & instrument strip | Lanchao Cape (`LC-01`), Heiyu Reef (`HY-02`), Shuangyu Pier (`SY-03`) switcher, coordinates, UTC+8 watch epoch, gauge link status, 5 live instrument cells | Station buttons swap all tide, solar, lunar, weather, compass and ledger data immediately and remember the last selected station in `localStorage` |
| FIG. 01 — 24-Hour Harmonic Tide & Celestial Altitude Plate | SVG millimetre grid, tide curve (left axis, m relative to chart datum) with MSL reference and HW/LW callouts, lunar and solar altitude curves (right axis, °), dedicated twilight sky ribbon above the frame plus subtle plot tinting (daylight, civil, nautical, astronomical, night), anomaly diamonds, dual cursors A and B with vernier dimension bracket and collision-aware callouts | Click/drag on plot (mouse) or press Left/Right (5 min) / Shift+Left/Right (30 min) to move cursor A; toggle cursor B (`Set cursor B` or `B`), step B with `Alt`+Left/Right, `Swap A⇄B`, `Now 22:30` (`N`), clear B (`Esc`). Toggle 6 overlays: Tide curve, Lunar altitude, Solar altitude, Wind barbs (meteorological barbs, 1 full barb = 4 m/s), Cloud cover and Twilight bands. On phones the plate scrolls horizontally **inside** its own frame (auto-centred on cursor A, with keyboard auto-follow) so type stays legible while the page never overflows horizontally |
| FIG. 02 — Azimuth & Phase Rose | Polar horizon projection compass with 2°/10°/30° degree graduations, altitude rings (30°/60°), 8-point drafting star, cardinal points, moon bearing vector & ±3 h ground track, sun vector (or below-horizon bearing tick), moon phase disc & illumination, moonrise/moonset/sunrise/sunset | `Moon vector` and `Sun vector` toggles; compass updates synchronously with cursor A |
| FIG. 03 — Residual & Anomaly Ledger | Observed-minus-harmonic residual ledger (time, code, observation, residual, state badge, Inspect action) with All / Watch / Surge / Gauge classification filters | Filter rows; `Inspect` moves cursor A to the event time and highlights the ledger row and plot marker |
| Plate Spec — Staff Gauge & Night Watch Log | Live SVG staff gauge showing cursor tide level against chart datum and mean sea level, M2 semidiurnal amplitude and 24 h tidal range, shift handover textarea | `Stamp to log` saves the station-specific note to `localStorage` only (no network); `Clear` resets it |
| Technical title block | Right-bottom engineering title block with drawing number `LC-Eph-01-B`, scale, projection and blueprint stamp | Decorative/documentary metadata; four corner registration crosshairs frame the sheet |

## Visual language (`blueprint`)

- **Palette:** Prussian blue board (`#051d38`) and cyanotype sheet gradient (`#0e3a6b` → `#09294f`), bone-white ink (`#eef6ff`), cyan tide accent (`#63d8ff`), amber vernier/signal accent (`#f6b544`) and sage nominal status (`#8de0c2`).
- **Texture & linework:** subtle paper grain, millimetre-style dot/cross grid, hairline cyan rules, square corners (`0px` radii), corner registration crosshairs, plate-number tabs and a drafting title block. No glassmorphism, neon glow or decorative drop shadows inside the sheet.
- **Typography:** self-hosted **Space Grotesk** (display and headings) and **IBM Plex Mono** (all tabular numerals, axes, labels and codes) with `tabular-nums`. System CJK fallbacks are used only for secondary bilingual annotations.

## Run it

This is a static item with no build step or `package.json`.

From the repository root after building the gallery (`npm run build`):

```bash
npm run preview
# open http://127.0.0.1:4173/templates/tidal-ephemeris-desk/
```

To run the item directly without the gallery, serve the item folder with any static HTTP server, e.g. `npx serve .` or `python3 -m http.server`, and open `index.html`. All asset URLs (`./styles.css`, `./app.js`, `./fonts/*.woff2`) are relative so the demo works under `/templates/tidal-ephemeris-desk/`.

## Assets and credit

- **Code, layout, copy, SVG illustrations and formulas:** original, authored for this repository under MIT (`source.type: "original"`). No third-party template prompt, screenshot, DESIGN.md or source code was used.
- **Typography:** self-hosted WOFF2 files in `fonts/` (latin subsets from Fontsource):
  - **Space Grotesk** — Copyright 2020 The Space Grotesk Project Authors, SIL Open Font License 1.1 (`fonts/OFL-SpaceGrotesk.txt`).
  - **IBM Plex Mono** — Copyright 2017 IBM Corp., SIL Open Font License 1.1 (`fonts/OFL-IBMPlexMono.txt`).
- **Icons & emblems:** hand-drawn inline SVG (station emblem, compass star, moon phase disc, staff gauge, wind barbs). No icon library or external asset is loaded.
- **Data model:** harmonic tide synthesis uses five idealised harmonic constituents (M2, S2, K1, O1, M4) plus smooth Gaussian surge envelopes. Solar and lunar altitude/azimuth use spherical astronomical coordinates for fixed fictional orbital declinations on the fictional epoch `2026-12-29`.

## Known limits

- All observations are **synthetic model data**, not live sensor feeds, and are not suitable for navigation or operational forecasting.
- Harmonic constants and surge envelopes are illustrative; stations use a fixed fictional epoch rather than a real-time clock so the printed sheet is reproducible.
- Notes and last-selected station/layers persist only in the current browser's `localStorage`; storage failures degrade gracefully to in-memory state.
- Screen-reader users get live cursor announcements through a polite status region and keyboard shortcuts on the chart; a native `<input type="range">` mirrors cursor A's position for assistive technology.

## Build history

- **2026-12-29 — Initial build (topic selected, awaiting maintainer acceptance).**
  - Topic proposed by the agent in coarse-directive topic-selection mode and selected by the maintainer: `tidal-ephemeris-desk` · `templates/dashboard` · `style blueprint` (1. `tidal-ephemeris-desk`).
  - `source.type` is `original`; no external reference URLs, prompts or screenshots were used.
  - Initial `prompt.md` was drafted alongside the implementation; per coarse-directive workflow it must be regenerated against the final implementation and acceptance criteria **after maintainer acceptance**, and this section updated with that acceptance record.
