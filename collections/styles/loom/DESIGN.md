# Loom — Woven Structure Design System

## 1. Concept and boundary

Loom is an original planar design language derived from the logic of weaving. Warp threads establish the ground, weft bands cross them, and the over-under pattern creates rhythm without floating cards or ornamental texture. The system is intended for archives, studios, editorial collections, and tools that benefit from a strong structural identity.

This is a reusable style specimen, not a single pattern component. It defines color, typography, spacing, edges, content bands, controls, state, and motion. All Loom branding and content are fictional and original.

## 2. Design principles

1. **Structure before ornament.** Interlacing and repetition carry the identity; decorative motifs are unnecessary.
2. **Bands replace boxes.** Long-form lists and editorial sections end at a clear selvedge instead of floating inside rounded cards.
3. **Dye has a role.** Indigo grounds, madder marks action, saffron highlights, and moss separates secondary structure.
4. **Type remains plain-spoken.** Geometric display type provides rhythm while system body type protects readability.
5. **Motion behaves like a shuttle.** It crosses once, settles, and stops. The interface never weaves continuously beside the reader.

## 3. Color system

All colors are flat and matte. The palette is deliberately limited to six dyes.

| Token | Value | Role | Intended pairings |
| --- | --- | --- | --- |
| `color.ground` | `#E7E8DF` | Page and light panel surface | Ink text on ground |
| `color.ink` | `#202A38` | Primary text, selvedges, dark panels | Ground text on ink |
| `color.warp` | `#294C7E` | Warp threads, primary actions, focus | Ground text on warp |
| `color.weft` | `#C14F42` | Weft bands, active action edge, category accent | Large display text or non-text structure |
| `color.saffron` | `#E0B13E` | Shuttle, highlights, selected inset | Ink text on saffron |
| `color.moss` | `#607356` | Secondary bands and quiet control fill | Non-text structure; no normal-size text background |

Rules:

- Do not introduce photographic tinting, gradient washes, or glass blur.
- Do not place ground text on saffron; use ink instead.
- Do not use weft or moss as backgrounds for normal-size text. Use warp for primary action surfaces and keep weft or moss as borders, bands, large display color, or control fill.
- Do not use madder as a generic error color. It identifies the weft and primary woven action.
- A color may repeat across the system only when its structural role remains consistent.

## 4. Typography

No web fonts are loaded. Font selection prefers locally available geometric and system families.

- **Display:** `'Avenir Next', 'Century Gothic', Futura, 'Trebuchet MS', sans-serif`.
- **Body:** `'Segoe UI', 'Helvetica Neue', Arial, sans-serif`.
- **Numeric:** `'Arial Narrow', 'Liberation Sans Narrow', sans-serif`.

| Role | Size | Weight | Tracking | Line height | Use |
| --- | --- | --- | --- | --- | --- |
| Hero | `clamp(4rem, 8vw, 7.4rem)` | 600 | `-0.065em` | `0.9` | One short statement |
| Section | `clamp(2.4rem, 5vw, 4.6rem)` | 600 | `-0.055em` | `0.95` | Specimen headings |
| Display specimen | `clamp(3.2rem, 7vw, 6.4rem)` | 600 | `-0.065em` | `0.92` | Type-scale demonstration |
| Heading specimen | `clamp(2rem, 4vw, 3.5rem)` | 600 | `-0.045em` | `1.05` | Secondary statement |
| Body | `1.08rem` | 400 | `0` | `1.6` | Instructions and descriptions |
| Numeric | `0.78rem`–`1.35rem` | 600 | `0.03em`–`0.06em` | `1.4` | IDs, counts, metadata |

Display copy uses sentence case and short lines. Numeric identifiers use tabular numerals. Long-form body copy never uses the narrow numeric stack.

## 5. Layout and spacing

The base unit is `8px`. The spacing scale is `8 / 16 / 24 / 32 / 48 / 64 / 72px`, with a maximum content width of `1280px` and a standard gutter of `24px`.

The desktop hero pairs a broad typographic statement with a large woven field. The composer places a live swatch beside its controls. Content bands span the full measure and terminate with a `2px` selvedge.

Reference behavior:

- **1440px:** six palette columns, two-column hero, swatch and controls side by side.
- **768px:** three palette columns, stacked hero and composer, readable full-width controls.
- **390px:** two palette columns, single reading column, compact metadata, no horizontal page overflow.

The sticky header wraps on smaller screens. Anchored sections reserve enough scroll margin to remain visible below it.

## 6. Shape, surface, and elevation

- Edges are square (`0px`); thread-level details use a `2px` radius.
- Structure uses `1px` fine lines and `2px` selvedges.
- Surfaces are matte and flat. No drop shadows, blur, glass, or decorative gradients are used.
- The hero weave and motion swatch use structural linear gradients to describe thread direction.
- The interactive composer is made from real over-under crossings rather than a repeating background image.

## 7. Component anatomy and states

### Buttons

Buttons are native elements with a minimum height of `46px` (`40px` for compact header actions), a `2px` ink border, and a `2px` radius. Hover lifts by `2px`; active moves down by `1px`. Warp, weft, saffron, outline, text, pressed, and disabled states are documented.

### Swatches

Each swatch is a button containing a dye name and hex value. Copy feedback is announced politely, and the value remains visible if clipboard access fails.

### Swatch composer

Warp and weft choices use native radio groups. The density range updates the number of weft bands. Every crossing alternates which thread passes over the other, creating a real interlaced field. The composer state is mirrored in URL query parameters.

The preview has a text alternative naming the warp color and number of weft bands. The shuttle is decorative and hidden from assistive technology; the status region reports the result.

### Content bands

Band rows use a colored selvedge, heading, description, and numeric metadata. The category color is redundant with the heading and never the only way to understand the content.

### Controls

The text field, switch, action buttons, and selection buttons use native semantics. The switch has a visible focus state and a text label. The demonstration field stores and transmits nothing.

### Presets

Presets are native buttons with `aria-pressed`. At most one preset is pressed at a time: applying one clears the other presets and updates the dye radios, density, swatch, URL, and status together, and editing any dye or density control clears the preset selection.

## 8. Motion grammar

Motion uses transform and opacity only. No animation library is required.

| Name | Duration | Easing | Purpose |
| --- | --- | --- | --- |
| Hover | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Acknowledge a control |
| Shuttle | `420ms` | `cubic-bezier(0.45, 0, 0.55, 1)` | Cross the warp once |
| Interlace | `520ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Settle the new weft band into the warp |

The composer and motion study run one pass per activation and then stop. `prefers-reduced-motion: reduce` removes travel and smooth scrolling while preserving the completed state and status message.

## 9. Accessibility requirements

- Keep one `h1`, ordered headings, semantic landmarks, and a skip link.
- Give every interactive element a visible focus indicator; use saffron on ink surfaces.
- Keep all controls keyboard operable and all targets at least `44px` tall.
- Label radio groups, range input, text field, switch, and status regions.
- Never rely on dye alone to communicate selection, category, or completion.
- Announce preset, composer, copy, and motion results through polite live regions.
- Preserve readable contrast for every documented text pairing.
- Respect reduced motion and avoid autoplay animation.

## 10. Token-to-code mapping

`tokens.json` is the canonical DTCG source. CSS custom properties mirror the six colors, three font families, spacing, radii, borders, durations, and easing values. The composer binds its warp and weft custom properties directly to the selected token values.

## 11. Acceptance checklist

- The item is static HTML/CSS/JS with no dependencies, external assets, or network requests.
- Palette, type, composer, content bands, controls, and motion specimens are all present.
- The composer state is reflected in URL query parameters.
- Swatches, radios, presets, density, switch, and motion controls are keyboard operable.
- The page renders at `1440`, `768`, and `390px` without horizontal page overflow.
- JavaScript passes `node --check`; tokens validate and every token color appears in this document.
- The repository screenshot workflow creates the `1440×900` preview; the source item does not hand-crop or fabricate it.
