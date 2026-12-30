# Build Prompt — Aurora Polar Material System

Create an original static Vibe Kit style item named **Aurora**, a complete polar-light material system for fictional scientific interfaces. This is not a shader background: it is a tokenized design language demonstrated through a working observatory-style specimen.

## Deliverables

Create only the item directory with:

- `meta.json` following the repository template schema, with `$schema` set to `../../../schema/template.schema.json`, type `styles`, slug and style `aurora`, source `original`, license `MIT`, entry `index.html`, preview `preview.webp`, and models `["DeepSeek Harness:Step 5"]`.
- `README.md`, `prompt.md`, and a substantive original `DESIGN.md`.
- Valid DTCG-shaped `tokens.json` with color leaves as `{ "$value": ... }`, color groups marked `"$type": "color"`, and only standard `$type`, `$value`, `$description`, `$extensions`, and `$deprecated` keys.
- `index.html`, `styles.css`, and `script.js` as a dependency-free static specimen.
- A repository-generated `preview.webp`; do not hand-create or crop it.

Do not modify shared files, README counts, package files, schemas, scripts, or workflows. Do not commit.

## Visual Direction

Use deep polar-night grounds, ice-cool reading tones, and restrained cyan, green, violet, and rose signals. Pair an editorial system serif with a system grotesque and a monospaced instrument voice. Create atmosphere with layered CSS gradients, blur, opacity, and slow transforms—never WebGL, shaders, external images, fonts, scripts, or network requests.

The specimen brand, stations, telemetry, and all copy must be fictional and original. Aim for a breathtaking but calm scientific instrument: expressive data tooling, not a generic neon landing page.

## Required Specimen Sections

1. **Animated hero:** large editorial statement, CSS aurora curtains, glass field monitor, accessible telemetry chart, and clear calls to action.
2. **Color spectrum:** swatches for every core color token, exact hex values, token names, and copy controls.
3. **Typography:** display, body, and mono samples plus a readable scale.
4. **Materials:** clear glass, frosted glass, and spectral veil samples over a shared aurora stage.
5. **Components:** buttons and states, status badges, keyboard-operable tabs, a switch, a labeled range control, scan feedback, and a responsive telemetry table.
6. **Motion and export:** motion recipes, a global pause control, reduced-motion behavior, and a copyable token excerpt.

## Documentation and Tokens

`DESIGN.md` must explain the concept, principles, exact color table, typography, spacing, grid, shape, elevation, material recipes, motion, components, accessibility, responsive behavior, and licensing. Every color token value must appear verbatim in `DESIGN.md`. Mirror tokens as CSS custom properties and use those variables throughout the stylesheet.

`README.md` must cover positioning, specimen structure, local run, assets and fonts, interaction and accessibility, known limits, and build history. Keep this prompt standalone and describe the final implementation rather than an earlier draft.

## Interaction and Accessibility

- Use semantic HTML, a skip link, explicit landmarks and headings, and a polite live region.
- Provide visible keyboard focus and minimum 44px touch targets.
- Implement tabs with roving tabindex and Left/Right/Home/End support.
- Implement the motion toggle with `aria-pressed`, initialize it from `prefers-reduced-motion`, and keep all content visible when paused.
- Provide Clipboard API copying with a local fallback that restores focus to the invoking control.
- Ensure the layout works at 1440px, 768px, and 390px without page-level horizontal overflow.
- Keep dense tables inside a contained scroll region on small screens.

## Acceptance Criteria

- All required files exist and no shared files are changed.
- `node --check script.js` passes.
- `tokens.json` parses, uses only allowed dollar keys, has valid color leaves, and every color value appears in `DESIGN.md`.
- No external requests, dependencies, WebGL, shaders, or unfilled placeholders.
- The page remains readable without JavaScript and with reduced motion.
- The repository build and validation pass once the root-generated preview is present.
