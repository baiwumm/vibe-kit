# Build Aurora — Polar Material System

Build **Aurora — Polar Material System**, an original static design-style specimen for fictional scientific interfaces. The result should feel like a calm polar observatory: deep night grounds, restrained spectral light, editorial serif headlines, and glass instruments that make dense telemetry legible. It is a reusable design-language specimen, not a dashboard product or a component framework.

## Metadata and deliverables

Create `meta.json` with these exact values:

```json
{
  "$schema": "../../../schema/template.schema.json",
  "type": "styles",
  "slug": "aurora",
  "title": "Aurora — Polar Material System",
  "description": "A tokenized polar-light design language for fictional scientific interfaces, with spectral color, glass materials, and calm motion.",
  "i18n": {
    "zh": {
      "title": "Aurora — 极光材质系统",
      "description": "为虚构科学界面打造的令牌化极光设计语言，包含光谱色彩、玻璃材质与静谧动效。"
    }
  },
  "style": "aurora",
  "tags": ["polar", "glass", "scientific", "tokenized", "dark", "expressive"],
  "createdAt": "2026-12-30",
  "stack": ["html", "css", "javascript"],
  "models": ["DeepSeek Harness:Step 5"],
  "source": { "type": "original" },
  "license": "MIT",
  "entry": "index.html",
  "preview": "preview.webp"
}
```

Deliver `index.html`, `styles.css`, `script.js`, `DESIGN.md`, `tokens.json`, `README.md`, this standalone prompt, and a current `preview.webp` at 1440×900. This is a static item: no package manifest, framework, build dependency, external font, image, icon, analytics, API call, or network request. All copy, SVG, gradients, star fields, contour lines, and material effects must be original and local.

## Visual language

- Use nearly black blue-green night surfaces, ice-toned type, thin spectral edges, and generous negative space. The atmosphere should come from layered CSS gradients, opacity, blur, and slow movement—not from stock aurora imagery.
- Pair an editorial serif for large statements with a direct system grotesque for reading and controls and a monospaced voice for labels, token names, and telemetry.
- Keep the interface quiet and instrument-like. Cyan invites interaction, green confirms nominal activity, violet marks experimental signals, and rose remains a rare advisory accent. Never communicate state by color alone.
- Glass surfaces must preserve a dark readable base. Blur is enhancement, not a requirement for contrast.
- Motion is environmental weather, not feedback noise: slow curtains, a breathing signal halo, and restrained section reveals. Nothing essential moves.

## Tokens and DESIGN.md

`tokens.json` is the normative DTCG-shaped token source. Use top-level groups for `color`, `font`, `type`, `spacing`, `grid`, `border`, `radius`, `elevation`, `material`, `motion`, and `breakpoint`. Color groups must declare `"$type": "color"`; every leaf must use `{ "$value": ... }`. Use only the standard `$type`, `$value`, `$description`, `$extensions`, and `$deprecated` keys. Mirror the same values as CSS custom properties and use those properties throughout the implementation.

Declare every color below in both `tokens.json` and `DESIGN.md`, with the same spelling and value:

| DTCG token | CSS custom property | Value | Role |
| --- | --- | --- | --- |
| `color.polar.night_950` | `--polar-night-950` | `#061217` | Deepest page ground |
| `color.polar.night_900` | `--polar-night-900` | `#0A1A21` | Default dark surface |
| `color.polar.night_800` | `--polar-night-800` | `#102A33` | Raised panel ground |
| `color.polar.night_700` | `--polar-night-700` | `#1B3B45` | Border and divider |
| `color.polar.slate_500` | `--polar-slate-500` | `#6D929C` | Quiet annotations on darkest grounds |
| `color.polar.ice_50` | `--polar-ice-50` | `#F2FBF8` | Primary display copy and focus |
| `color.polar.ice_100` | `--polar-ice-100` | `#DDF4EE` | Body copy |
| `color.polar.ice_200` | `--polar-ice-200` | `#B8DFDC` | Secondary copy and hairlines |
| `color.spectral.cyan_300` | `--spectral-cyan-300` | `#8AE9E1` | Small spectral text and chart start |
| `color.spectral.cyan_400` | `--spectral-cyan-400` | `#4EDBD1` | Primary interaction and aurora curtain |
| `color.spectral.green_300` | `--spectral-green-300` | `#ADF2C3` | Soft nominal highlight and chart end |
| `color.spectral.green_400` | `--spectral-green-400` | `#68DEA1` | Primary action fill and active signal |
| `color.spectral.violet_300` | `--spectral-violet-300` | `#BEB2FF` | Experimental accent and small text |
| `color.spectral.violet_400` | `--spectral-violet-400` | `#9986F5` | Secondary curtain and selected spectrum |
| `color.spectral.rose_300` | `--spectral-rose-300` | `#F3B5D0` | Rare advisory emphasis |

Use these additional token values:

- **Type stacks:** display `'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif`; sans `'Avenir Next', Avenir, 'Segoe UI', Helvetica, Arial, sans-serif`; mono `'SFMono-Regular', Consolas, 'Liberation Mono', monospace`.
- **Type scale:** display XL `clamp(3.75rem, 7.2vw, 7.5rem)` at `0.94` leading; display L `clamp(2.75rem, 5.6vw, 5.25rem)` at `1.08`; heading L `clamp(2rem, 3.8vw, 3.5rem)`; heading M `1.5rem`; body L `1.125rem`; body `1rem` at `1.65` leading; label `0.75rem`; micro `0.6875rem`. Weights are 400, 500, and 700.
- **Spacing:** a 4px base with 4, 8, 12, 16, 24, 32, 48, 64, 96, and 128px steps. Section rhythm is 96px desktop, 64px tablet, and 48px mobile.
- **Grid:** 12 columns, 24px gutters, 48px desktop margins, and a 1320px maximum container. Reduce margins/gutters at tablet and mobile breakpoints.
- **Shape:** 12px controls, 24px cards, 32px stages, and 999px pills; 1px hairlines, 2px focus/structure lines, and 1px dashed instrument rules. Elevation uses low-opacity black shadows plus a subtle top highlight, never a glossy drop shadow.
- **Materials:** clear glass uses 8% ice fill, 12px blur, 18% hairline opacity, and 32% top-highlight opacity; frosted glass uses 14% ice fill and 24px blur; spectral veil uses 22% ice fill with cyan/green/violet gradient layers. Keep an opaque `night_900`/`night_800` fallback for each.
- **Motion:** fast 160ms, base 260ms, reveal 620ms, curtain drift 18000ms, and signal breathe 8000ms. The standard ease is `cubic-bezier(0.22, 1, 0.36, 1)`. Reveals rise 18px while fading in.
- **Breakpoints:** 1080px, 768px, and 390px.

Write a substantive original `DESIGN.md` for the fictional **Boreal Array** observatory. Explain why darkness is the habitat, how spectrum creates hierarchy, how glass supplies context without hiding data, and why motion behaves like weather. Document the type roles, spacing/grid, material recipes, motion grammar, accessibility rules, and the rule that instruments are simulated. Include all 15 color values explicitly. Do not copy or paraphrase another design system.

## Page structure

Use a skip link, sticky site header, semantic main, labelled sections, and a footer. The header contains an original gradient-circle brand mark, the `aurora` name, a small `material system / 01` edition label, navigation to Spectrum, Type, Materials, Components, and Motion, and the persistent motion toggle.

Build these sections in order:

1. **Hero.** Headline “Signal, softly revealed.” with the second phrase in italic spectral serif. Supporting copy explains that Aurora gives scientific interfaces a calmer expressiveness through polar-night surfaces, spectral light, and glass instruments. Include “Explore the system” and “Copy palette” actions plus facts for 15 color tokens, 03 material recipes, and a calm signal state. The right-hand glass field monitor is for fictional Station N–07 and includes a “Live · simulated” status, layered aurora curtains, star field, horizon/scan line, and an original inline SVG ion-drift chart rising from 0.18 to 0.42 nT with a highlighted current reading. Show flux density 68.4%, coherence 0.91, and next sweep 04:12. Add a small decorative “Quiet signal / Ambient motion / 18s” floating note and a link to the design premise.
2. **Design premise (`00 / Design premise`).** Heading “Atmosphere with instrument discipline.” Explain that Aurora is a set of material decisions, not a skin over data. Show three principle cards: “Low-glare depth,” “Spectral order,” and “Motion as weather.”
3. **Spectrum (`01 / Spectrum`).** Heading “The spectrum, not the rainbow.” Show a “Polar grounds” group with all eight polar tokens and a “Spectral signals” group with all seven spectral tokens. Each swatch is a native button with token name, exact hex, accessible copy label, and copy feedback.
4. **Typography (`02 / Typography`).** Heading “Measured language, human voice.” Demonstrate display, body, and mono roles with a large editorial statement, readable body specimen, and instrument-label/token specimen. Include a short explanation of the three voices.
5. **Materials (`03 / Materials`).** Heading “Glass that keeps the sky in view.” Show clear glass, frosted glass, and spectral veil recipes over a shared atmospheric stage. Each recipe names its fill, blur, edge, and opaque fallback.
6. **Components (`04 / Components`).** Heading “Instruments, not ornaments.” Include an interactive glass field console and a separate static state matrix. The console has Overview, Spectrum, and Log tabs; Overview contains mini metrics and a Sensitivity range; Spectrum contains simulated cyan/green/violet/rose bars; Log contains timestamped fictional events. Below the panels add the Adaptive glow switch and Run scan action. The state matrix shows default/hover/focus/active/disabled controls, nominal/advisory/offline statuses, form fields, and a readable station ledger table.
7. **Motion (`05 / Motion`).** Heading “Weather, not feedback.” Demonstrate Curtain movement at 18s, Signal presence at 8s, and Content arrival at 620ms. Add a “Stillness is a complete state” note and a second motion toggle synchronized with the header control.
8. **Export (`06 / Export`).** Heading “Built to be borrowed.” Explain that the DTCG-shaped token source is the portable contract. Show a readable JSON excerpt containing representative color, type, spacing, material, and motion tokens, with working copy controls.

The footer should identify the work as an original Aurora style specimen, state that materials are CSS-only and telemetry is simulated, and avoid any third-party attribution or source claim.

## Interactions

- Implement the console as an ARIA tab pattern: `tablist`, three `tab` buttons, matching `tabpanel` elements, `aria-selected`, `aria-controls`, `aria-labelledby`, and roving `tabindex`. Left/Right arrows wrap, Home/End jump to the ends, and keyboard activation moves focus. Only the selected panel is visible when JavaScript is available.
- The **Adaptive glow** control is a native button with `role="switch"`, `aria-checked`, a visible track/thumb, and a text label. Toggling it updates the nearest `[data-glow]` container between `on` and `off`, visibly changing the spectral edge/halo, and announces the new state.
- The **Sensitivity** input is a labelled native range from 0 to 100, initially 42. Its output reads `42%` and updates live. Updating it also sets the range custom property used by the track fill so the visual response matches the value.
- **Run scan** starts a simulated sweep: disable the button, show “Sweeping spectral bands…”, then after 900ms show “Sweep complete · coherence 0.91 · no anomalies.” and re-enable it. Announce start and completion through a polite status region. Do not call a network service.
- All palette, copy-palette, and export controls use visible source text. Try `navigator.clipboard.writeText` only in a secure context and fall back to a temporary readonly textarea plus `document.execCommand("copy")` when unavailable or rejected. Capture the previously focused element before the fallback, remove the textarea, and restore focus with `focus({ preventScroll: true })` on both success and failure. If copying still fails, announce a useful manual-copy instruction and leave the value visible/selectable.
- Use progressive enhancement: the page, copy source text, and all specimen content remain available without JavaScript. Add the `js` class only from script and do not hide content merely because scripting is off.

## Motion, reduced motion, and responsive behavior

- Start with `data-motion="paused"` in the HTML. Script sets `data-motion="running"` for users who do not request reduced motion. Reveal elements only under `html.js[data-motion="running"]`; paused/reduced states force them visible.
- Synchronize every `[data-motion-toggle]`. `aria-pressed="true"` means motion is running; labels and visible text switch between “Pause ambient motion” / “Motion on” and “Start ambient motion” / “Motion off.” Announce user-initiated changes.
- Respect `prefers-reduced-motion: reduce`: keep decorative animation disabled and reveal content immediately. While that preference is active, the toggle must not start animation. Outside reduced motion, an explicit user choice persists through later system-preference changes; otherwise respond to system changes.
- Pausing stops aurora/scan loops and breathing halos, cancels active one-shot reveals, and leaves a complete static composition. CSS reduced-motion mode also disables smooth scrolling and collapses animation/transition durations.
- At 1080px, stack the hero and major split layouts without losing hierarchy. At 768px, use a compact two-row sticky header with a horizontally scrollable nav, reduce section spacing, simplify grids, and stack instrument/table presentation. At 390px, use 20px page margins, full-width primary actions and controls, two-column swatches, single-column type rows, and compact panels. The wide ledger table may scroll inside its own labelled region; the page itself must not overflow horizontally.

## Accessibility

- Preserve semantic headings, a visible-on-focus skip link that reaches the main content, and labelled navigation.
- Use a 2px `ice_50` focus ring with 4px offset, including on dark glass. Focus must never disappear into a spectral surface.
- Body copy uses `ice_100` on `night_950`/`night_900`; quiet `slate_500` annotations appear only on the darkest grounds and never below micro size. Use spectral 300-level colors for small text on dark surfaces. Pair `green_400` fills with `night_950` text.
- Buttons, form controls, and tabs have at least a 44px target. In particular, the compact console tab buttons must remain 44px high at 390px; do not solve narrow layouts by shrinking them below the touch target.
- Give the chart a title and descriptive text, give the table a caption and scoped headers, label the range and switch, and use polite live regions for copy, scan, and motion changes.
- Keep status words/icons alongside color. Do not use the aurora as a text background.

## Acceptance criteria

- Metadata matches the required facts exactly, including `type: "styles"`, `slug/style: "aurora"`, original source, MIT license, `index.html`, `preview.webp`, and `DeepSeek Harness:Step 5`.
- All eight sections appear in order with the specified content, and the header navigation targets the five final sections.
- All 15 color values match across `tokens.json`, `DESIGN.md`, CSS tokens, and swatches; all other normative token groups and material/motion values are present and used.
- No external asset, font, script, API, tracking, or network request is required; the page works offline.
- Keyboard-only testing completes the tab pattern, switch, range, scan, copy controls, and both synchronized motion toggles.
- Simulating clipboard denial still restores focus to the triggering control, removes the temporary textarea, and produces a useful live message.
- Scan completes in approximately 900ms, updates both visible status and live announcement, and cannot be double-triggered while running.
- Compact console tabs measure at least 44px high at 390px; no page-level horizontal overflow occurs at 1440, 768, or 390px.
- Reduced-motion testing starts with a static, fully readable page; pausing stops ambient and one-shot animation while preserving all controls and content.
- The DTCG file validates structurally, every declared color appears in `DESIGN.md`, and `preview.webp` is a fresh 1440×900 render of the final page at no more than 2 MB.
