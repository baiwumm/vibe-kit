# Milepost Ticket Intro — implementation brief

Build a complete static HTML/CSS/JavaScript motion item named **Milepost Ticket Intro** for a fictional intercity coach cooperative. The piece should feel like a precise Swiss registration system: warm paper, near-black ink, signal red, Helvetica-style system grotesques, hard edges, a strict grid, and an oversized geometric M.

## Required delivery

Create these files in the item folder:

- `meta.json`
- `README.md`
- `prompt.md`
- `index.html`
- `styles.css`
- `app.js`

The metadata must use `$schema` set to `../../../schema/template.schema.json`, type `motion`, slug `milepost-ticket-intro`, category `intro`, style `swiss`, creation date `2026-12-31`, stack `["html", "css", "javascript", "svg"]`, models `["DeepSeek Harness:Step 5"]`, original source, MIT license, entry `index.html`, and preview `preview.webp`. Include concise kebab-case tags and faithful Chinese title and description copy under `i18n.zh`.

The README must document the concept, controls, accessibility, local run and verification commands, files, asset provenance, limitations, and build history. Its `Build history` must record that the topic was proposed by the agent and selected by the maintainer (`topic proposed by the agent, selected by the maintainer`, accepted after review on 2026-12-31; 选题由 Agent 提案、维护者选定，brief 构建后按成品校准) and that `prompt.md` was regenerated from the final accepted implementation. This prompt must describe the final implementation and must not contain repository-relative links.

## Visual structure

Use a full-viewport motion-study composition with a compact top bar, a large registration stage, and a narrow cue sheet. The top bar contains an original inline-SVG M mark, the fictional studio name, study metadata, and a visible status chip.

The registration stage contains a subtle grid, fixed black gate rails, a centered paper coach ticket, and small coordinate labels. The ticket must include an original Milepost wordmark, coach class, North Quay to Central route, departure time, seat, platform, an oversized M monogram, five paper chads covering parts of the monogram, a decorative barcode, a serial number, and a red registration stamp.

The cue sheet contains a semantic progress element, timecode, current cue, four phase rows, a route record, Replay and Skip buttons, and a short explanatory note. Include a skip link and a visually hidden polite live region.

## Motion and interaction

Implement one shared `requestAnimationFrame` timeline of exactly 1.8 seconds (`DURATION = 1800` ms, with each chad punch transition lasting `PUNCH_DURATION = 0.07` of normalized progress):

1. Feed the ticket from off-stage through the fixed registration gate.
2. Move five paper chads away with transform and opacity to reveal the M monogram.
3. Scale the route line from North Quay to Central.
4. Scale and fade in the registration stamp.
5. Hold the registered ticket and mark the intro complete.

At the default 400ms preview moment, the ticket should already be fully inside the gate with several registration punches visible, rather than half-hidden off-stage.

Replay must cancel any active frame, reset every visual and cue, and start again. Skip must cancel the active frame and reveal the final registered ticket immediately. If the document becomes hidden, pause the timeline without losing progress and resume it when visible.

When `prefers-reduced-motion` is enabled, bypass the clock and render the final registered ticket immediately with the route locked, stamp visible, all cues complete, and Skip disabled. If the preference changes at runtime, cancel active motion and render the final state.

## Constraints

- Use only local `styles.css` and `app.js`; no external fonts, images, scripts, analytics, APIs, or network requests.
- Use relative asset paths suitable for a two-level subpath deployment.
- Keep all studio names, service details, and copy fictional and original.
- Use semantic HTML, native buttons, visible keyboard focus, and a polite live region for meaningful phase changes.
- Animate transform and opacity only; do not read layout in the animation loop.
- Avoid horizontal overflow at 1440, 768, and 390 pixels and keep the 320px minimum usable.
- Do not add a package, dependency, framework, or build output; never hand-create or hand-edit the preview image.

## Metadata and provenance

`meta.json` must set `"$schema": "../../../schema/template.schema.json"` and otherwise match these exact fields and values (including `title`, `description`, `tags`, `i18n.zh`, `stack`, and `models`):

```json
{
  "type": "motion",
  "slug": "milepost-ticket-intro",
  "title": "Milepost Ticket Intro",
  "description": "A Swiss-inspired coach-ticket intro for a fictional intercity cooperative, with registration punches, a route lock, replay, skip, and reduced-motion support.",
  "category": "intro",
  "style": "swiss",
  "tags": [
    "intro",
    "ticket",
    "transport",
    "swiss",
    "branding"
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
      "title": "Milepost 车票开场动效",
      "description": "虚构城际客运合作社的瑞士风车票开场：注册打孔、路线锁定，支持重播、跳过与减少动态效果。"
    }
  }
}
```

The initial build model in `meta.models` stays `["DeepSeek Harness:Step 5"]`; later refinements must not append to it. `meta.models` uses canonical `host:model` display names as shown.

## Acceptance criteria

- The six required files exist and the metadata matches the contract above.
- On first load, one clock drives the ticket feed, chads, route line, stamp, progress, timecode, status, and cue sheet.
- The 400ms frame shows a fully entered ticket with visible registration progress.
- The intro reaches a static registered state and does not loop.
- Replay and Skip work without duplicate animation loops or stale cue states.
- Reduced-motion users see the final registered ticket immediately and receive the completion status.
- Keyboard users can reach and operate every control with a visible focus indicator.
- The layout remains usable and overflow-free at 1440×900, 768×1024, and 390×844.
- The page makes no external requests and reports no console errors.
- `node --check app.js` succeeds and `npm run build -- --slug motion/milepost-ticket-intro` succeeds.
- - README `## Build history` must document the initial build (`DeepSeek Harness:Step 5`), the pre-acceptance self-review and cross-platform fixes, and final maintainer review. It must record `topic proposed by the agent, selected by the maintainer` (accepted after review on 2026-12-31; 选题由 Agent 提案、维护者选定，brief 构建后按成品校准) and state that `prompt.md` was regenerated from the final accepted implementation and acceptance criteria.
- - `meta.json`, `README.md`, and `prompt.md` must tell the same story (identical title, description, tags, style/category, models, and provenance).
- - `preview.webp` must be committed at 1440×900 (under 1 MB, target), captured by `npm run screenshot -- --slug motion/milepost-ticket-intro` from the built demo and never hand-drawn, hand-cropped, or hand-edited.
- - `npm run validate` and `npm test` pass, and `npm run build -- --slug motion/milepost-ticket-intro` followed by `npm run screenshot -- --slug motion/milepost-ticket-intro --check --verify-preview` confirms the committed preview matches a fresh render at 1440/768/390 with zero page errors, console errors, failed resources, external requests, or horizontal overflow.
