# Build brief — Patchbay Signal Routing Specimen and Token Package

Build an original static design-system specimen for modular signal routing, delivered as HTML, CSS, and JavaScript with no runtime dependencies, external assets, or external network requests (typefaces are self-hosted locally in `fonts/`).

## Deliverables

Create `meta.json`, `README.md`, `prompt.md`, `DESIGN.md`, `CREDITS.md`, `tokens.json`, `index.html`, `styles.css`, `app.js`, and a self-contained `fonts/` directory (with `.woff2` files and OFL license texts) for the `patchbay` style item. Do not hand-draw or hand-edit the preview image; it is captured from the built demo by the repository screenshot workflow (`npm run screenshot -- --slug styles/patchbay` at 1440×900) and committed as `preview.webp`.

`DESIGN.md` must be substantive and original, documenting every token color value, typography roles, spacing, shape, layout, component states, motion, accessibility, and token mapping. `tokens.json` must use DTCG-shaped leaves with `$value`, a color group with `$type: "color"`, and only standard token keys.

## Visual system

- Palette: rack `#1D2025`, panel `#D5D1C5`, chalk `#F7F3E9`, live `#C64232`, return `#1E776E`, brass `#C59A45`.
- Self-hosted OFL fonts in `fonts/` loaded via `@font-face` with `font-display: block` and relative `./fonts/` URLs (no external font requests), preloading the two variable font files (`archivo-latin-standard-normal.woff2` and `inter-latin-wght-normal.woff2`).
- Display: Archivo Variable (`'Patchbay Display'`) with `font-stretch: 80%` for condensed silkscreen headings, falling back to `'Arial Narrow', sans-serif`.
- Body: Inter Variable (`'Patchbay Body'`) covering weights 400–600, falling back to `'Helvetica Neue', Arial, sans-serif`.
- Instrument: IBM Plex Mono (`'Patchbay Mono'`) in weights 400, 500, and 600 with latin + symbol subsets so arrows and math symbols also render from the bundled font.
- Use matte panels, `4px` panel radii, circular ports, `1px` and `2px` structure, a 24px routing grid, and no decorative gradients or glass effects.
- Desktop uses a two-column hero and routing layout; tablet and mobile collapse to a single reading column with no horizontal overflow.

## Specimen sections

1. Sticky header with section navigation and download links for `DESIGN.md` and `tokens.json`.
2. Hero with a large condensed statement and a dark community-radio rack readout.
3. Six copyable palette swatches with polite live-region feedback and a clipboard fallback.
4. Display, heading, body, and instrument type-scale rows.
5. Interactive patch topology (`#routePath` SVG cable, `#route-status` live status, Apply patch button `#apply-route`) with four input radio channels (`in-1` `IN 1 · Guitar`, `in-2` `IN 2 · Microphone`, `in-3` `IN 3 · Playback`, `in-4` `IN 4 · Archive`), two output bus radios (`bus-a` `BUS A · Main`, `bus-b` `BUS B · Monitor`), and three preset buttons (`data-preset` `interview` `Interview`, `live` `Live set`, `archive` `Archive`).
6. Gain range (`0–100`, default `72`) with `%` readout and dB output, monitor switch (`Monitor return`), output meter, and button-state specimens.
7. One-shot Plug → Pulse → Settle motion demonstration driven by `#motion-run` (`Run signal sequence`) and `#motion-status`.

## Interaction and accessibility requirements

- Use native buttons, links, radio groups, range input, and checkbox input.
- Keep every target at least `44px` tall and expose a visible `:focus-visible` state.
- Label all controls and announce route, preset, monitor, and motion results through polite live regions.
- Staged vs applied routing: changing an `input` or `output` radio updates staged `state.input`/`state.output`, clears preset `aria-pressed`, and sets `#route-status` to `Route changed. Apply the patch to connect it.` WITHOUT redrawing `#routePath` or writing the URL. Clicking Apply patch draws `d="M70 <inputY> C250 <inputY> 550 <outputY> 730 <outputY>"` (input Y `48`/`108`/`168`/`228`, output Y `88`/`188`), restarts `.is-routing`, clears preset `aria-pressed`, sets `#route-status` to `<inputLabel> is patched to <outputLabel>.` (for example `IN 2 · Microphone is patched to BUS A · Main.`), and writes URL params.
- Presets apply immediately (no Apply click needed): `Interview` = `in-2`/`bus-a`/monitor on/gain `72` (also initial default), `Live set` = `in-1`/`bus-b`/monitor on/gain `86`, `Archive` = `in-4`/`bus-a`/monitor off/gain `48`. A preset syncs radios/range/switch, calls `applyRoute(false)` (drawing the path and writing URL), sets `aria-pressed="true"` on itself, and announces `<label> preset applied: <inputLabel> to <outputLabel>.`
- Gain and monitor behavior: `input` on the gain range clamps `0–100`, updates the `%` output and meter `scaleX(gain/100)` plus peak position (`<gain>%`), and sets dB text to `−∞ dB` at `0` or `−<value> dB` with `value = (24 - gain * 0.22).toFixed(1)` (e.g. `72` → `−8.2 dB`), writing URL params on each input. Toggling monitor toggles `.is-muted` on the meter bank, writes URL params, and announces `Monitor return enabled.` or `Monitor return muted. The output route remains connected.`
- Reflect `input` (`in-1`..`in-4`), `output` (`bus-a`/`bus-b`), `monitor` (`"false"` means off, any other present value on), and `gain` (clamped `0–100`, default `72` on non-numeric input) in URL query parameters on load and via `history.replaceState` wrapped in `try/catch` so `file://` openings still work.
- Plug → Pulse → Settle motion: clicking `Run signal sequence` clears timers/classes, and under normal motion restarts `is-running` on the demo with status `Signal sequence running…`, then after `900 ms` removes `is-running`, adds `is-complete`, and announces `Settled. The route and meter are connected.`. Under reduced motion it immediately adds `is-complete` and announces `Reduced motion: the connected state is shown without travel.`.
- Swatch copy buttons announce `Copied <hex>` or `Copy unavailable. Select <hex> manually.` in the visible toast for 1800 ms (secure-context `navigator.clipboard` with `execCommand("copy")` fallback).
- Animate transform and opacity only; never animate layout properties.
- Disable travel and smooth scrolling under `prefers-reduced-motion: reduce` while preserving final states and text feedback.
- Use one `h1`, ordered headings, semantic landmarks, a skip link, and `scroll-margin-top` for anchored sections.
- Do not perform per-frame layout reads or make external network requests; all fonts and assets are local to the item folder.

## Metadata and provenance

`meta.json` must set `"$schema": "../../../schema/template.schema.json"` and otherwise match these exact fields and values (including `title`, `description`, `tags`, `i18n.zh`, `stack`, and `models`):

```json
{
  "type": "styles",
  "slug": "patchbay",
  "title": "Patchbay — Signal Routing Design System",
  "description": "An original static design-system specimen for modular signal routing, with patch-cable topology, instrument typography, accessible controls, and exportable tokens.",
  "i18n": {
    "zh": {
      "title": "跳线台 — 信号路由设计系统",
      "description": "原创静态设计系统样板：以跳线拓扑、仪表字体、可访问控件和可导出令牌呈现模块化信号路由。"
    }
  },
  "style": "patchbay",
  "tags": [
    "patchbay",
    "signal-routing",
    "console",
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

- All required source and documentation files exist and `meta.json` matches the Metadata and provenance section above (type `styles`, slug/style `patchbay`, no `category` key, `style` `patchbay`, original source, MIT license, `models` `["DeepSeek Harness:Step 5"]`).
- The specimen demonstrates palette, typography, routing, controls, and motion as one coherent system.
- Keyboard users can patch routes, apply presets, adjust gain, toggle monitoring, copy swatches, and run motion.
- The page remains readable and overflow-free at `1440`, `768`, and `390px`.
- JavaScript passes syntax checking; JSON parses; DTCG tokens validate; every token color appears verbatim in `DESIGN.md`.
- - README `## Build history` must document the initial build (`DeepSeek Harness:Step 5`), the pre-acceptance self-review and cross-platform fixes, and final maintainer review. It must record `topic proposed by the agent, selected by the maintainer` (accepted after review on 2026-12-31; 选题由 Agent 提案、维护者选定，brief 构建后按成品校准) and state that `prompt.md` was regenerated from the final accepted implementation and acceptance criteria.
- - `meta.json`, `README.md`, and `prompt.md` must tell the same story (identical title, description, tags, style/category, models, and provenance).
- - `preview.webp` must be committed at 1440×900 (under 1 MB, target), captured by `npm run screenshot -- --slug styles/patchbay` from the built demo and never hand-drawn, hand-cropped, or hand-edited.
- - `npm run validate` and `npm test` pass, and `npm run build -- --slug styles/patchbay` followed by `npm run screenshot -- --slug styles/patchbay --check --verify-preview` confirms the committed preview matches a fresh render at 1440/768/390 with zero page errors, console errors, failed resources, external requests, or horizontal overflow.
