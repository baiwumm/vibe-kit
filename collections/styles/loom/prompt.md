# Build brief — Loom Woven Structure Specimen and Token Package

Build an original static design-system specimen for planar weaving, delivered as HTML, CSS, and JavaScript with no dependencies, external assets, or network requests.

## Deliverables

Create `meta.json`, `README.md`, `prompt.md`, `DESIGN.md`, `tokens.json`, `index.html`, `styles.css`, and `app.js` for the `loom` style item. Do not create or hand-edit the preview image; the repository screenshot workflow owns that artifact.

`DESIGN.md` must be substantive and original, documenting every token color value, typography roles, spacing, shape, layout, component states, motion, accessibility, and token mapping. `tokens.json` must use DTCG-shaped leaves with `$value`, a color group with `$type: "color"`, and only standard token keys.

## Visual system

- Palette: ground `#E7E8DF`, ink `#202A38`, warp `#294C7E`, weft `#C14F42`, saffron `#E0B13E`, moss `#607356`.
- Display: Avenir Next / Century Gothic / Futura / Trebuchet MS.
- Body: Segoe UI / Helvetica Neue / Arial.
- Numeric: Arial Narrow / Liberation Sans Narrow.
- Use flat matte surfaces, square selvedges, `2px` thread radii, `1px` fine lines, and `2px` structural borders.
- Use structural gradients only to describe thread direction. The interactive swatch must be built from real alternating over-under crossings.
- Desktop uses a two-column hero and composer; tablet and mobile collapse to a single reading column with no horizontal overflow.

## Specimen sections

1. Sticky header with section navigation and download links for `DESIGN.md` and `tokens.json`.
2. Hero with a large geometric statement and an original woven field.
3. Six copyable palette swatches with polite live-region feedback and a clipboard fallback.
4. Display, heading, body, and numeric type-scale rows.
5. Interactive swatch composer with three warp dyes, three weft dyes, 6–16 weft bands, crossing guides, and three presets.
6. Content-band list demonstrating selvedge-based structure instead of floating cards.
7. Woven controls: action states, local-only text field, switch, and selection state.
8. One-shot shuttle motion demonstration where an Interlace pass sends the shuttle across the warp while the new weft band scales into place and settles, ending with a completed band and the shuttle parked at the far selvedge; reduced-motion mode and mid-pass switches to reduced motion show the settled final state immediately.

## Interaction and accessibility requirements

- Use native buttons, links, radio groups, range input, text input, and checkbox input.
- Keep every target at least `44px` tall and expose a visible `:focus-visible` state.
- Label all controls and announce composer, preset, copy, and motion results through polite live regions.
- Give the generated weave a text alternative naming warp color and weft-band count; hide the decorative shuttle from assistive technology.
- Reflect `warp`, `weft`, and `density` in URL query parameters without breaking direct local-file use.
- Animate transform and opacity only; never animate layout properties.
- Disable travel and smooth scrolling under `prefers-reduced-motion: reduce` while preserving final states and text feedback.
- Use one `h1`, ordered headings, semantic landmarks, a skip link, and `scroll-margin-top` for anchored sections.
- Do not perform per-frame layout reads or make network requests.

## Acceptance criteria

- All required source and documentation files exist and `meta.json` uses type `styles`, slug/style `loom`, no category, original source, MIT license, and the approved model attribution.
- The specimen demonstrates palette, typography, composer, bands, controls, and motion as one coherent system.
- Keyboard users can change dyes and density, apply presets, toggle guides, copy swatches, and run motion.
- The page remains readable and overflow-free at `1440`, `768`, and `390px`.
- JavaScript passes syntax checking; JSON parses; DTCG tokens validate; every token color appears verbatim in `DESIGN.md`.
- The repository validator is expected to report the missing preview until the root screenshot workflow creates it.
