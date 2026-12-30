# Build Fluid View Transition

Create an original static motion item for Vibe Kit titled **Fluid View Transition**. The finished
piece is **Nivalis Field Archive**, a fictional aerial-research archive where six survey plates
expand into detailed field studies through one shared-element motion system.

Deliver `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, `prompt.md`, and a
pipeline-generated `preview.webp`. The item must be dependency-free and self-contained.

## Required metadata

Use these exact catalog facts in `meta.json`:

```json
{
  "$schema": "../../../schema/template.schema.json",
  "type": "motion",
  "slug": "fluid-view-transition",
  "title": "Fluid View Transition",
  "description": "An aerial research archive where selected plates expand into detailed field studies through one shared-element motion system.",
  "tags": [
    "view-transition",
    "shared-element",
    "gallery",
    "spatial",
    "interaction",
    "aurora"
  ],
  "i18n": {
    "zh": {
      "title": "流体视图转场",
      "description": "原创航拍研究档案：选中的图版通过共享元素动效展开为详细研究页面，支持原生转场与 FLIP 回退。"
    }
  },
  "createdAt": "2026-12-30",
  "stack": [
    "html",
    "css",
    "javascript"
  ],
  "style": "aurora",
  "category": "transition",
  "models": [
    "DeepSeek Harness:Step 5"
  ],
  "source": {
    "type": "original"
  },
  "license": "MIT",
  "entry": "index.html",
  "preview": "preview.webp"
}
```

The relative `$schema` value above is required for the repository copy; when this brief is used
outside the repository, its canonical standalone URL is
`https://raw.githubusercontent.com/baiwumm/vibe-kit/main/schema/template.schema.json`.

The preview is generated from the final page at 1440×900 by the repository preview pipeline; do
not hand-crop or substitute another image.

## Concept and visual system

Build a dark, luminous editorial archive rather than a generic card gallery. Use a near-black blue
ground (`#070b12`), layered panel blues, mint (`#b9f5d7`), cyan, violet (`#a99cff`), and restrained
warm accents from the artwork. Combine:

- Soft blurred aurora veils behind the interface and a fine 80 px grid that fades toward the top.
- A large serif headline with a mint-to-violet gradient on the emphasized words.
- Compact monospaced labels, coordinates, status text, and keyboard hints.
- Thin low-contrast rules, rounded media cards, subtle shadows, and a focused mint focus ring.
- Local system serif, sans-serif, and monospace font stacks only.

All branding, copy, survey metadata, and artwork must be original and fictional. Create six distinct
inline SVG plates with unique gradient/pattern IDs and their own compositions:

1. **Tidal Weave** — Serein Delta, hydrology, glacial mint and tidal teal; braided marsh channels.
2. **Cinder Rings** — Orra Caldera, geomorphology, ember coral and basalt; concentric thermal rings.
3. **Salt Memory** — Serein Basin, sediment, halite violet and ice blue; fractured mineral polygons.
4. **Canopy Signal** — Veyr Woodland, ecology, fern green and electric lime; overlapping canopy crowns.
5. **Blue Hour Delta** — Ilyr Estuary, coastal, hour blue and ion violet; low-light river branches.
6. **Ember Fields** — Calder Plain, land use, harvest gold and dusk rose; agricultural patchwork.

Each card carries fictional coordinates, capture time, altitude, sensor, palette, category,
description, and research note. Do not use external images or geographic data.

## Interface structure

- A compact header with an original Nivalis mark, the collection label
  `Spatial studies / Vol. 04`, and a motion-mode chip.
- An introduction with the headline `Ground truth, in motion.`, a short research-oriented paragraph,
  and **Open selected study / Return to grid** plus **Replay expansion** buttons.
- An archive toolbar showing `06 studies`, the active duration (`640 ms` or `Instant`), and the
  shared-media/active-plate status.
- A six-card plate index. The first plate is selected by default.
- A detail view with the expanded artwork, study index, category, title, description, region,
  coordinates, capture time, altitude, sensor, palette, and research note.
- A detail close button, keyboard-shortcut legend, page footer, polite screen-reader live region,
  and a no-JavaScript message.

Populate the detail view from the selected card's data. Clone the selected inline SVG into the
detail artwork container and remap every internal ID and `url(#…)` reference so the cloned gradients
and patterns cannot collide with the grid artwork.

## Motion implementation

Use one state controller for both directions and one 640 ms expressive ease:
`cubic-bezier(0.22, 1, 0.36, 1)`.

### Native View Transition path

When `document.startViewTransition()` is available and reduced motion is not requested:

1. Measure the visible source media rectangle.
2. Assign a unique `view-transition-name` of the form `nivalis-<shot-slug>` to only the selected
   card media while the grid is visible, or only the detail media while the detail view is visible.
3. Swap the grid/detail visibility and populate the detail inside the native update callback.
4. Move the same shared name to the incoming media before its snapshot is captured.
5. Reverse the naming and view swap when returning to the grid.

Style the shared group to morph position and size for 640 ms. Keep the root crossfade shorter at
300 ms and use normal blend modes. Never assign the active shared name to two rendered elements at
once, and never run the native and fallback paths together. If starting the native transition throws,
continue through the fallback path.

### FLIP fallback

When the native API is unavailable or fails:

1. Measure the outgoing media rectangle before changing views.
2. Render the destination view and populate its content.
3. Measure the destination media rectangle.
4. Animate the destination media from the outgoing rectangle to its natural rectangle with
   translate/scale and opacity from 0.72 to 1 over 640 ms.
5. Fade and translate the incoming non-media content by 12 px over 430 ms with a 70 ms delay.
6. Clean up temporary `will-change` styling when the animation settles.

If animation APIs are unavailable, complete the view change immediately and keep the interface
usable.

### Replay and busy state

- Replay from the grid opens the selected study.
- Replay from detail briefly returns to the grid, then reopens the same study.
- Disable or guard the toggle, replay, and plate controls while a transition or replay is active.
- Replay must retain the selected plate and finish with focus in the detail view.

### Reduced motion

When `prefers-reduced-motion: reduce` matches, swap views instantly while preserving content,
selection, focus, replay semantics, and status feedback. Show `Reduced motion` in the mode chip and
`Instant` in the duration readout. Listen for preference changes; if the preference changes during
a transition, skip the native transition or cancel active fallback animations safely and finish in
the new mode. CSS must also suppress transitions, animations, and smooth scrolling under reduced
motion.

## Controls, keyboard, touch, and accessibility

- Use native buttons for every card and control. Cards expose `aria-controls="detail-view"` and
  accurate `aria-expanded` state.
- Implement a roving tab stop: only the selected card has `tabindex="0"`.
- Arrow keys move selection and focus using the current responsive grid column count. `Home` and
  `End` jump to the first and last plates. `Enter` and `Space` open the focused card through native
  button behavior.
- `Esc` returns to the grid. `R` replays without modifier keys and ignores key repeat.
- Touch users activate cards and controls with standard taps; no interaction may depend on hover.
- Opening a study moves focus to the detail heading. Closing restores focus to the selected card.
  Bring the archive panel into view when it is outside the upper part of the viewport, using smooth
  scrolling only when motion is allowed.
- A polite atomic live region announces opened/returned/replayed studies and reduced-motion changes.
- Provide visible focus indicators, descriptive labels, sufficient contrast, and semantic headings,
  regions, lists, and buttons.

## Responsive behavior

- Above 860 px: three-column plate grid, two-column introduction, and side-by-side detail media/copy.
- At 860 px and below: hide the collection label, stack the introduction while keeping its copy and
  controls side by side where space allows, use a two-column plate grid with 2:1 card media, and
  stack the detail view with 16:9 detail media.
- At 640 px and below: use 16 px shell padding, a single-column introduction and plate grid, compact
  controls, 4:3 detail media, a stacked footer, and a shortened shortcut legend.
- Support a minimum viewport width of 320 px and prevent horizontal overflow at 1440, 768, and 390 px.

## Technical constraints

- Static HTML, CSS, and JavaScript only; no package files, dependencies, external assets, web fonts,
  network requests, analytics, tracking, API keys, or personal data.
- Use relative local references to `./styles.css` and `./script.js`.
- Keep all artwork inline and original. Do not copy third-party prompts, source, or assets.
- Use transform and opacity for the FLIP media/content animation; let native View Transitions own
  their snapshot animation.
- Keep the deliverable self-contained and do not edit shared repository files.

## Acceptance criteria

- `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, `prompt.md`, and the generated
  1440×900 `preview.webp` exist, and `meta.json` validates with the exact required facts above.
- Six original inline SVG plates render with distinct compositions and no external resources.
- The first plate is selected initially, and selecting any plate opens its complete fictional study.
- Native View Transitions morph the single named media element in both directions when supported;
  the FLIP fallback works when the API is unavailable or throws, without overlapping animations.
- Toggle, close, replay, arrow keys, `Home`, `End`, `Enter`, `Space`, `Esc`, `R`, and touch activation
  all work as described.
- Focus moves logically, busy controls are guarded, and the live region announces view/replay state.
- Reduced motion at load or changed mid-transition produces an immediate, fully usable result with
  no lingering animation.
- Layouts have no horizontal overflow at 1440, 768, or 390 px, and the responsive grid/detail changes
  match the breakpoints above.
- The page has no console errors, failed resources, or external requests.
- `node --check script.js` exits successfully.
- `prompt.md` remains standalone, with no repository-relative links, temporary-file references, or
  third-party prompt/source/assets.
