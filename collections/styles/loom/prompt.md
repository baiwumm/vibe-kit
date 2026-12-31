# Build brief — Loom Woven Structure Specimen and Token Package

Build an original static design-system specimen for planar weaving, delivered as HTML, CSS, and JavaScript with no dependencies, external assets, or network requests.

## Deliverables

Create `meta.json`, `README.md`, `prompt.md`, `DESIGN.md`, `tokens.json`, `index.html`, `styles.css`, and `app.js` for the `loom` style item. Do not hand-draw or hand-edit the preview image; it is captured from the built demo by the repository screenshot workflow (`npm run screenshot -- --slug styles/loom` at 1440×900) and committed as `preview.webp`.

`DESIGN.md` must be substantive and original, documenting every token color value, typography roles, spacing, shape, layout, component states, motion, accessibility, and token mapping. `tokens.json` must use DTCG-shaped leaves with `$value`, a color group with `$type: "color"`, and only standard token keys.

## Visual system

- Palette: ground `#E7E8DF`, ink `#202A38`, warp `#294C7E`, weft `#C14F42`, saffron `#E0B13E`, moss `#607356`.
- Display stack: `"Avenir Next", "Century Gothic", Futura, "Trebuchet MS", sans-serif`.
- Body stack: `"Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Numeric stack: `"Arial Narrow", "Liberation Sans Narrow", sans-serif`.
- Use flat matte surfaces, square selvedges, `2px` thread radii, `1px` fine lines, and `2px` structural borders.
- Use structural gradients only to describe thread direction. The interactive swatch must be built from real alternating over-under crossings.
- Desktop uses a two-column hero and composer; tablet and mobile collapse to a single reading column with no horizontal overflow.

## Specimen sections

1. Sticky header with section navigation and download links for `DESIGN.md` and `tokens.json`.
2. Hero with a large geometric statement and an original woven field.
3. Six copyable palette swatches with polite live-region feedback and a clipboard fallback.
4. Display, heading, body, and numeric type-scale rows.
5. Interactive swatch composer (`#weave-preview`, `#weave-grid`) with 14 warp threads, three warp dyes (`warp` Indigo `#294C7E`, `ink` Ink `#202A38`, `moss` Moss `#607356`), three weft dyes (`weft` Madder `#C14F42`, `saffron` Saffron `#E0B13E`, `moss` Moss `#607356`), a density range clamped to 6–16 weft bands (default 10), a `Show crossing guides` checkbox (`#show-guides`, toggling `.show-guides`), a `Weave a row` button (`#weave-row`), and three presets: `Indigo current` (`warp`/`weft`/10), `Madder strike` (`ink`/`weft`/14), and `Moss border` (`moss`/`saffron`/8).
6. Content-band list demonstrating selvedge-based structure instead of floating cards.
7. Woven controls: action states, local-only text field, switch, and selection state.
8. One-shot shuttle motion demonstration where pressing `Run shuttle pass` (`#motion-run`) sends the shuttle across the warp (`is-weaving` → `shuttle-travel` animation → `is-complete`) while the new weft band scales into place (`is-settling` → `band-settle` animation → `is-settled`), ending with the status `Pass complete. The band has settled.`; starting under reduced motion or switching to reduced motion mid-pass calls `showMotionSettled` to clear `is-weaving`/`is-settling`, apply `is-complete`/`is-settled` immediately, and announce `Reduced motion: the completed pass is shown without travel.`

## Interaction and accessibility requirements

- Use native buttons, links, radio groups, range input, text input, and checkbox input.
- Keep every target at least `44px` tall and expose a visible `:focus-visible` state.
- Label all controls and announce composer, preset, copy, and motion results through polite live regions.
- Hide decorative warp/weft crossing marks and the shuttle from assistive technology (`aria-hidden="true"`).
- Reflect `warp`, `weft`, and `density` in URL query parameters via `history.replaceState` wrapped in `try/catch` so `file://` openings and invalid query values fall back cleanly without breaking controls.
- Composer state announcements through `#weave-status` (`role="status"`): `<warp> warp and <weft> weft selected.` on dye change, `<density> weft bands set.` on density change, `<preset label> preset applied.` on preset click (with `aria-pressed="true"` only on the chosen preset). `Weave a row` restarts `is-weaving` on the composer shuttle (removed on `shuttle-pass` `animationend`) and announces `Shuttle crossing the warp…` → `Row settled. The new band is interlaced.` (or `Row woven. Reduced motion skipped the shuttle travel.` under reduced motion). Swatch copy announces `Copied <hex>` or `Copy unavailable. Select <hex> manually.` in the visible toast.
- Give `#weave-grid` an accessible `aria-label` of `Fourteen <warp> warp threads crossed by <density> <weft> weft bands`.
- Animate transform and opacity only; never animate layout properties.
- Disable travel and smooth scrolling under `prefers-reduced-motion: reduce` while preserving final states and text feedback.
- Use one `h1`, ordered headings, semantic landmarks, a skip link, and `scroll-margin-top` for anchored sections.
- Do not perform per-frame layout reads or make network requests.

## Metadata and provenance

`meta.json` must set `"$schema": "../../../schema/template.schema.json"` and otherwise match these exact fields and values (including `title`, `description`, `tags`, `i18n.zh`, `stack`, and `models`):

```json
{
  "type": "styles",
  "slug": "loom",
  "title": "Loom — Woven Structure Design System",
  "description": "An original static design-system specimen for planar weaving, with interlaced bands, dye palettes, an accessible swatch composer, and exportable tokens.",
  "i18n": {
    "zh": {
      "title": "织构 — 交织结构设计系统",
      "description": "原创静态设计系统样板：以交织带、染料色谱、可访问织物编排器和可导出令牌呈现平面编织结构。"
    }
  },
  "style": "loom",
  "tags": [
    "loom",
    "weaving",
    "pattern",
    "typography",
    "design-system",
    "tokens"
  ],
  "createdAt": "2026-12-31",
  "stack": [
    "html",
    "css",
    "javascript",
    "design-tokens"
  ],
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

The initial build model in `meta.models` stays `["DeepSeek Harness:Step 5"]`; later refinements must not append to it. `meta.models` uses canonical `host:model` display names as shown.

## Acceptance criteria

- All required source and documentation files exist and `meta.json` matches the Metadata and provenance section above (type `styles`, slug/style `loom`, no `category` key, `style` `loom`, original source, MIT license, `models` `["DeepSeek Harness:Step 5"]`).
- The specimen demonstrates palette, typography, composer, bands, controls, and motion as one coherent system.
- Keyboard users can change dyes and density, apply presets, toggle guides, copy swatches, and run motion.
- The page remains readable and overflow-free at `1440`, `768`, and `390px`.
- JavaScript passes syntax checking; JSON parses; DTCG tokens validate; every token color appears verbatim in `DESIGN.md`.
- - README `## Build history` must document the initial build (`DeepSeek Harness:Step 5`), the pre-acceptance self-review and cross-platform fixes, and final maintainer review. It must record `topic proposed by the agent, selected by the maintainer` (accepted after review on 2026-12-31; 选题由 Agent 提案、维护者选定，brief 构建后按成品校准) and state that `prompt.md` was regenerated from the final accepted implementation and acceptance criteria.
- - `meta.json`, `README.md`, and `prompt.md` must tell the same story (identical title, description, tags, style/category, models, and provenance).
- - `preview.webp` must be committed at 1440×900 (under 1 MB, target), captured by `npm run screenshot -- --slug styles/loom` from the built demo and never hand-drawn, hand-cropped, or hand-edited.
- - `npm run validate` and `npm test` pass, and `npm run build -- --slug styles/loom` followed by `npm run screenshot -- --slug styles/loom --check --verify-preview` confirms the committed preview matches a fresh render at 1440/768/390 with zero page errors, console errors, failed resources, external requests, or horizontal overflow.
