# Museum of Almost Useful Things — Final Item Brief

Build an original five-slide website template named **Museum of Almost Useful Things** in the `templates` type, `presentation` category, and `playful` style. Use static HTML, CSS, vanilla JavaScript, and inline SVG only. Do not add a package manifest, dependencies, external assets, web fonts, analytics, tracking, or network requests.

## Concept

Present a fictional museum dedicated to beautifully inadequate inventions. The audience is design-curious visitors, museum educators, and creative teams looking for a playful exhibition format. The page should feel like a confident small museum identity rather than a generic startup landing page.

## Visual direction

Use warm paper `#f4efe4`, near-black ink `#171713`, yellow `#f3c742`, pink `#f3a7b5`, blue `#2f6fed`, and mint `#9ed6b4`; use `#2458c7` for primary button fills and `#1d4ec2` for the closing slide background so small text and focus outlines meet WCAG AA contrast. Favor chunky Arial Black-style display type, compact grotesque body copy, thick ink borders, hard offset shadows, sticker labels, slight rotations, and generous white space. Create all illustrations as original inline SVG with flat fills and visible line work. Avoid gradients, stock imagery, external icon sets, and generic dashboard cards.

## Required slides

1. **Cover** — oversized museum wordmark, edition label, exhibition dates, and an illustrated vitrine containing four invented objects.
2. **Exhibits** — four selectable objects with names, accession numbers, status labels, and original SVG illustrations. The Left-Handed Teapot, Guided Candle, Appointed Umbrella, and Paper Ladder should have distinct shapes and copy.
3. **Gallery hall** — a stylised floor plan with four connected rooms. Room buttons update a detail panel and show the selected room visually.
4. **Support the museum** — three membership options, operating principles, and a fictional acquisition promise.
5. **Opening night** — a short programme, dress guidance, and a local visit planner that produces an on-page ticket summary.

## Interaction requirements

- Provide Previous/Next controls, slide counter, progress indicator, and a native slide-index dialog.
- Support arrow keys, Page Up/Down, Home/End, Space, `I` for index, and `R` for timed exhibition playback.
- Add a pause/resume exhibition control that conveys state through its button label and live status text (without `aria-pressed`), pauses timed playback as soon as keyboard focus moves into slide content, and moves focus to the newly visible slide when slide navigation hides the focused element.
- Support direct slide hash navigation and horizontal pointer swipes.
- Make exhibit and room controls real state changes with `aria-pressed` feedback and meaningful text updates.
- Prevent the visit form from submitting or transmitting; update a local output and ticket summary from party size and tour slot.
- Do not measure layout every animation frame. Use transforms/opacity for motion and update DOM state only when the user acts.

## Accessibility and responsive behavior

Use semantic `<section>` slides with accessible labels, hide inactive slides from assistive technology, provide visible focus styles, and expose slide/planner changes through a polite live status region. The native dialog must return focus when closed. Respect `prefers-reduced-motion` by disabling timed autoplay and non-essential movement. Keep controls operable without hover and maintain readable contrast.

At wide sizes, compose a 16:9 exhibition stage with a persistent top bar and bottom transport. At 760px and below, allow each slide to reflow into a readable single-column document while keeping navigation and controls available. Container-relative typography should preserve hierarchy at intermediate widths.

## Metadata and provenance

`meta.json` must set `"$schema": "../../../schema/template.schema.json"` and otherwise match these exact fields and values (including `title`, `description`, `tags`, `i18n.zh`, `stack`, and `models`):

```json
{
  "type": "templates",
  "slug": "museum-of-almost-useful-things",
  "title": "Museum of Almost Useful Things",
  "description": "A playful exhibition deck about a fictional cabinet of wonderfully inadequate inventions.",
  "category": "presentation",
  "style": "playful",
  "tags": [
    "museum",
    "playful",
    "exhibition",
    "interactive",
    "svg",
    "storytelling"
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
      "title": "几乎无用之物博物馆",
      "description": "以轻松有趣的展览形式，介绍一座虚构的“差一点就有用”发明博物馆。"
    }
  }
}
```

The initial build model in `meta.models` stays `["DeepSeek Harness:Step 5"]`; later refinements must not append to it. `meta.models` uses canonical `host:model` display names as shown.

## Acceptance criteria

- All five slides are complete and readable at 1440, 768, and 390 widths.
- Every control works with mouse, keyboard, and touch where applicable.
- The exhibit, room, index, autoplay, hash, swipe, and visit-planner interactions function without errors.
- No external assets, package dependencies, absolute local paths, secrets, analytics, or network calls are present.
- The item includes `meta.json`, `README.md`, `prompt.md`, `index.html`, `styles.css`, and `app.js` as a static item (no `package.json`, no `buildOutput`).
- The README documents concept, sections, controls, accessibility, run/verify commands, assets, limitations, and build history.
- - README `## Build history` must document the initial build (`DeepSeek Harness:Step 5`), the pre-acceptance self-review and cross-platform fixes, and final maintainer review. It must record `topic proposed by the agent, selected by the maintainer` (accepted after review on 2026-12-31; 选题由 Agent 提案、维护者选定，brief 构建后按成品校准) and state that `prompt.md` was regenerated from the final accepted implementation and acceptance criteria.
- - `meta.json`, `README.md`, and `prompt.md` must tell the same story (identical title, description, tags, style/category, models, and provenance).
- - `preview.webp` must be committed at 1440×900 (under 1 MB, target), captured by `npm run screenshot -- --slug templates/museum-of-almost-useful-things` from the built demo and never hand-drawn, hand-cropped, or hand-edited.
- - `npm run validate` and `npm test` pass, and `npm run build -- --slug templates/museum-of-almost-useful-things` followed by `npm run screenshot -- --slug templates/museum-of-almost-useful-things --check --verify-preview` confirms the committed preview matches a fresh render at 1440/768/390 with zero page errors, console errors, failed resources, external requests, or horizontal overflow.
