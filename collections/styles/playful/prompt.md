# Build prompt — Ruckus Lab Playful Workshop System

Create an original static design-style specimen named **Playful** for a fictional creative-workshop studio called **Ruckus Lab**. The result must be a complete, joyful design language for playful learning products, not a single card or landing-page clone.

## Technical constraints

- Use only semantic HTML, CSS, and vanilla JavaScript.
- Add no dependencies, package files, external assets, web fonts, analytics, or network requests.
- Keep all assets inline or CSS-generated and use relative local paths.
- Support 1440, 768, and 390 pixel widths without horizontal page overflow.
- Respect `prefers-reduced-motion` and provide a keyboard-accessible motion pause control.

## Visual direction

Build a tactile color-block workshop aesthetic with oversized uppercase system type, thick `3px` ink outlines, chunky radii, hard offset shadows, flat colors, and gently kinetic geometric shapes. The page should feel energetic and high-craft while remaining readable and usable.

Use exactly this palette:

- Ink `#24213B`
- Paper `#FFF8E9`
- Canvas `#F1EBDD`
- Lime `#D9F45B`
- Coral `#FF705C`
- Sky `#67CBE8`
- Grape `#5B3BE3`
- Pink `#FFA6C9`
- Sun `#FFD34E`
- Muted `#625E76`
- Green `#25745A`
- Red `#A53445`

Use ink text on paper, canvas, lime, coral, sky, pink, and sun. Use paper text on ink, grape, green, and red. Do not use gradients or blurred glass effects.

## Required specimen sections

1. **Hero:** a short kinetic manifesto, clear calls to action, and an interactive shape composition that responds to a “give it a spin” button. Include fictional workshop branding.
2. **Palette:** all twelve colors as copyable swatches with names and hex values, plus safe pairing examples.
3. **Typography:** demonstrate display, heading, body, small, and monospace label roles with scale and usage notes.
4. **Shape and rhythm:** demonstrate `0px`, `12px`, `24px`, and `999px` radii; `3px` borders; `6px` and `10px` hard shadows; an 8px spacing scale; and a twelve-column desktop grid.
5. **Motion:** document and demonstrate Nudge (`160ms`), Pop (`280ms`), Reveal (`520ms`), and ambient drift (`8s`) with named easing curves and movement limits.
6. **Components:** show primary, secondary, ghost, and disabled button states; an age-group workshop tab set with keyboard navigation; save-state buttons; and a local-only invention badge form with color radios and inline validation.
7. **Footer:** a bold closing invitation and a compact colophon.

## Interaction requirements

- Swatches copy their hex value with a clipboard API fallback and announce the result politely.
- Tabs implement roving tab index, Left/Right arrows, Home/End, `aria-selected`, and labelled tabpanels.
- Save buttons expose `aria-pressed` and update their visible label.
- The badge form accepts up to 24 characters, never transmits data, links helper/error text with `aria-describedby`, sets `aria-invalid` on failure, updates the preview with `textContent`, and announces success.
- Motion demo buttons use `aria-pressed`; activating one runs a one-shot transform demonstration.
- The motion toggle pauses decorative loops and suppresses one-shot movement. System reduced-motion preferences disable animation and smooth scrolling.

## Documentation and tokens

Create a substantive original `DESIGN.md` covering concept, principles, the exact palette and contrast pairings, typography, shape, layout, motion grammar, component anatomy, accessibility, voice, token mapping, and acceptance criteria. Every color token value must appear in `DESIGN.md`.

Create valid DTCG-shaped `tokens.json` with standard `$type`, `$value`, and `$description` keys only. Color leaves must be objects such as `{ "$value": "#24213B" }`, and the color group must declare `"$type": "color"`. Include font, typography, spacing, grid, border, radius, shadow, motion, and breakpoint tokens.

Create `meta.json` for type `styles`, slug/style `playful`, source `original`, MIT license, entry `index.html`, preview `preview.webp`, and model `DeepSeek Harness:Step 5`. Add a concise README with positioning, structure, local run, assets/fonts, limitations, and build history.

## Acceptance criteria

- All copy and brands are fictional and original.
- The item reads as a full design language rather than a reference-site imitation.
- Every control works with a keyboard and has a visible focus state.
- Status, validation, and selection are communicated with text and semantics, not color alone.
- JavaScript passes `node --check`.
- Tokens parse as JSON, use only standard DTCG keys, and document every color in `DESIGN.md`.
- No `preview.webp` is hand-created; the repository screenshot workflow generates the 1440×900 preview.
