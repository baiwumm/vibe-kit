# Aurora — Polar Material System

## Positioning

Aurora is a complete, tokenized design language for fictional scientific interfaces. It turns polar-light atmosphere into a practical system of deep-night surfaces, spectral signals, editorial typography, translucent materials, and calm motion.

The nearest existing item, `aurora-mesh-shader-bg`, is a single interactive WebGL background. Aurora is deliberately different: it is a CSS-only material language with color, type, material, component, motion, and accessibility specimens arranged as a working observatory console.

## Specimen Structure

- **Animated hero:** layered CSS aurora curtains, a glass field monitor, accessible telemetry chart, and primary actions.
- **Spectrum:** every core color token with its exact value and a copy-to-clipboard control.
- **Typography:** display, interface, and monospaced voices with a readable type scale.
- **Materials:** clear glass, frosted glass, and spectral veil samples over a shared aurora stage.
- **Component lab:** keyboard-operable tabs, a switch, a range control, scan feedback, state examples, status badges, and a responsive telemetry table.
- **Motion and export:** ambient-motion recipes, reduced-motion behavior, a global pause control, and a copyable token excerpt.

All telemetry and brands are fictional. The chart and readings are simulated specimens, not live data.

## Local Run

From the repository root:

```sh
npm run build -- --slug styles/aurora
npm run preview
```

Then open the local preview URL printed by the preview script. The item itself is static and can also be served directly from this folder with any static file server.

To regenerate the repository-managed preview after the build:

```sh
npm run screenshot -- --slug styles/aurora
```

The preview is intentionally produced by the repository screenshot workflow at 1440×900.

## Assets and Fonts

- No dependencies, package manifest, external assets, or network requests.
- No WebGL, shaders, image files, or third-party fonts.
- Aurora visuals are CSS gradients, blur, opacity, and inline SVG.
- Typography uses local system serif, sans-serif, and monospace stacks.
- `tokens.json` is the normative DTCG token source; `styles.css` mirrors it with custom properties.

## Interaction and Accessibility

- Skip link, semantic landmarks, explicit section headings, and a polite live region.
- Visible focus rings and interactive targets that exceed WCAG 2.2 AA's 24px minimum.
- Tabs support arrow keys, Home, and End with correct ARIA state.
- The motion control starts paused for reduced-motion users and can be toggled explicitly.
- Copy actions use the Clipboard API when available and a local textarea fallback.
- Layouts adapt at 1440px, 768px, and 390px; dense data scrolls inside its own frame.

## Known Limits

- Backdrop blur varies by browser; every glass recipe retains a readable opaque fallback.
- Clipboard access may be blocked on `file://` or in restrictive embedding contexts; the fallback covers most browsers but the copied value remains visible in the UI.
- The specimen uses simulated telemetry and does not connect to a scientific data source.
- The aurora is CSS-only by design; it favors atmosphere over physically based light simulation.

## Build History

- 2026-12-30 — Original Aurora implementation by `DeepSeek Harness:Step 5`, built from the Aurora style card. Topic selected by the agent without maintainer confirmation; topic not confirmed. The standalone prompt was written from the final implementation. No third-party prompt, source, or assets were used.
- 2026-12-30 — Review polish: restored keyboard focus after the clipboard fallback and raised compact tab targets to 44px to match the documented accessibility contract.
- 2026-12-30 — Topic proposed by the agent, selected by the maintainer; accepted after review. `prompt.md` regenerated from the final implementation.
