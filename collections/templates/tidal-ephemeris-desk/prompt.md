# Build brief — tidal-ephemeris-desk (Lanchao Tide Desk)

> Source status: agent-proposed topic selected by the maintainer in coarse-directive mode. This brief describes the implemented draft; it will be regenerated from the final build and acceptance criteria after maintainer acceptance. Prompt source: agent-proposed topic, selected by the maintainer. Source type: `original` — do not use or fetch third-party prompts, screenshots or DESIGN.md files.

## Goal and audience

Build a single-page, self-contained night-watch dashboard template for a fictional coastal hydrographic and astronomical observatory named **Lanchao Coastal Ephemeris Observatory** (Chinese secondary label: 澜汐观象台). The audience is night-shift tidal and astronomical watchkeepers. The primary style is `blueprint`: authentic cyanotype drafting sheet aesthetics rather than a generic dark SaaS dashboard.

Deliver as a static item (`type: templates`, `category: dashboard`, `style: blueprint`, `source.type: original`, MIT license) inside `collections/templates/tidal-ephemeris-desk/` with `index.html`, `styles.css`, `app.js`, self-hosted fonts and required docs. Serve at `/templates/tidal-ephemeris-desk/` using only relative asset paths (`./...`).

## Visual direction

- **Cyanotype board:** deep Prussian blue background (`#051d38`), rich blueprint sheet surface (`#0e3a6b` to `#09294f`) with faint paper grain, hairline cyan grid lines (`rgba(152, 214, 255, 0.32)`), bone-white primary ink (`#eef6ff`).
- **Signal palette:** cyan for harmonic tide curves (`#63d8ff`), amber for vernier dimensioning, signal annotations and solar curve (`#f6b544`), sage for nominal gauge status (`#8de0c2`), soft coral for surge severity.
- **Drafting sheet furniture:** four corner registration crosshairs outside/inside the sheet frame, square corners (`0px` border radius), hairline panel dividers, `FIG. 01` / `FIG. 02` / `FIG. 03` plate-number tabs, uppercase monospace section kickers with letter-spacing, Chinese sub-annotations set in a clean secondary line, and an authentic engineering title block anchored at the bottom-right (issued by, drawing title, scale, projection, drawing number `LC-Eph-01-B`, Rev. C, stamp box).
- **Typography:** self-hosted Space Grotesk for headings/display and IBM Plex Mono for every number, code, axis tick, label and table time (`font-variant-numeric: tabular-nums`). No external font CDN or network request.
- **Avoid:** frosted glass cards, rounded pill overload, purple neon gradients, stock photography, emojis as icons, or chart library defaults.

## Required structure (4 core blocks plus framing)

1. **Station bar & instrument strip**
   - Observatory emblem (hand-drawn SVG), title `Lanchao Tide Desk`, station selector with three fictional stations (`LC-01` Lanchao Cape, `HY-02` Heiyu Reef, `SY-03` Shuangyu Pier), coordinates, watch epoch (`2026-12-29 · 22:30` UTC+8) and gauge link status.
   - Five instrument cells: Tide at Cursor A (m) with trend, Moon altitude (°) with azimuth & compass point, Next High Water (time + height + countdown), Next Low Water, and Vernier Δ (B − A) cell that lights amber when cursor B is active.
2. **FIG. 01 — 24-hour harmonic tide and celestial altitude composite plate**
   - Hand-generated responsive SVG (`viewBox="0 0 1000 400"`) with minor/major millimetre grid, left tide axis (m, chart datum), right altitude axis (°, horizon line marked), hour ticks every 2 h and Chinese time-period sub-annotations.
   - Smooth harmonic tide curve synthesised from 5 constituents (M2 12.4206 h, S2 12 h, K1 23.9345 h, O1 25.8193 h, M4 6.2103 h) plus wide smooth Gaussian surge envelopes — curves must not show unphysical high-frequency wiggles or spurious spikes. Show mean sea level dashed reference and labelled HW / LW extrema callouts that do not overlap the frame.
   - Spherical-astronomy lunar and solar altitude curves using the station's latitude and fixed declinations. Default epoch should place the moon well above the horizon during the night watch (near upper transit ~22:15 local) so the compass and night curves both read clearly at first load.
   - Twilight background bands computed from solar altitude crossings (-6° civil, -12° nautical, -18° astronomical, 0° daylight) with hatch/differentiated tint.
   - Six overlay toggle buttons with `aria-pressed`: Tide curve (default on), Lunar altitude (on), Solar altitude (on), Wind barbs (off by default, real meteorological feather barbs where 1 full barb = 4 m/s), Cloud cover (off by default, strip band inside plot top), Twilight bands (on).
   - Dual measurement cursors A (bone white) and B (amber dashed): draggable/clickable anywhere on the plot (mouse drag; touch taps move A while native swipe pans the plate); cursor B can be toggled by button or `B` key, swapped with A via `Swap A⇄B` (`disabled` when B absent), reset to now (`Now 22:30`, `N` key), and cleared with `Esc`. Draw an engineering dimension bracket between A and B showing axial span `Δt` (non-negative `|t_right - t_left|`) and signed `Δh` from left to right with arrowheads (outward arrows when narrow). Place a dedicated sky-state ribbon (NIGHT / CIVIL / NAUTICAL / ASTRON / DAYLIGHT) above the plot frame and cursor handle tags at the top with no overlap. Implement label collision avoidance (bounding-box occupancy with candidate offsets + leader stems) for HW/LW callouts, moon horizon crossings, wind speed labels and the vernier Δ label so any overlay combination stays legible.
   - Responsive behaviour: at 1440 px render the plate edge-to-edge without letterboxing; at ≤679 px keep the SVG at a fixed 740 px width inside a horizontally scrollable `.chart-stage` container (auto-centred on cursor A, with `keepCursorInView` on keyboard steps and resize), show a `Swipe the plate horizontally…` hint, keep table and datum cards clean and guarantee `document.documentElement.scrollWidth <= window.innerWidth` at 1440, 768 and 390 px.
3. **FIG. 02 — Polar celestial azimuth and lunar phase compass**
   - Pure SVG polar horizon projection: 2° minor / 10° medium / 30° labelled degree ring, 30°/60° altitude rings, azimuth spokes, 8-point drafting compass star with amber north point, N/E/S/W and intercardinal labels.
   - Moon vector (cyan) with marker positioned by current cursor A altitude (`r = r_horizon * (1 - alt/90)`) and azimuth (clamped to horizon if below), plus a ±3 h ground track; sun vector (amber dashed) when above horizon or a bearing tick on the rim when below. `Moon vector` and `Sun vector` toggles.
   - Moon phase disc drawn with SVG arcs for a waxing gibbous phase (~141.5° elongation, ~87–89% illumination), phase name, illumination percentage, moonrise, moonset and sunrise/sunset times.
4. **FIG. 03 — Residual & anomaly ledger and datum/watch-log card**
   - Table with time, code, observation, residual (signed m, tabular numerals), state badge and an `Inspect` button per row. Classification filter buttons: `All`, `Watch`, `Surge`, `Gauge` with `aria-pressed` states and live count / max-residual footer.
   - Clicking `Inspect` moves cursor A to the event time and highlights the row; anomaly diamonds along the bottom axis dim for filtered-out categories.
   - Adjacent card with a live SVG staff gauge (water level follows cursor A's tide, MSL line marked), datum facts (chart datum, MSL offset, M2 amplitude, 24 h tidal range) and a shift handover note form (`Stamp to log` / `Clear`) persisted only in `localStorage` per station.

## Constraints

- Pure HTML/CSS/JavaScript and inline SVG. No `package.json`, no third-party runtime dependencies, no external network requests of any kind (fonts included).
- All brands, stations, coordinates and readings fictional; `source.type` must be `original`. External links, if any, only IANA reserved domains (prefer none in the demo).
- Semantic landmarks (`header`, `main`, `section`, `aside`, `footer`), one `h1` and ordered `h2`s, visible amber `:focus-visible` outlines, `label` on textarea, `aria-pressed` on toggle buttons, polite screen-reader announcement region for cursor changes, keyboard shortcuts ignored while typing in inputs.
- Respect `prefers-reduced-motion` (disable non-essential transitions/animations).
- Remember last station, layer toggles and handover notes in `localStorage` under a namespaced key, with try/catch fallback. Cursor position and vernier B state default to deterministic values on load so screenshots are reproducible.

## Acceptance checks

- `npm run build -- --slug templates/tidal-ephemeris-desk` and `npm run screenshot -- --slug templates/tidal-ephemeris-desk` succeed; `preview.webp` is 1440×900 and under 1 MB. Visually inspect the 1440×900 cover: blueprint sheet reads immediately as a drafting instrument plate, tide curve dominates without clipping, moon altitude and compass both show a clearly visible above-horizon moon, HW/LW callouts and cursor labels are legible and non-overlapping.
- `npm run screenshot -- --slug templates/tidal-ephemeris-desk --check --verify-preview` passes at 1440, 768 and 390 px: zero console/page errors, zero failed resources, zero external requests, zero horizontal overflow.
- Keyboard-only walkthrough: Tab reaches station buttons, overlay toggles, cursor buttons, chart focus group, compass toggles, ledger filters, Inspect buttons and note form with visible focus; arrow keys move cursor A (5 min, 30 min with Shift), `B` toggles cursor B, `Alt`+arrow moves B, `Esc` clears B, `N` returns to 22:30.
- Toggle every overlay and compass switch, switch all 3 stations, click `Inspect` on multiple rows, filter ledger categories, stamp and clear a note, and verify every dependent readout (5 instrument cells, curve points, compass vector, staff gauge, table) updates consistently.
