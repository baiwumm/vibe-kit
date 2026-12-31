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

The README must document the concept, controls, accessibility, local run and verification commands, files, asset provenance, limitations, and build history. Its `Build history` must record that the topic was proposed by the agent and selected by the maintainer (`topic proposed by the agent, selected by the maintainer`, accepted after review on 2026-12-31; 选题由 Agent 提案、维护者选定，brief 构建后按成品校准) and that `prompt.md` was regenerated from the final accepted implementation. This prompt must describe the final implementation and must not contain repository-relative links.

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
- Do not add a package, dependency, framework, or build output; never hand-create or hand-edit the preview image.

## Metadata and provenance

`meta.json` must set `"$schema": "../../../schema/template.schema.json"` and otherwise match these exact fields and values (including `title`, `description`, `tags`, `i18n.zh`, `stack`, and `models`):

```json
{
  "type": "motion",
  "slug": "selvedge-weave-loader",
  "title": "Selvedge Weave Loader",
  "description": "A tactile plain-weave loader for a fictional dye studio, where a shuttle builds an 18-pick swatch with pause, replay, and reduced-motion support.",
  "category": "loader",
  "style": "tactile",
  "tags": [
    "loader",
    "textile",
    "weaving",
    "progress",
    "tactile"
  ],
  "createdAt": "2026-12-31",
  "stack": [
    "html",
    "css",
    "javascript",
    "svg"
  ],
  "models": [
    "DeepSeek Harness:Step 5"
  ],
  "source": {
    "type": "original"
  },
  "license": "MIT",
  "entry": "index.html",
  "preview": "preview.webp",
  "i18n": {
    "zh": {
      "title": "Selvedge 织纹加载器",
      "description": "虚构染坊的触感平纹加载器：梭子往返织成 18 行色线样本，支持暂停、继续、重播与减少动态效果。"
    }
  }
}
```

The initial build model in `meta.models` stays `["DeepSeek Harness:Step 5"]`; later refinements must not append to it. `meta.models` uses canonical `host:model` display names as shown.

## Acceptance criteria

- The six required files exist and the metadata matches the contract above.
- On first load, one clock drives all row reveals, shuttle movement, progress, pick count, and status.
- The swatch completes at 18 picks and 100% without looping.
- Pause, Resume, and Replay work without duplicate animation loops or lost state.
- Reduced-motion users see the complete static swatch immediately and receive the completion status.
- Keyboard users can reach and operate every control with a visible focus indicator.
- The layout remains usable and overflow-free at 1440×900, 768×1024, and 390×844.
- The page makes no external requests and reports no console errors.
- `node --check app.js` succeeds and `npm run build -- --slug motion/selvedge-weave-loader` succeeds.
- - README `## Build history` must document the initial build (`DeepSeek Harness:Step 5`), the pre-acceptance self-review and cross-platform fixes, and final maintainer review. It must record `topic proposed by the agent, selected by the maintainer` (accepted after review on 2026-12-31; 选题由 Agent 提案、维护者选定，brief 构建后按成品校准) and state that `prompt.md` was regenerated from the final accepted implementation and acceptance criteria.
- - `meta.json`, `README.md`, and `prompt.md` must tell the same story (identical title, description, tags, style/category, models, and provenance).
- - `preview.webp` must be committed at 1440×900 (under 1 MB, target), captured by `npm run screenshot -- --slug motion/selvedge-weave-loader` from the built demo and never hand-drawn, hand-cropped, or hand-edited.
- - `npm run validate` and `npm test` pass, and `npm run build -- --slug motion/selvedge-weave-loader` followed by `npm run screenshot -- --slug motion/selvedge-weave-loader --check --verify-preview` confirms the committed preview matches a fresh render at 1440/768/390 with zero page errors, console errors, failed resources, external requests, or horizontal overflow.
