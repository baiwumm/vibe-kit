# Selvedge Weave Loader — implementation brief

Build a complete static HTML/CSS/JavaScript motion item named **Selvedge Weave Loader** for a fictional small-batch textile studio, Selvedge Dye Works. The loader should feel like a real palette-proofing bench: deep spruce surfaces, unbleached flax warp, madder red, weld yellow, indigo blue, a restrained serif studio wordmark, and quiet humanist interface type.

## Required delivery

Create these files in the item folder:

- `meta.json`
- `README.md`
- `prompt.md`
- `index.html`
- `styles.css`
- `app.js`

The metadata must use `$schema` set to `../../../schema/template.schema.json`, type `motion`, slug `selvedge-weave-loader`, category `loader`, style `tactile`, creation date `2026-12-31`, stack `["html", "css", "javascript", "svg"]`, models `["DeepSeek Harness:Step 5"]`, original source, MIT license, entry `index.html`, and preview `preview.webp`. Include concise kebab-case tags and faithful Chinese title and description copy under `i18n.zh`.

The README must document the concept, controls, accessibility, local run and verification commands, files, asset provenance, limitations, and build history. Its build history must state that the topic was proposed by the agent, selected through the requester’s explicit unattended batch authorization, and still awaits human visual acceptance. This prompt must describe the final implementation and must not contain repository-relative links.

## Visual structure

Use a full-viewport workbench composition with a compact top bar, a large loom panel, and a narrow proof card. The top bar contains an original inline-SVG loom mark, the fictional studio name, sample metadata, and a visible status chip.

The loom panel contains a responsive inline SVG with a dark bench surface, subtle grid, 24 flax warp threads, 18 weft rows, fringe, a measurement rule, and a wooden shuttle. The weft rows use four thread colors in a fixed repeat. Each row includes a static warp-cross pattern so the cloth reads as plain weave rather than stacked bars.

The proof card contains a semantic progress element, large percentage output, completed-pick count, current phase, sample facts, a four-color dye lot, Pause/Resume and Replay buttons, and a short explanatory note. Include a skip link and a visually hidden polite live region.

## Motion and interaction

Implement one shared `requestAnimationFrame` timeline of approximately 1.5 seconds:

1. Begin with the warp prepared and the shuttle hidden.
2. Reveal each of the 18 weft rows in sequence with a transform scale from the alternating selvedge.
3. Move the shuttle along the active row in the matching direction.
4. Update the native progress value and visible percentage only when the integer changes.
5. Update the completed-pick count and visible phase.
6. Stop at 100%, hide the shuttle, show the finished swatch, and announce completion.

Pause must cancel the active frame without losing elapsed progress. Resume must continue from that point. Replay must cancel any existing frame, reset the swatch, and start again. If the document becomes hidden while running, pause the demo.

When `prefers-reduced-motion` is enabled, bypass the clock and render all 18 rows, 100% progress, and the completion status immediately. Disable the Pause control in this mode. If the preference changes at runtime, cancel active motion and render the final state.

## Constraints

- Use only local `styles.css` and `app.js`; no external fonts, images, scripts, analytics, APIs, or network requests.
- Use relative asset paths suitable for a two-level subpath deployment.
- Keep all studio names, sample identifiers, and copy fictional and original.
- Use semantic HTML, native buttons, visible keyboard focus, and a polite live region for meaningful status changes.
- Animate transform and opacity only; do not read layout in the animation loop.
- Avoid horizontal overflow at 1440, 768, and 390 pixels and keep the 320px minimum usable.
- Do not add a package, dependency, framework, build output, or generated preview by hand.

## Acceptance criteria

- The six required files exist and the metadata matches the contract above.
- On first load, one clock drives all row reveals, shuttle movement, progress, pick count, and status.
- The swatch completes at 18 picks and 100% without looping.
- Pause, Resume, and Replay work without duplicate animation loops or lost state.
- Reduced-motion users see the complete static swatch immediately and receive the completion status.
- Keyboard users can reach and operate every control with a visible focus indicator.
- The layout remains usable and overflow-free at 1440×900, 768×1024, and 390×844.
- The page makes no external requests and reports no console errors.
- `node --check app.js` succeeds and the repository’s scoped build command succeeds.
