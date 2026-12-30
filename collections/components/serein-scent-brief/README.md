# Serein — A Personal Scent Brief

A tactile three-step fragrance brief for an imaginary perfumery. Choose a memory, compose a three-note accord, and name the formula while a glass bottle and paper label update in real time.

## What it is for

Serein is a component-stage demo for calm, high-touch forms: consultation requests, creative briefs, appointment intake, or any flow where the output should feel personal rather than transactional. The entire experience is fictional, local-only, and dependency-free.

## Areas and components

| Area | Contents | Key interactions |
| --- | --- | --- |
| Brief panel | Three-step form, progress navigation, memory cards, note sliders, signature fields | Continue/back, direct return to completed steps, inline validation, keyboard support |
| Live formula | Glass bottle, paper label, memory caption, accord pyramid | Label and note names follow the selected memory; percentages normalize from slider weights |
| Receipt | Reference, formula name, accord summary, local-storage notice | Generates a reference on submit, saves one local copy, and offers a clean restart |
| Reset control | Two-step destructive confirmation | First click arms the action, second click resets; auto-disarms after 3.5 seconds |

## Defaults and rules

- The initial memory is **Tidal morning** with Bergamot, Fig leaf, and Driftwood.
- Slider weights start at 30 / 45 / 25 and are normalized to a 100% accord for display.
- The other memories swap the note palette: **After-hours library** uses Pink pepper, Paper, and Vetiver; **Orchard at dusk** uses Green mandarin, Fig leaf, and Oakmoss.
- A formula name requires at least two characters. The memory title and perfumer note are optional.
- Submission writes one record to `localStorage` under `serein:scent-brief:v1`; it never sends data anywhere.
- After a successful submission, progress navigation locks until the brief is reset.

## Run it

This is a static item with no package or build step. Serve `collections/components/serein-scent-brief/` with any static HTTP server, or use the generated gallery demo after `npm run build`.

```bash
npm run build -- --slug components/serein-scent-brief
npm run screenshot -- --slug components/serein-scent-brief
```

## Stack and accessibility

Semantic HTML, modern CSS, and vanilla JavaScript. The form uses fieldsets and legends, visible labels, `aria-current`, live validation messaging, descriptive range values, focus management between steps, and a reduced-motion fallback. All controls are keyboard operable.

## Assets and credit

All bottle artwork, botanical line icons, grain, and brand marks are original inline SVG/CSS created for this item. Fonts use local system stacks only. No external images, fonts, scripts, or network requests are used.

## Known limits

- The receipt is a local demonstration, not a real submission endpoint.
- The saved record is not restored automatically after a reload; reset removes it.
- English is the demo and gallery card language.

## Build history

- 2026-12-30: Initial build by DeepSeek Harness · Step 5. Topic proposed by the agent in the coarse-directive flow and selected by the maintainer (`serein-scent-brief`).
- 2026-12-30: Review pass — locked post-submit navigation, added non-negative largest-remainder normalization, fixed note-field sizing, raised small-text contrast to WCAG AA, and made the brand link non-destructive.
- 2026-12-30: Maintainer accepted the agent-proposed topic and authorized the final PR workflow.
