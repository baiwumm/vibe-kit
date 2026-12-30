# Build Fluid View Transition

Create an original static motion item for Vibe Kit: `collections/motion/fluid-view-transition/`.

## Concept

Build **Nivalis Field Archive**, a fictional aerial-photo archive for visual researchers. The interface presents six original abstract aerial survey plates in a grid. Selecting a plate expands its artwork into a detailed field-study view while preserving the selected media as the shared visual element.

This is a spatial card-to-detail transition, not a typographic line reveal. Keep the motion focused on one mechanism used in both directions.

## Required metadata

Create `meta.json` with:

- `$schema`: `../../../schema/template.schema.json`
- `type`: `motion`
- `slug`: `fluid-view-transition`
- `title`: `Fluid View Transition`
- `category`: `transition`
- `style`: `aurora`
- `source.type`: `original`
- `models`: `["DeepSeek Harness:Step 5"]`
- `license`: `MIT`
- `entry`: `index.html`
- `preview`: `preview.webp`
- A concise original description, relevant kebab-case tags, `createdAt`, and the `html`, `css`, `javascript` stack values.

Do not create `preview.webp`; the repository preview pipeline generates it.

## Visual direction

Use a dark aurora palette: near-black blue ground, luminous mint, cyan, violet, and restrained warm accents. Combine a fine editorial grid, compact monospaced metadata, a large serif headline, and softly luminous media panels. All branding and copy must be fictional and original.

Create six distinct aerial abstracts as inline SVG or CSS artwork. Suggested studies include a tidal marsh, volcanic rings, salt polygons, canopy patterns, a river delta, and agricultural patchwork. Each plate needs its own composition and palette, not a recolored copy.

## Interface

Include:

- A compact archive header with original brand mark, collection label, and motion-mode status.
- An introductory headline and short research-oriented description.
- Primary **Open selected study / Return to grid** and **Replay expansion** controls.
- A six-card responsive grid with plate number, title, region, and an original aerial artwork.
- A detail view containing the expanded artwork, study number, title, description, fictional capture metadata, palette/sensor information, and a short research note.
- A close control in the detail view and a concise keyboard-shortcut legend.
- A screen-reader-only polite live region.

The initial view is the grid. The first plate is selected by default.

## Motion behavior

Implement one 640 ms spatial transition with a consistent expressive ease.

### Native path

When `document.startViewTransition` is available and reduced motion is not requested:

1. Assign a unique `view-transition-name` to the active card media before capture.
2. Swap the grid and detail views inside the native update callback.
3. Move the same shared name to the detail media before the incoming snapshot.
4. Reverse the naming and view swap when returning to the grid.

Style the shared group to morph position and size while the root crossfades. Do not apply duplicate shared names to simultaneously rendered elements.

### FLIP fallback

When the API is unavailable:

1. Measure the outgoing media rectangle.
2. Swap views and populate the detail content from the selected card.
3. Measure the incoming media rectangle.
4. Animate the incoming media from the old rectangle to its natural rectangle using transform and opacity.
5. Fade/translate the incoming non-media content.

Do not run native and fallback animation at the same time.

### Reduced motion

When `prefers-reduced-motion: reduce` matches, switch views instantly while preserving content, focus, replay, and status behavior. Listen for preference changes and cancel any in-flight animation safely.

## Controls and accessibility

- Cards are native buttons with `aria-controls="detail-view"` and accurate `aria-expanded` state.
- Arrow keys move focus through the grid using the current responsive column count; `Home` and `End` jump to the endpoints.
- `Enter` and `Space` open the focused card.
- `Esc` closes the detail view.
- `R` triggers replay without modifier keys.
- Opening a study focuses its heading; closing restores focus to the selected card.
- Replay from the grid opens the selected study. Replay from detail briefly returns to the grid and then reopens the same study.
- Disable or guard controls during an active transition to avoid conflicting state changes.
- Provide visible keyboard focus and sufficient contrast.

## Responsive behavior

- At 1440 px, show a three-column grid with the full interface comfortably in view.
- At 768 px, use a two-column grid and stack the detail layout.
- At 390 px, use a single-column grid, compact controls, and a stacked detail view.
- Prevent horizontal overflow at all three widths.

## Technical constraints

- Static HTML, CSS, and JavaScript only.
- No dependencies, package files, external assets, fonts, network requests, analytics, or tracking.
- Keep all changes inside `collections/motion/fluid-view-transition/`.
- Do not edit shared repository files, README counts, package files, or commit history.
- Use relative local asset paths.
- Keep animation work to transform and opacity; avoid layout reads inside animation frames.

## Acceptance criteria

- All six required files exist and `meta.json` validates against the repository schema.
- Six original aerial plates render without external assets.
- Grid-to-detail and detail-to-grid transitions work through the native API when available and through FLIP otherwise.
- Toggle, close, replay, arrow navigation, `Enter`, `Space`, `Esc`, and `R` work as described.
- Focus moves logically and the live region announces state changes.
- Reduced motion produces an immediate, fully usable view change.
- Layouts have no horizontal overflow at 1440, 768, or 390 px.
- `node --check script.js` exits successfully.
- `prompt.md` remains standalone and describes this final implementation.
