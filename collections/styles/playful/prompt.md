# Build Ruckus Lab — Playful Workshop System

Build **Ruckus Lab — Playful Workshop System**, an original static design-style specimen for a fictional creative-workshop studio. It should feel like a well-used workshop table: warm paper, bright flat paint, heavy ink outlines, hard offset shadows, kinetic display type, and components that invite hands-on experimentation. The playfulness must support clarity, not obscure it.

## Metadata and deliverables

Create `meta.json` with these exact values:

```json
{
  "$schema": "../../../schema/template.schema.json",
  "type": "styles",
  "slug": "playful",
  "title": "Ruckus Lab — Playful Workshop System",
  "description": "A kinetic color-block design language for fictional creative workshops, with bold type, chunky shapes, playful components, and clear motion rules.",
  "i18n": {
    "zh": {
      "title": "Ruckus Lab — 趣味创意工作坊系统",
      "description": "为虚构创意工作坊打造的动态色块设计语言：大胆字体、厚实形状、趣味组件与清晰的动效规则。"
    }
  },
  "style": "playful",
  "tags": ["playful", "color-block", "kinetic", "workshops", "design-system", "education", "interactive", "motion"],
  "createdAt": "2026-12-30",
  "stack": ["html", "css", "javascript"],
  "models": ["DeepSeek Harness:Step 5"],
  "source": { "type": "original" },
  "license": "MIT",
  "entry": "index.html",
  "preview": "preview.webp"
}
```

Deliver `index.html`, `styles.css`, `script.js`, `DESIGN.md`, `tokens.json`, `README.md`, this standalone prompt, and a current `preview.webp` at 1440×900. Use static HTML, CSS, and vanilla JavaScript only: no package manifest, framework, external font, image, icon, animation library, analytics, API call, or network request. All copy, marks, SVG shapes, and visual compositions must be original.

## Visual language

- Use flat, opaque color fields with strong `ink` structure. Do not introduce gradients, glass blur, photography, or image tints.
- Combine oversized uppercase display type, friendly system body copy, and monospaced workshop labels. Keep body text comfortably readable and measure-limited.
- Outline cards, controls, and illustrations with 2px or 3px ink borders. Use hard, offset ink shadows and small decorative rotations to create depth without soft UI gloss.
- Let color do wayfinding: grape for primary actions and anchors, lime/coral/sky/sun/pink for energetic fields, and green/red only alongside explicit status words and icons.
- Motion is grammatical and causal: a nudge confirms a target, a pop celebrates completion, and drift adds quiet background life. Avoid endless bouncing, rapid flashing, shaky text, and layout-affecting animation.

## Tokens and DESIGN.md

`tokens.json` is the normative DTCG-shaped source. Use top-level groups for `color`, `font`, `font_weight`, `typography`, `spacing`, `grid`, `border`, `radius`, `shadow`, `motion`, and `breakpoint`. Every leaf uses `{ "$value": ... }`; composite typography and shadow values stay structured; only standard `$type`, `$value`, `$description`, `$extensions`, and `$deprecated` keys are allowed. Mirror the values as CSS custom properties and use them throughout the page.

Declare these exact colors in `tokens.json`, `DESIGN.md`, CSS, and the palette specimen:

| DTCG token | CSS custom property | Value | Safe foreground / ratio |
| --- | --- | --- | --- |
| `color.ink` | `--color-ink` | `#24213B` | Paper on ink, 14.65:1 |
| `color.paper` | `--color-paper` | `#FFF8E9` | Ink on paper, 14.65:1 |
| `color.canvas` | `--color-canvas` | `#F1EBDD` | Ink on canvas, 13.03:1 |
| `color.lime` | `--color-lime` | `#D9F45B` | Ink on lime, 12.57:1 |
| `color.coral` | `--color-coral` | `#FF705C` | Ink on coral, 5.70:1 |
| `color.sky` | `--color-sky` | `#67CBE8` | Ink on sky, 8.32:1 |
| `color.grape` | `--color-grape` | `#5B3BE3` | Paper on grape, 6.24:1 |
| `color.pink` | `--color-pink` | `#FFA6C9` | Ink on pink, 8.52:1 |
| `color.sun` | `--color-sun` | `#FFD34E` | Ink on sun, 10.83:1 |
| `color.muted` | `--color-muted` | `#625E76` | Muted on paper, 5.87:1 |
| `color.green` | `--color-green` | `#25745A` | Paper on green, 5.33:1 |
| `color.red` | `--color-red` | `#A53445` | Paper on red, 6.25:1 |

Never place paper text on coral, sky, pink, sun, or lime, and never place ink text on grape, green, or red. Use muted text only where the listed pairing meets contrast. The sky type section must use **dark ink** for its section index and summary; do not use muted text on sky.

Use these additional token values:

- **Fonts:** display `'Arial Black', 'Helvetica Neue', Arial, sans-serif`; body `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`; label `ui-monospace, 'Cascadia Code', 'Segoe UI Mono', Consolas, monospace`.
- **Weights and roles:** display 900 uppercase; body 500; labels 700 uppercase with 0.12em tracking. Heading cards may use display 800.
- **Type scale:** hero `clamp(3.8rem, 8.8vw, 8.75rem)` with 0.82 leading and -0.075em tracking; display `clamp(2.75rem, 5.6vw, 5.25rem)` with 0.9 leading and -0.06em tracking; heading `clamp(1.65rem, 2.6vw, 2.25rem)` with 1.0 leading and about -0.04em tracking; body `1.0625rem` with 1.65 leading; small text `0.875rem` with about 1.55 leading; label `0.75rem` with 1.3 leading. Keep display lines short and reading text upright or within a few degrees; larger rotations belong only to decorative card and shape compositions.
- **Spacing:** 8px base with 8, 16, 24, 32, 48, 64, and 96px steps; section spacing `clamp(4.5rem, 8vw, 8rem)`; page gutter `clamp(1rem, 4vw, 3rem)`; container maximum 1320px.
- **Grid:** 12 desktop columns with 24px gutters, six columns at the tablet breakpoint, and one column at the compact breakpoint. Use asymmetric editorial headings rather than centered marketing layouts.
- **Borders and shape:** strong border `3px solid ink`; fine border `2px solid ink`; radii 0, 12px, 24px, and 999px; hard shadow `6px 6px 0 ink`; large shadow `10px 10px 0 ink`.
- **Motion:** Nudge 160ms with `cubic-bezier(0.22, 1, 0.36, 1)`; Pop 280ms with `cubic-bezier(0.34, 1.56, 0.64, 1)`; Reveal 520ms with the standard ease; ambient Drift 8s with `cubic-bezier(0.45, 0, 0.55, 1)`. Use transform and opacity for movement; brief color or border-radius transitions may support state changes, but do not animate layout.
- **Breakpoints:** compact 620px, tablet 900px, and wide 1100px. The final layout also hides the desktop navigation at 720px.

Write a substantive original `DESIGN.md` for Ruckus Lab. Explain the workshop-table premise, color wayfinding, type personality, ink structure, 8pt rhythm, motion cause-and-effect, component states, accessibility, and the boundary between play and clarity. Include every color value and the safe pairings above. Document the rule that the sky type section uses ink labels/summary, and that all workshop/badge behavior is local and fictional. Do not copy another design system.

## Page structure

Use a skip link, sticky site header, semantic main, labelled sections, and footer. The header contains an original starburst SVG brand mark, the stacked “Ruckus Lab” wordmark, navigation to Palette, Type, Motion, and Components, and a persistent motion toggle.

Build these sections in order:

1. **Hero.** Eyebrow “A playful design system for curious humans.” Headline “Make room for messy ideas.” with the middle line indented and “messy” in grape with a hard sun shadow and only a slight rotation. Introduce Ruckus Lab as a fictional workshop studio for big questions, wobbly first drafts, and making. Add “Explore the system” and “Meet the components” actions plus facts for 12 flat colors, an 8pt visual rhythm, and 0 bored buttons. The interactive hero stage is a square composition of overlapping sky, coral, and grape workshop cards, a lime starburst, a sun ticket reading “Try · Tinker · Repeat,” and a lime “Give it a spin” hint. Include a polite play-message region.
2. **Marquee.** A sun-yellow strip with “Draw. Build. Wonder. Repeat.” and starburst separators. Expose one accessible label to assistive technology and hide the duplicated animated tracks.
3. **Palette (`01 / Color`).** Heading “Loud colors. Clear jobs.” Show all 12 colors as native copyable swatch buttons with visible names and hex values, followed by a polite copy-status region. Add three safe-pairing cards: Ink on sun 10.83:1, Ink on lime 12.57:1, and Paper on grape 6.24:1.
4. **Type (`02 / Type`).** Use a sky background with **ink** section index and summary text. Heading “Type that takes up space.” with “space” in a dark ink outline. Include four bordered cards: lime display specimen “Play is the plan.”; paper body specimen “Room for a second draft.”; grape label specimen with paper text; and pink voice/quote card. Show the relevant family, size, weight, leading, and tracking notes.
5. **Shape + rhythm (`03 / Shape + rhythm`).** Heading “Chunky by nature.” Include three foundation cards: four radius jobs (square, soft, chunky, pill); border/depth examples for 3px strong, 2px fine, 6×6 hard, and 10×10 large ink shadows; and an 8pt spacing specimen for 8, 16, 24, 32, 48, 64, and 96px. Add a grape twelve-column grid note with 24px gutters and responsive/single-column annotations.
6. **Motion (`04 / Motion`).** Use an ink section with paper text and pink/lime accents. Heading “Move with intent.” Show Nudge, Pop, and Drift cards with their purpose, duration, and easing. Add an interactive lime motion lab with Nudge/Pop/Drift choices, a preview shape, a visible caption, a visible description, and a polite status region.
7. **Components (`05 / Components`).** Heading “Serious about play.” Include a button lab with primary, secondary, ghost, and disabled examples plus hover/active/focus notes and success/error/in-progress status chips. Add a local badge builder with a labelled invention-name field, lime/coral/sky radio choices, validation, a live status, and a preview badge. Add a workshop tab interface for Ages 6–8, Ages 9–12, and Grown-ups with three complete tabpanels and a short-list save control.
8. **Closing and footer.** Grape closing section headed “Bring the good kind of noise.” with a lime label, sun spark, short fictional-studio statement, and “Back to the playground” action. The ink footer states that Ruckus Lab is fictional and identifies the Playful style specimen.

The three workshop panels are Paper Rocket Studio, Cardboard City Builders, and Clay Creature Club. Each includes a colorful illustrated panel, schedule, description, three concrete inclusions, and its own save button. All names, studios, schedules, and testimonials are invented.

## Interactions

- The header motion button uses `aria-pressed="true"` to mean **paused**. Visible states are “Motion: on,” “Motion: paused,” and, when the system requests reduced motion, “Motion: reduced.” Under reduced motion the control is disabled and labelled “Decorative motion reduced by your system.” Toggling sets `data-motion="paused"` or `running` on the root.
- Pausing suppresses decorative loops and removes active one-shot spin/demo/pop classes while leaving all content and state updates usable. Functional updates must not depend on animation completing.
- Activating the hero stage cycles through short playful messages and replays a 520ms card/spark spin only when motion is running.
- Every swatch copies its exact hex. Use `navigator.clipboard.writeText` only when available in a secure context; otherwise, or after rejection, use a temporary readonly textarea and `document.execCommand("copy")`. Capture the previously focused element, remove the textarea, and restore focus with `focus({ preventScroll: true })`. On success show “Copied”; on failure show a select-the-hex instruction. Always leave the hex visible and announce the result politely.
- Button examples announce which button was pressed and that its visible label/focus state carries the interaction.
- The badge form is local-only and uses `novalidate` with a visible label, helper text, `maxlength="24"`, and `aria-describedby`. Empty input or a name over 24 characters sets `aria-invalid="true"`, reveals a specific inline error, and focuses the field. Valid input is trimmed and repeated whitespace is collapsed. Update the preview with `textContent`, clear the error, announce that nothing was sent or stored, and play one pop only when motion is running. Changing a color radio updates the preview color immediately. The initial preview reads “The Wobble-O-Matic” on lime.
- Implement workshop tabs with `tablist`, `tab`, and `tabpanel` roles; `aria-selected`, `aria-controls`, `aria-labelledby`; and roving `tabindex`. Left/Right arrows wrap, Home/End jump to the ends, and only the selected panel is visible when JavaScript is available.
- Save-workshop controls use `aria-pressed`. Saving one workshop clears the other in-page save states, changes the active label to “On your short list,” and announces the selection; activating it again removes it and announces the removal. This is in-page state only—do not use localStorage or transmit data.
- Motion-lab choices are pressed-state buttons. Selecting one updates the preview shape, caption, description, and polite announcement. Play a one-shot 520ms preview only when motion is running; while paused, show the selected static shape and explain that motion is paused.
- With JavaScript off, show a notice, keep the entire specimen visible, leave all workshop panels readable, and keep `[data-enhance]` helpers disabled. Never leave an empty preview or hide essential content behind scripting.

## Responsive behavior

- Desktop uses the 1320px container, four-column swatch grid, asymmetric section headings, two-column type/component arrangements, and two-part workshop panels.
- At 1100px, tighten heading/nav/shape layouts and let the motion preview span the lab width.
- At 900px, stack the hero, use a two-column section heading, show three swatch columns, make the display type card full-width with the other type cards in two columns, use two shape/motion columns with the last card spanning, and stack the component cards and closing layout.
- At 720px, hide the desktop section nav and keep the motion control aligned to the end of the header.
- At 620px and below, use compact section headings, two swatch columns, single-column type/shape/motion cards, full-width button rows, single-column workshop panels, and stacked footer content. At 390px all text and controls remain readable, primary actions are full width, and workshop tabs may scroll inside their own strip. The page itself must not overflow horizontally.

## Motion and accessibility

- `prefers-reduced-motion: reduce` disables smooth scrolling, stops the marquee and ambient drift, and collapses animation/transition durations to 0.01ms. Hero, badge, and motion-demo actions still update their messages and visual state without movement.
- Use a 4px ink focus outline with 4px offset; use lime focus treatment on dark ink/grape surfaces. Preserve a visible keyboard path through every interactive specimen.
- Maintain the safe contrast pairings in the token table. The sky type section’s index and summary must compute to dark ink and meet at least 4.5:1 against sky.
- Buttons, form controls, motion choices, color choices, and workshop tabs have at least 44px targets. The final workshop tabs are 56px high, standard buttons 48px, and the name field 50px.
- Pair status colors with icons and words. Keep form labels/help/errors programmatically associated, use polite live regions for copy/button/badge/workshop/motion feedback, and expose the marquee as one concise accessible label.
- Do not communicate meaning through rotation, shape, sound, or color alone. All essential information remains available in a static, reduced-motion, or no-JavaScript state.

## Acceptance criteria

- Metadata matches the required facts exactly, including `type: "styles"`, `slug/style: "playful"`, original source, MIT license, `index.html`, `preview.webp`, and `DeepSeek Harness:Step 5`.
- Hero, marquee, Palette, Type, Shape + rhythm, Motion, Components, closing, and footer appear in order with the specified specimens and all 12 swatches.
- Every color matches across `tokens.json`, `DESIGN.md`, CSS tokens, and swatches; DTCG structure and all typography, spacing, grid, shape, shadow, motion, and breakpoint values validate.
- The Type section has a sky background, and both its index and summary use `#24213B` ink with at least 4.5:1 contrast. No muted-on-sky text remains.
- No gradients, glass blur, external assets/fonts/scripts, API calls, tracking, or network requests are introduced; the page works offline.
- Keyboard-only testing reaches and operates the hero stage, copy controls, motion controls, button demos, badge form, workshop tabs, save controls, and motion-lab choices.
- Clipboard denial restores focus to the swatch, removes the temporary textarea, leaves the hex selectable, and announces the manual-copy fallback.
- Badge validation rejects empty and over-24-character names with an associated visible error and field focus; valid names update only the local preview and announce that nothing was sent or stored.
- Workshop tabs support Left/Right/Home/End with correct panel/label/selected-state wiring; save state is mutually exclusive within the page and resets on reload.
- Pausing stops decorative and one-shot animation while preserving messages, selection, validation, and preview updates. Reduced-motion mode starts with “Motion: reduced,” disables the toggle, and leaves a complete static page.
- Layouts have no page-level horizontal overflow at 1440, 768, or 390px; swatches render in four, three, and two columns respectively, and workshop tabs scroll locally when needed.
- `preview.webp` is a fresh 1440×900 render of the final page at no more than 2 MB.
