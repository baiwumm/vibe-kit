# Tidegrid Control Room

Build a complete static HTML/CSS/JavaScript tidal-energy dispatch console called **Tidegrid Control Room**. It must run by opening a local HTML file or serving the folder with any static server, with no build step, package installation, or network dependency.

## Visual direction

Create a warm, lightly textured paper surface over an ink/navy cyanotype operations dashboard. Use restrained cyan, weathered orange, pale green, and brass accents; technical hairline rules; fine blueprint grids; and strong editorial typography with serif headlines, small uppercase labels, and monospaced telemetry. The result should feel like a working tide-station shift console crossed with a printed field report, not a generic AI dashboard. Do not use purple gradients, stock imagery, external fonts, icon libraries, or decorative 3D effects.

All illustration must be original inline SVG or CSS. Include an identifiable tide/current brand mark and six small turbine glyphs.

## Required content

1. **Masthead** — Tidegrid mark, compact station metadata, and anchor navigation to the array map, tide window, and station log, with the selected-unit inspector alongside the array map. Include a live simulation state, a clock, and a keyboard-operable pause/resume/replay control.
2. **Editorial heading** — “Tidegrid Control Room” with a short dispatch-console description and a live shift/status summary.
3. **Metric strip** — fleet output versus setpoint, tide height, current speed, station availability, and avoided emissions for the shift. Use plausible demonstration values and consistent units.
4. **Turbine array** — a navy blueprint map with six individually selectable turbines TG–01 through TG–06. Each control must show an ID, readable name/status, output, and selected state. TG–04 should begin selected with a pitch-vibration watch condition. Selecting a turbine must update the inspector.
5. **Unit inspector** — selected turbine ID/name, status, output relative to rated capacity, pitch, rotor speed, bearing temperature, and a context-specific operator note. Clearly distinguish normal and watch states with text as well as color.
6. **Tide-window chart** — a responsive inline-SVG 12-hour chart with a generation band, a dashed predicted curve, a solid live curve, a current-time marker, labeled axes, and an accessible text summary. Use a 0–20 MW y-axis in 5 MW increments. Draw the live curve and marker from recorded fleet-output samples using the same six-unit sum as the fleet metric. The SVG must scale without horizontal page overflow.
7. **Station anomaly/shift timeline** — a filterable list with All, Alerts, and Shift controls. Include a pitch-vibration watch, a cleared communications retry, a shift handover, and a completed gate inspection. Highlight entries related to the selected turbine.
8. **Footer** — local demonstration-data notice and compact Tidegrid station identity.

## Simulation and interaction

- Start the clock at 06:42 UTC and advance one simulated minute every four seconds while live.
- Stop cleanly at 09:18 UTC, change the phase and chart caption to slack water/closed without wrapping the 00:00–12:00 chart domain, and change the feed action to **Replay feed**. Replay resets the clock, telemetry, and live history to 06:42 UTC.
- Update all six turbine outputs with small deterministic variations, keeping values within rated capacity.
- Recompute fleet output and setpoint delta from the six units.
- Update tide height, current speed, and shift emissions using local arithmetic.
- Freeze all simulated values while paused and resume from the same point.
- Use action-button semantics for the feed control: no `aria-pressed`; its accessible name comes from the visible **Pause feed**, **Resume feed**, or **Replay feed** text.
- Support pointer/touch selection, `Enter`/`Space`, arrow keys, `Home`, and `End` in the turbine map. Only the selected turbine is in the tab order.
- Update selection announcements through a polite ARIA live region.
- Filtering must expose correct pressed states and announce the number of visible entries.
- Do not persist state, send analytics, load remote assets, or make any network requests.

## Responsive behavior

- **1440px:** spacious desktop grid with the turbine array and unit inspector side by side, followed by the chart and timeline.
- **768px:** compact tablet layout with no horizontal overflow; preserve hierarchy and readable data density.
- **390px:** single-column mobile layout with a two-column turbine map, full-width controls, stacked metrics, and a chart that remains legible.

Test at all three widths, including keyboard traversal and filter interaction.

## Accessibility

- Provide a visible skip link, semantic landmarks, descriptive headings, and logical focus order.
- Use visible high-contrast focus indicators for every interactive element.
- Do not convey status by color alone; include labels, text, or shapes.
- Ensure text remains readable at 200% zoom, log-filter targets are at least 44×44 px, and controls remain usable on touch screens.
- Provide accessible names and current values for the chart and telemetry.
- Respect `prefers-reduced-motion: reduce` by disabling decorative animation and starting the simulation paused; allow the user to resume explicitly.

## Required files and metadata

Deliver `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, and `prompt.md`. The metadata must identify a `templates` item with slug `tidegrid-control-room`, category `dashboard`, style `blueprint`, HTML/CSS/JavaScript stack, MIT license, `index.html` entry, and `preview.webp` preview. Mark the source as original and the initial model as `DeepSeek Harness:Step 5`.

The README must document local usage, controls, accessibility, motion behavior, privacy, and the required build-history provenance. The preview is generated by the repository tooling and must be 1440×900; never fabricate or hand-crop it.

## Acceptance criteria

- The page works offline with no console errors and no external requests.
- All six turbines are selectable by pointer and keyboard, and the inspector updates correctly.
- Pause freezes simulated telemetry; resume continues without resetting.
- The live chart marker and final live sample equal the displayed fleet-output sum, and the y-axis labels match the 0–20 MW grid geometry.
- At 09:18 UTC the simulation stops, phase/caption update coherently, the chart domain does not wrap, and Replay feed restarts at 06:42 UTC.
- The chart is responsive and includes predicted/live/generation-window layers plus a text summary.
- Timeline filters work and related entries update with turbine selection.
- Layouts are polished and overflow-free at 1440px, 768px, and 390px.
- Reduced-motion and visible-focus behavior are implemented.
- Source is original, metadata matches the contract, and the README records that the topic was proposed by the agent and selected by the maintainer through unattended batch authorization on 2026-12-30.
