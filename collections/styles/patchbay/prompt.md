# Build brief — Patchbay Signal Routing Specimen and Token Package

Build an original static design-system specimen for modular signal routing, delivered as HTML, CSS, and JavaScript with no dependencies, external assets, or network requests.

## Deliverables

Create `meta.json`, `README.md`, `prompt.md`, `DESIGN.md`, `tokens.json`, `index.html`, `styles.css`, and `app.js` for the `patchbay` style item. Do not create or hand-edit the preview image; the repository screenshot workflow owns that artifact.

`DESIGN.md` must be substantive and original, documenting every token color value, typography roles, spacing, shape, layout, component states, motion, accessibility, and token mapping. `tokens.json` must use DTCG-shaped leaves with `$value`, a color group with `$type: "color"`, and only standard token keys.

## Visual system

- Palette: rack `#1D2025`, panel `#D5D1C5`, chalk `#F7F3E9`, live `#C64232`, return `#1E776E`, brass `#C59A45`.
- Display: Arial Narrow / Liberation Sans Narrow / Helvetica Neue / Arial.
- Body: Segoe UI Variable Text / Segoe UI / Helvetica Neue / Arial.
- Instrument: SFMono-Regular / Consolas / Liberation Mono.
- Use matte panels, `4px` panel radii, circular ports, `1px` and `2px` structure, a 24px routing grid, and no decorative gradients or glass effects.
- Desktop uses a two-column hero and routing layout; tablet and mobile collapse to a single reading column with no horizontal overflow.

## Specimen sections

1. Sticky header with section navigation and download links for `DESIGN.md` and `tokens.json`.
2. Hero with a large condensed statement and a dark community-radio rack readout.
3. Six copyable palette swatches with polite live-region feedback and a clipboard fallback.
4. Display, heading, body, and instrument type-scale rows.
5. Interactive patch topology with four input channels, two output buses, an Apply patch action, and three complete presets.
6. Gain range, monitor switch, output meter, and button-state specimens.
7. One-shot Plug → Pulse → Settle motion demonstration.

## Interaction and accessibility requirements

- Use native buttons, links, radio groups, range input, and checkbox input.
- Keep every target at least `44px` tall and expose a visible `:focus-visible` state.
- Label all controls and announce route, preset, monitor, and motion results through polite live regions.
- Reflect `input`, `output`, `monitor`, and `gain` in URL query parameters without breaking direct local-file use.
- Animate transform and opacity only; never animate layout properties.
- Disable travel and smooth scrolling under `prefers-reduced-motion: reduce` while preserving final states and text feedback.
- Use one `h1`, ordered headings, semantic landmarks, a skip link, and `scroll-margin-top` for anchored sections.
- Do not perform per-frame layout reads or make network requests.

## Acceptance criteria

- All required source and documentation files exist and `meta.json` uses type `styles`, slug/style `patchbay`, no category, original source, MIT license, and the approved model attribution.
- The specimen demonstrates palette, typography, routing, controls, and motion as one coherent system.
- Keyboard users can patch routes, apply presets, adjust gain, toggle monitoring, copy swatches, and run motion.
- The page remains readable and overflow-free at `1440`, `768`, and `390px`.
- JavaScript passes syntax checking; JSON parses; DTCG tokens validate; every token color appears verbatim in `DESIGN.md`.
- The repository validator is expected to report the missing preview until the root screenshot workflow creates it.
