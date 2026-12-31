# Build brief — Patchbay Signal Routing Specimen and Token Package

Build an original static design-system specimen for modular signal routing, delivered as HTML, CSS, and JavaScript with no runtime dependencies, external assets, or external network requests (typefaces are self-hosted locally in `fonts/`).

## Deliverables

Create `meta.json`, `README.md`, `prompt.md`, `DESIGN.md`, `CREDITS.md`, `tokens.json`, `index.html`, `styles.css`, `app.js`, and a self-contained `fonts/` directory (with `.woff2` files and OFL license texts) for the `patchbay` style item. Do not create or hand-edit the preview image; the repository screenshot workflow owns that artifact.

`DESIGN.md` must be substantive and original, documenting every token color value, typography roles, spacing, shape, layout, component states, motion, accessibility, and token mapping. `tokens.json` must use DTCG-shaped leaves with `$value`, a color group with `$type: "color"`, and only standard token keys.

## Visual system

- Palette: rack `#1D2025`, panel `#D5D1C5`, chalk `#F7F3E9`, live `#C64232`, return `#1E776E`, brass `#C59A45`.
- Self-hosted OFL fonts in `fonts/` loaded via `@font-face` with `font-display: block` and relative `./fonts/` URLs (no external font requests), preloading the two variable font files (`archivo-latin-standard-normal.woff2` and `inter-latin-wght-normal.woff2`).
- Display: Archivo Variable (`'Patchbay Display'`) with `font-stretch: 80%` for condensed silkscreen headings, falling back to `'Arial Narrow', sans-serif`.
- Body: Inter Variable (`'Patchbay Body'`) covering weights 400–600, falling back to `'Helvetica Neue', Arial, sans-serif`.
- Instrument: IBM Plex Mono (`'Patchbay Mono'`) in weights 400, 500, and 600 with latin + symbol subsets so arrows and math symbols also render from the bundled font.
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
- Do not perform per-frame layout reads or make external network requests; all fonts and assets are local to the item folder.

## Acceptance criteria

- All required source and documentation files exist and `meta.json` uses type `styles`, slug/style `patchbay`, no category, original source, MIT license, and the approved model attribution.
- The specimen demonstrates palette, typography, routing, controls, and motion as one coherent system.
- Keyboard users can patch routes, apply presets, adjust gain, toggle monitoring, copy swatches, and run motion.
- The page remains readable and overflow-free at `1440`, `768`, and `390px`.
- JavaScript passes syntax checking; JSON parses; DTCG tokens validate; every token color appears verbatim in `DESIGN.md`.
- The repository validator is expected to report the missing preview until the root screenshot workflow creates it.
