# Stratosonde Field Briefing

A five-slide static mission deck for a fictional weather-balloon launch. It turns an upper-atmosphere field briefing into a tactile paper theatre: deep navy ink, cloud-white panels, cyanotype blue, signal orange, and axonometric instrument drawings.

## Sections

1. **Mission cover** — Mission 07 at Hilltop A, with an original sonde-and-cloud theatre illustration.
2. **Instrument stack** — a selectable cutaway of the pressure sensor, temperature bead, and humidity chip.
3. **Ascent profile** — an interactive 0–32 km altitude control with interpolated telemetry and three atmosphere bands.
4. **Findings** — switchable temperature, pressure, and humidity traces drawn as original SVG line charts.
5. **Next launch** — a mission debrief and a local-only watch planner for the next release.

## Controls

- Use **Previous**, **Next**, arrow keys, Page Up/Down, Home/End, or Space to navigate.
- Press **I** or choose **Index** to open the native slide-index dialog.
- Press **R** or choose **Launch sonde** for timed briefing playback; press again to pause.
- Select an instrument module to update its purpose and radio reading.
- Drag the altitude slider or choose Boundary, Middle, or Upper sky to update the marker, telemetry, and band description.
- Select a finding to redraw its chart, labels, and explanation.
- Submit the watch planner to receive a local plan summary; nothing is transmitted or stored.
- Slide hashes such as `#ascent-profile` provide direct links, and horizontal pointer swipes move between slides.

## Accessibility

- Slides are labelled semantic sections, with inactive slides hidden from the accessibility tree.
- A polite live region announces slide changes, autoplay state, altitude changes, and planner results.
- Buttons expose pressed/current state, the slider has a native label, and all focus indicators remain visible.
- The native slide-index dialog traps focus while open and restores it on close.
- Reduced-motion preferences stop timed playback and remove non-essential transitions and sonde bobbing.
- Chart explanations accompany the SVG paths, and colour is always paired with text or labels.

## Run locally

From the repository root:

```sh
npm run build -- --slug templates/stratosonde-field-briefing
npm run preview
```

Open the local URL printed by the preview command and navigate to the item path.

## Verify

```sh
npm run validate
npm run screenshot -- --slug templates/stratosonde-field-briefing --check --verify-preview
npm run check:gallery
```

The preview is captured by the repository screenshot script at 1440×900; do not crop or edit it by hand.

## Assets

All artwork, symbols, floor-stage details, and charts are original inline SVG. The background grid is an embedded SVG data URI. The item uses system fonts and has no external images, web fonts, packages, analytics, or network requests.

## Limitations

The mission, telemetry, and findings are fictional educational data. Altitude values are interpolated from a small authored dataset rather than a live sensor feed. The watch planner remains entirely on the page and does not send reminders. The deck is designed for linear presentation with optional interactive inspection.

## Build history

- 2026-12-31 — Initial static implementation by Step 5 through DeepSeek Harness.
- Topic proposed by agent; selected by the maintainer at human review on 2026-12-31 (initially built under the requester’s explicit unattended batch authorization).
- Pre-acceptance self-review and polish: verified with `npm run validate`, `npm test`, full build, `npm run screenshot -- --check --verify-preview`, `npm run check:gallery`, and Playwright browser checks for keyboard navigation, focus retention, `aria-pressed` semantics, text/focus contrast (AA), reduced-motion switching, and 1440/768/390 geometry. Refinement model raw ID: `hallucodex/kimi-k3.2-flash` (canonical display name `Kimi K3.2 Flash`); `meta.models` retains only the initial-build model per spec. `prompt.md` was subsequently regenerated from this accepted build after maintainer review on 2026-12-31.
- **2026-12-31 — Final acceptance and `prompt.md` calibration:** topic proposed by the agent, selected by the maintainer; accepted after review on 2026-12-31 (选题由 Agent 提案、维护者选定，brief 构建后按成品校准). Human visual review by the maintainer passed on 2026-12-31. `prompt.md` was regenerated from the final accepted implementation and acceptance criteria with `meta.json` metadata inlined verbatim and standalone text without repository-relative links. `meta.json`, `README.md`, and `prompt.md` provenance were aligned; demo markup, styles, and behavior are unchanged from the approved build, so the committed `preview.webp` remains fresh.
