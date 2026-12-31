# Stratosonde Field Briefing — Final Item Brief

Build an original five-slide website template named **Stratosonde Field Briefing** in the `templates` type, `presentation` category, and `isometric` style. Use static HTML, CSS, vanilla JavaScript, and inline SVG only. Do not add a package manifest, dependencies, external assets, web fonts, analytics, tracking, or network requests.

## Concept

Present a fictional Mission 07 weather-balloon briefing for a field team at Hilltop A. The audience is science educators, weather enthusiasts, and product teams that need a visual presentation with inspectable instruments and data. The item should feel like a paper field instrument and mission-control theatre, not a conventional SaaS dashboard.

## Visual direction

Use deep navy `#102a43`, midnight ink `#071a2b`, cloud white `#f4f7f5`, ice blue `#9bd8e8`, signal orange `#ff6b35`, and yellow `#f3c742`. Combine compact condensed labels with strong grotesque headings, thick navy borders, crisp offset shadows, translucent cloud shapes, and 30-degree axonometric drawings. Build the sonde, balloon, clouds, modules, and charts as original inline SVG with flat fills and precise line work. Avoid gradients, stock photography, external icon sets, and generic card grids.

## Required slides

1. **Mission cover** — Mission 07, Hilltop A, release window, and an original paper-theatre balloon/sonde scene.
2. **Instrument stack** — an isometric cutaway with pressure sensor, temperature bead, and humidity chip. Selection updates the explanation and reading.
3. **Ascent profile** — a vertical 0–32 km stage with an interactive range control, moving sonde marker driven by CSS `--altitude-ratio` in a marker lane to the right of the left-aligned altitude labels, so that across all altitudes from 0 to 32 km and at every viewport width the marker stays inside the altitude stage frame, clears the 32 km top label box, and never pushes its altitude tag past the right edge of the viewport, telemetry, and Boundary/Middle/Upper sky band buttons.
4. **Findings** — three selectable SVG traces for temperature, pressure, and humidity, each with a concise interpretation and chart labels.
5. **Next launch** — a debrief summary, checklist, and local watch planner.

## Interaction requirements

- Provide Previous/Next controls, slide counter, progress indicator, and a native slide-index dialog.
- Support arrow keys, Page Up/Down, Home/End, Space, `I` for index, and `R` for timed playback with pause/resume.
- Support direct slide hashes and horizontal pointer swipes.
- Instrument, band, and finding option controls update text, SVG selection state, and `aria-pressed`; the Run/Pause playback button conveys state through its label and live status text without `aria-pressed` and pauses timed playback when focus enters slide content.
- The altitude range interpolates an authored 0–32 km dataset (temperature formatted with `−` and one decimal, pressure in hPa, relative humidity in % RH), updates telemetry and `--altitude-ratio`, and synchronises band-button `aria-pressed` states so only the active band button is pressed (Boundary ≤ 12 km, Middle > 12 km to 24 km, Upper > 24 km).
- Finding controls redraw the SVG path, area, points, axis labels, title, description, and explanatory copy.
- Prevent the watch form from submitting or transmitting; show an on-page summary only.
- Do not read layout on every animation frame. Animate transform/opacity and update state only after input.

## Accessibility and responsive behavior

Use semantic `<section>` slides with accessible names, hide inactive slides, provide visible focus, and announce changes through a polite live status region. The native dialog must manage and restore focus. Respect `prefers-reduced-motion` by stopping timed playback and removing decorative bobbing/transitions. Charts must have text alternatives or adjacent explanations, and all state must be available without hover or colour alone. Use a contrast-safe muted slate (`#486b80`) for secondary copy on pale panels and dark navy (`#071a2b`) focus outlines on the orange closing slide.

At wide sizes, use a 16:9 mission-stage composition with persistent navigation. At 760px and below, reflow into a readable single-column scrollable deck while retaining all controls. Use container-relative type so slide headings remain proportionate at intermediate widths.

## Metadata and provenance

`meta.json` must set `"$schema": "../../../schema/template.schema.json"` and otherwise match these exact fields and values (including `title`, `description`, `tags`, `i18n.zh`, `stack`, and `models`):

```json
{
  "type": "templates",
  "slug": "stratosonde-field-briefing",
  "title": "Stratosonde Field Briefing",
  "description": "An isometric mission deck for releasing a fictional weather sonde and reading the upper atmosphere.",
  "category": "presentation",
  "style": "isometric",
  "tags": [
    "weather",
    "isometric",
    "briefing",
    "interactive",
    "svg",
    "data-viz"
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
      "title": "平流层探空仪任务简报",
      "description": "以等距视角呈现一次虚构的气球探空任务，介绍仪器、飞行轨迹与观测发现。"
    }
  }
}
```

The initial build model in `meta.models` stays `["DeepSeek Harness:Step 5"]`; later refinements must not append to it. `meta.models` uses canonical `host:model` display names as shown.

## Acceptance criteria

- All five slides are complete and readable at 1440, 768, and 390 widths.
- Instrument, altitude, finding, index, autoplay, hash, swipe, and watch-planner interactions work without errors.
- Altitude output remains within 0–32 km and telemetry values stay consistent with the authored dataset.
- No external assets, package dependencies, absolute local paths, secrets, analytics, or network calls are present.
- The item includes `meta.json`, `README.md`, `prompt.md`, `index.html`, `styles.css`, and `app.js` as a static item (no `package.json`, no `buildOutput`).
- The README documents concept, sections, controls, accessibility, run/verify commands, assets, limitations, and build history.
- - README `## Build history` must document the initial build (`DeepSeek Harness:Step 5`), the pre-acceptance self-review and cross-platform fixes, and final maintainer review. It must record `topic proposed by the agent, selected by the maintainer` (accepted after review on 2026-12-31; 选题由 Agent 提案、维护者选定，brief 构建后按成品校准) and state that `prompt.md` was regenerated from the final accepted implementation and acceptance criteria.
- - `meta.json`, `README.md`, and `prompt.md` must tell the same story (identical title, description, tags, style/category, models, and provenance).
- - `preview.webp` must be committed at 1440×900 (under 1 MB, target), captured by `npm run screenshot -- --slug templates/stratosonde-field-briefing` from the built demo and never hand-drawn, hand-cropped, or hand-edited.
- - `npm run validate` and `npm test` pass, and `npm run build -- --slug templates/stratosonde-field-briefing` followed by `npm run screenshot -- --slug templates/stratosonde-field-briefing --check --verify-preview` confirms the committed preview matches a fresh render at 1440/768/390 with zero page errors, console errors, failed resources, external requests, or horizontal overflow.
