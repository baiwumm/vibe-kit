# Orbital Data Reveal — implementation brief

Build a complete static HTML/CSS/JavaScript motion item named **Orbital Data Reveal**. The item is a satellite telemetry reveal for a fictional orbital operations desk. It should feel like a precision blueprint instrument: dark ink and navy surfaces, fine cyan construction lines, restrained amber alerts, monospaced labels, and calm editorial hierarchy.

## Required delivery

Create these files in the item folder:

- `meta.json`
- `README.md`
- `prompt.md`
- `index.html`
- `styles.css`
- `script.js`

The metadata must use `$schema` set to `../../../schema/template.schema.json`, type `motion`, slug `orbital-data-reveal`, category `data-viz`, style `blueprint`, creation date `2026-12-30`, stack `["html", "css", "javascript"]`, models `["DeepSeek Harness:Step 5"]`, original source, MIT license, entry `index.html`, and preview `preview.webp`. Include 1–8 kebab-case tags and optional concise Chinese title and description copy.

The README must explain the item’s purpose, structure, interactions, local use, asset provenance, accessibility, limitations, and build history. Its build history must state that the topic was proposed by the agent and selected by the maintainer through unattended batch authorization on 2026-12-30. This prompt must describe the final implementation and must not contain repository-relative links.

## Visual structure

Use a full-viewport dark blueprint composition with a compact top bar, a large visualization panel, and a narrow side ledger.

The visualization panel contains an inline SVG instrument with a subtle blueprint grid, crosshair axes, corner registration marks, three orbital strokes, small satellite marks, a central reticle, and a bottom timeline rule. Six metric-node buttons and a replay button must be real HTML buttons positioned over the inline SVG controls. Do not make SVG groups keyboard-interactive.

Around the central readout, place six nodes for velocity, altitude, inclination, signal, power, and thermal load. The central readout shows the currently selected channel, its animated value and unit, and a short explanatory label. The side ledger repeats all six channels as rows with sequence numbers, deltas, normalized trace bars, and counted values. Include a three-button dataset switcher for Aster-7, Nereid-12, and Helios-4, plus a short pass note and confidence readout.

## Motion and interaction

Implement one shared `requestAnimationFrame` timeline, approximately 2.8 seconds long, that:

1. Draws the three orbital strokes with staggered stroke-dash offsets.
2. Reveals the six metric nodes and satellite marks.
3. Reveals ledger rows, fills their normalized trace bars, and counts their values.
4. Reveals and counts the central selected-channel readout.
5. Advances the bottom progress rule and updates the acquisition status.

Keep each metric-node button disabled and out of the tab order until its reveal completes. Disable the nodes again whenever the timeline restarts, and restore all of them in the complete final state, including reduced-motion mode.

Provide three complete fictional datasets with distinct values, orbit labels, epochs, notes, and confidence scores. Switching datasets must update every node, ledger row, central label, unit, description, and pass note, then replay the reveal. Clicking a metric node must update the central readout and the node’s pressed state without forcing a full replay. Replay must restart the shared timeline with the current dataset and selection.

Add a restrained pointer tilt to the SVG instrument for fine pointers only, limited to roughly two degrees and reset on pointer leave. Never let tilt interfere with button hit targets or readable text.

When `prefers-reduced-motion` is enabled, bypass the animation clock and render the complete final state immediately. Dataset changes, node selection, and replay must still work. If the preference changes at runtime, cancel any active animation and show the final state.

## Constraints

- Use only local `styles.css` and `script.js`; no external fonts, images, scripts, analytics, APIs, or network requests.
- Use relative asset paths suitable for a two-level subpath deployment.
- Keep all telemetry and identifiers fictional.
- Use semantic HTML, native buttons, visible keyboard focus, and a polite live region for meaningful status changes.
- Avoid horizontal overflow at 1440, 768, and 390 pixels.
- Keep the shared timeline efficient by caching DOM references and number formatters, batching style writes, and avoiding layout reads in the animation loop.
- Do not add a package, dependency, framework, build output, or generated preview by hand. The repository pipeline will generate the preview.

## Acceptance criteria

- The six required files exist and the metadata matches the contract above.
- At first load, orbital strokes, nodes, ledger rows, counters, central readout, and progress rule all animate from one shared clock.
- All three datasets produce distinct, internally consistent values and copy.
- Node selection updates the central readout and pressed state; replay restarts cleanly without duplicate animation loops.
- Reduced-motion users see a complete static final state immediately and can still use every control.
- The layout remains usable and overflow-free at 1440×900, 768×1024, and 390×844.
- At the declared 320px minimum, the central readout, lower metric nodes, and Replay control have non-overlapping visual bounds.
- Keyboard users can reach and operate dataset, node, and replay controls with a visible focus indicator.
- The page makes no external requests and reports no console errors.
- `node --check script.js` and the repository’s scoped build command succeed.
