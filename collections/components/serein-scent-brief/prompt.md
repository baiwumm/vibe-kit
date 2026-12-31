# Build brief — serein-scent-brief

## What to build

Create an original, dependency-free component demo for **Serein**, a fictional independent perfumery. The item is a three-step personal scent brief that feels like a quiet atelier worksheet: warm paper, botanical line work, restrained moss and clay accents, editorial serif type, and a live glass-bottle preview.

## Audience and use case

Design for a visitor preparing a bespoke fragrance consultation. The same pattern should be reusable for high-touch creative briefs, appointment intake, or other forms where a personal live result matters more than dense data entry.

## Visual direction

- Palette: warm paper `#e9e4da`, panel `#f3efe6`, ink `#282b23`, moss `#5c654d`, clay `#80543d`, muted text `#5b6052`, muted line `#c9c3b6`.
- Typography: local serif stack for display and formula names; system sans for UI; monospace for indices and metadata.
- Layout: a two-column studio at desktop width, with the form on the left and the live formula on the right; stack to one column below 940px.
- Surface language: fine borders, paper grain, circular orbit lines, a translucent SVG bottle, and a small accord pyramid card.
- Motion: gentle step transitions, bottle float, hover lift, and range-bar interpolation. Respect `prefers-reduced-motion`.

## Structure

1. **Memory** — choose Tidal morning, After-hours library, or Orchard at dusk; optionally name the memory.
2. **Accord** — adjust top, heart, and base weights; the displayed percentages always total 100%.
3. **Signature** — name the formula and optionally leave a note for the perfumer.
4. **Live preview** — bottle label, memory caption, note names, balance label, and accord pyramid update with the form.
5. **Receipt** — submission seals the brief, generates a reference, stores one local record, and offers a restart.

## Data and interaction rules

- Initial weights are 30 / 45 / 25. Normalize weights for display with non-negative largest-remainder rounding so the result always totals 100%; if all are zero, show 0% and `SILENT`.
- Memory selection swaps the note palette and formula code:
  - Tidal morning: Bergamot / Fig leaf / Driftwood, `TID`.
  - After-hours library: Pink pepper / Paper / Vetiver, `BIB`.
  - Orchard at dusk: Green mandarin / Fig leaf / Oakmoss, `VER`.
- Formula name is required and must contain at least two characters. Other text fields are optional and length-limited.
- Completed steps remain reachable from the progress navigation until submission; future steps stay disabled, and all progress navigation locks after a successful submit until reset.
- Enter in a text input advances steps one and two. Step three submits the form.
- The optional perfumer note uses a fixed-height field so it cannot cover the primary action.
- Reset uses a two-click confirmation and clears the saved local record. The brand link only returns to the top and never arms or triggers reset.

## Constraints

- Static `index.html`, `styles.css`, and `app.js` only; no package, framework, external font, image, script, analytics, or network request.
- Use original inline SVG for the bottle, icons, and marks.
- Keep all copy fictional and original.
- Support 1440px desktop, 768px tablet, and 390px mobile layouts.

## Acceptance checks

- The initial screen shows the memory step and a fully populated live formula preview.
- Changing memory updates the bottle caption, note names, formula code, and descriptive text.
- Moving any slider updates its normalized percentage, pyramid bar, output, and accessible value text.
- Normalized percentages are never negative and always sum to 100% when any weight is non-zero.
- Continue/back and completed-step navigation preserve all entered values.
- Submitting without a valid formula name reveals an inline error and focuses the field.
- A valid submission shows a reference, formula, accord summary, and sealed preview state.
- A valid submission locks progress navigation so the success view cannot be mixed with a form step.
- Reset requires confirmation, restores defaults, and removes the local record.
- Small text and placeholder colors meet WCAG AA contrast on their surfaces.
- No console errors, external requests, horizontal overflow, or unreachable keyboard controls.
- The generated preview is 1440×900 and the full repository validation/build/test suite passes.
