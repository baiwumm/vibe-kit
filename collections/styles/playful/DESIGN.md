# Ruckus Lab — Playful

## 1. Concept

Playful is an original kinetic color-block design language for **Ruckus Lab**, a fictional creative-workshop studio. It is built for learning products that need to feel energetic without becoming difficult to read or operate.

This is a system, not a single tactile card. It defines a complete palette, typography hierarchy, shape vocabulary, layout rhythm, motion grammar, and component states. The visual idea is a workshop table after a good session: paper, tape, painted shapes, big ideas, and a little productive disorder.

The nearest existing item, `tactile-bento-personal-card`, explores one person's tactile profile card. Playful differs in scope and intent: it uses broad color fields and movement to explain a reusable workshop brand across navigation, forms, tabs, status, and educational content.

## 2. Principles

1. **Color is wayfinding.** Large fields separate ideas; ink keeps structure legible.
2. **Type is a toy, not a barrier.** Display type supplies personality. Body type stays calm and readable.
3. **Chunky means understandable.** Thick outlines, hard shadows, and simple silhouettes make controls feel physical.
4. **Motion explains cause and effect.** A nudge confirms hover, a pop celebrates completion, and a reveal introduces a new idea.
5. **Play never removes clarity.** Labels, focus states, contrast, and reduced-motion behavior are part of the style, not exceptions.

## 3. Color system

All colors are flat. Do not add gradients, glass blur, or photographic tinting. Use ink for structure and reserve grape for primary actions.

| Token | Value | Role | Safe text pairing |
| --- | --- | --- | --- |
| `color.ink` | `#24213B` | Primary text, outlines, hard shadows | Paper on ink: 14.65:1 |
| `color.paper` | `#FFF8E9` | Warm page surface; light text on grape | Ink on paper: 14.65:1 |
| `color.canvas` | `#F1EBDD` | Quiet component-section surface | Ink on canvas: 13.03:1 |
| `color.lime` | `#D9F45B` | Highlights, active controls, focus accent | Ink on lime: 12.57:1 |
| `color.coral` | `#FF705C` | Warm shapes and secondary action surfaces | Ink on coral: 5.70:1 |
| `color.sky` | `#67CBE8` | Cool type and workshop-art surface | Ink on sky: 8.32:1 |
| `color.grape` | `#5B3BE3` | Primary action surface and dark accent | Paper on grape: 6.24:1 |
| `color.pink` | `#FFA6C9` | Decorative and celebratory accent | Ink on pink: 8.52:1 |
| `color.sun` | `#FFD34E` | Marquee, stickers, attention blocks | Ink on sun: 10.83:1 |
| `color.muted` | `#625E76` | Secondary copy on light surfaces | Muted on paper: 5.87:1 |
| `color.green` | `#25745A` | Success surface | Paper on green: 5.33:1 |
| `color.red` | `#A53445` | Error surface | Paper on red: 6.25:1 |

Contrast ratios are calculated from the sRGB relative-luminance formula. Never place paper text on coral, sky, pink, sun, or lime. Never use ink text on grape, green, or red. Status always includes an icon and words, so color is never the only signal.

## 4. Typography

No web fonts are loaded. The specimen uses system fonts only.

- **Display:** `'Arial Black', 'Helvetica Neue', Arial, sans-serif`, weight 900, uppercase, tight tracking.
- **Body:** `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`, weight 500.
- **Label:** `ui-monospace, 'Cascadia Code', 'Segoe UI Mono', Consolas, monospace`, weight 700, uppercase, `0.12em` tracking.

| Role | Size | Line height | Tracking | Use |
| --- | --- | --- | --- | --- |
| Hero | `clamp(3.8rem, 8.8vw, 8.75rem)` | `0.82` | `-0.075em` | One short manifesto per page |
| Display | `clamp(2.75rem, 5.6vw, 5.25rem)` | `0.9` | `-0.06em` | Section statements |
| Heading | `clamp(1.65rem, 2.6vw, 2.25rem)` | `1` | `-0.04em` | Card and subsection titles |
| Body | `1.0625rem` | `1.65` | `0` | Paragraphs and descriptions |
| Small | `0.875rem` | `1.55` | `0` | Notes and metadata |
| Label | `0.75rem` | `1.3` | `0.12em` | Eyebrows, tabs, buttons |

Display lines should contain three to five words. Avoid setting long paragraphs in uppercase. The hero word may rotate by up to three degrees, but the text itself must never wobble continuously in a way that impairs reading.

## 5. Shape, border, and depth

- Strong border: `3px solid #24213B`.
- Fine border: `2px solid #24213B`.
- Radii: square `0px`, soft `12px`, chunky `24px`, pill `999px`.
- Hard shadow: `6px 6px 0 #24213B`.
- Large hard shadow: `10px 10px 0 #24213B`.
- Use pill radii for compact controls and tags; use chunky radii for cards; reserve square corners for editorial blocks.
- Depth comes from offset ink shadows, not blur. Decorative rotation stays between `-8deg` and `8deg`.

## 6. Layout and rhythm

The base unit is `8px`. The spacing scale is `8 / 16 / 24 / 32 / 48 / 64 / 96px`, with section spacing from `clamp(4.5rem, 8vw, 8rem)`. The page gutter is `clamp(1rem, 4vw, 3rem)` and the maximum container width is `1320px`.

The desktop grid is twelve columns with a `24px` gutter. Major specimen sections use an asymmetric heading row: a narrow index column, a large statement, and a short explanation. At `900px` the grid collapses to six columns; at `620px` content becomes a single reading column.

Reference widths:

- **1440px:** four-column palette, two-column type and component compositions, spacious hero.
- **768px:** two-column palette, stacked hero, readable single-column workshop panels.
- **390px:** two-column palette, compact type scale, full-width controls, no horizontal overflow.

## 7. Motion grammar

Motion uses CSS transforms and opacity only. There is no spring-physics library and no animation dependency.

| Name | Duration | Easing | Purpose |
| --- | --- | --- | --- |
| Nudge | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Hover, press, tab changes |
| Pop | `280ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Badge completion, celebratory feedback |
| Reveal | `520ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Hero composition and one-shot demonstrations |
| Ambient drift | `8s` | `cubic-bezier(0.45, 0, 0.55, 1)` | Slow decorative shape movement |

Movement limits: one-shot translations stay under `24px`, rotations stay under `8deg`, and ambient translations stay under `12px`. Never flash, shake rapidly, or animate layout properties. The header motion control pauses ambient loops and suppresses one-shot movement. `prefers-reduced-motion: reduce` disables decorative animation and smooth scrolling while preserving immediate state changes.

## 8. Component anatomy and states

### Buttons

Every button has a `3px` ink border, at least a `44px` target, and a hard shadow. Primary uses grape with paper text; secondary uses lime with ink text; ghost uses paper with ink text. Hover lifts by `2px`; active presses into the shadow; disabled uses reduced opacity and no pointer response. Focus is a `4px` outline with `4px` offset, switching to lime on dark surfaces.

### Swatches

Each swatch is a native button with its name, hex value, and copy action visible. Copy success is announced through a polite live region. If clipboard access is unavailable, the visible hex value remains selectable and the page explains the failure.

### Workshop tabs

The age-group selector uses the ARIA tabs pattern with roving tab index, arrow-key navigation, Home/End support, and labelled tabpanels. Save buttons expose `aria-pressed` and a text change rather than color alone.

### Badge form

The invention-name field has a persistent label, helper text, `maxlength="24"`, and an inline error linked with `aria-describedby`. Submission is local only. Invalid input receives `aria-invalid="true"` and focus; valid input updates the badge with `textContent` and announces success. Color choices are native radio inputs.

### Motion demo

Three pressed-state buttons choose Nudge, Pop, or Drift. The demo runs once on activation and includes a text description. With reduced motion, the selected state remains visible without movement.

## 9. Accessibility requirements

- Maintain the contrast pairings in the color table.
- Preserve a visible focus indicator on every surface.
- Use semantic landmarks, one `h1`, ordered headings, and descriptive accessible names.
- Keep all interactive targets at least `44px` tall.
- Do not convey success, error, selection, or status through color alone.
- Support keyboard operation for tabs, buttons, radios, copy controls, and motion controls.
- Respect reduced motion and provide an explicit pause control.
- Keep body copy within a comfortable measure and avoid justified text.

## 10. Voice and content

Ruckus Lab copy is inviting, specific, and lightly mischievous. Use short imperatives such as “Make room for messy ideas” and “Give it a spin.” Encourage experimentation without suggesting that a workshop is effortless or that every idea must be polished. All brands, people, workshop names, and claims in the specimen are fictional.

## 11. Token-to-code mapping

`tokens.json` is the canonical DTCG source. CSS custom properties in `styles.css` mirror every color and the major type, spacing, radius, border, shadow, and motion values. Composite typography and transition tokens document the intended combinations even when CSS expresses them as individual declarations.

## 12. Acceptance checklist

- The page works as static HTML/CSS/JS with no dependencies, external assets, or network requests.
- Palette, typography, shape, motion, and component specimens are all present.
- The hero, badge form, swatches, tabs, save states, and motion demo remain keyboard accessible.
- Layouts are checked at `1440`, `768`, and `390px` without horizontal page overflow.
- JavaScript passes `node --check`; token structure and color documentation are validated.
- The repository screenshot workflow generates `preview.webp` at `1440×900`; the preview is not hand-cropped.
