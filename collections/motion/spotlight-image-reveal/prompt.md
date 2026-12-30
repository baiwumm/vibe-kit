# Build Parapet — Casa Vela Spotlight Reveal

Create an original static editorial motion item for Vibe Kit titled **Parapet — Casa Vela Spotlight
Reveal**. The finished page is a visual essay for **Parapet**, a fictional independent architecture
journal. Its central interaction is a soft cursor-led spotlight that reveals the colour and detail
hidden inside a measured architectural drawing.

Deliver `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, `prompt.md`, and a
pipeline-generated `preview.webp`. The item must be dependency-free and self-contained.

## Required metadata

Use these exact catalog facts in `meta.json`:

```json
{
  "$schema": "../../../schema/template.schema.json",
  "type": "motion",
  "slug": "spotlight-image-reveal",
  "title": "Parapet — Casa Vela Spotlight Reveal",
  "description": "An editorial architecture-journal plate where a soft cursor-led radial mask reveals the colour and detail of an original coastal-house SVG drawing, with parallax, keyboard control, touch fallback, and replay.",
  "category": "hover",
  "style": "editorial",
  "tags": [
    "spotlight",
    "mask-reveal",
    "parallax",
    "architecture",
    "editorial",
    "hover",
    "keyboard",
    "touch"
  ],
  "i18n": {
    "zh": {
      "title": "Parapet — Casa Vela 聚光显现",
      "description": "建筑杂志式的原创海岸住宅矢量图，通过柔和径向遮罩、视差、键盘与触摸控制逐步揭示色彩细节。"
    }
  },
  "createdAt": "2026-12-30",
  "stack": [
    "html",
    "css",
    "javascript",
    "inline-svg"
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

The relative `$schema` value above is required for the repository copy; when this brief is used
outside the repository, its canonical standalone URL is
`https://raw.githubusercontent.com/baiwumm/vibe-kit/main/schema/template.schema.json`.

The preview is generated from the final page at 1440×900 by the repository preview pipeline; do
not hand-crop or substitute another image.

## Editorial concept and layout

Present one journal spread on warm paper (`#f2eee5`) with dark green-black ink (`#242b26`), muted
grey-green secondary text (`#697067`), and terracotta (`#a34d37`) as the single accent. Use thin
rules, generous editorial spacing, a large serif headline, and compact monospaced labels. Use local
system serif, sans-serif, and monospace stacks only.

Include:

- A masthead with an original Parapet wordmark, the note
  `A journal of spaces, thresholds & quiet light`, and `Issue N° 07 / Winter 2026`.
- A kicker reading `Visual essay — No. 07`.
- The headline `A house tuned to the horizon.`
- A short dek introducing the fictional **Casa Vela** on the imaginary **Cape Serein** coast and
  inviting the reader to move across the plate.
- Four project facts: Casa Vela, Studio Noll, Cape Serein, and `Light / mass / shade`.
- A **Replay light** button and the note `One drawing. Two ways of seeing.`
- A large bordered interactive plate and a colophon identifying the project as fictional and the
  vector study as original.

On desktop, place the introduction to the left of the plate. At 980 px and below, stack the essay
and use a two-column introduction where space allows. At 620 px and below, return the introduction
to one column and make the Replay button full width. The layout must remain usable without
horizontal overflow at 1440, 768, and 390 px.

## Artwork

Create two aligned, original inline SVG layers with the same `1200×760` viewBox and
`preserveAspectRatio="xMidYMid slice"`:

1. **Base layer:** an accessible monochrome architectural elevation on a faint drafting grid.
   Include a low coastal house, cantilevered upper volume, tall arched opening, shaded terrace,
   reflecting pool, cypress trees, small human figures, sun, horizon lines, and drafting annotations.
   Give this SVG a meaningful `<title>` and `<desc>`.
2. **Colour layer:** the same geometry rendered with warm plaster, terracotta, muted sea green,
   dark glass, golden sunlight, water reflections, and subtle grain. Keep every architectural edge
   aligned with the base layer so colour appears to emerge from the drawing. Hide this duplicate SVG
   from assistive technology with `aria-hidden="true"`.

No external images, fonts, icons, libraries, analytics, or network requests are allowed.

## Stage chrome and semantics

Make the plate a focusable `role="group"` with an accessible name and `aria-describedby` pointing to
screen-reader instructions. Include:

- Top-edge plate label `Plate 01 / Casa Vela` and mode label `Light study`.
- Bottom-edge scale bar and a live `X NNN / Y NNN` coordinate readout.
- A small circular reticle at the light position.
- Context-sensitive hints: `Move to cast light`, `Arrow keys move the light`, or
  `Tap the plate to cast light`.
- A screen-reader instruction paragraph and a separate polite status region.

Use semantic `header`, `main`, `section`, `footer`, heading, description list, and button elements.
The base SVG carries the accessible artwork description; the colour duplicate does not create a
second announcement.

## Standards-compliant mask and interpolation

Apply a soft radial mask to the colour layer with standard `mask-image` and a `-webkit-mask-image`
fallback. The gradient must be feathered from opaque at the centre to transparent at the edge,
using these stops: black at 0%, 98% black at 34%, 62% black at 61%, and transparent at 100%.

Feed the mask centre and radius from CSS custom properties. Interpolate the numeric spotlight
position and radius in JavaScript with `requestAnimationFrame`, then write the interpolated values
to those custom properties. Do not rely on CSS transitioning the `mask-image` function itself. The
colour layer may fade with a 260 ms opacity transition while active.

If masking is unsupported, preserve a graceful fallback: the active colour layer appears unmasked
at full opacity rather than disappearing.

## Interaction behavior

### Pointer

- Activate only for mouse input while reduced motion is off.
- On pointer enter or move, normalize the pointer position to the plate, clamp it to 0–1, activate
  the colour layer, and ease the light toward that position.
- Update the X/Y readout from the rounded normalized position without announcing every coordinate.
- Use subtle opposing parallax: the base layer shifts up to 8 px left/up and 6 px up/down against
  the pointer, while the colour layer shifts by the opposite amounts.
- On mouse leave, fade the reveal and ease parallax back to neutral unless keyboard or replay mode
  currently owns the interaction.

### Keyboard inspection

- Activate on visible keyboard focus while reduced motion is off, using the current/default light
  position rather than forcing it to the centre.
- Arrow keys move the light by 6.5% of the plate; `Shift` plus an arrow moves it by 14%.
- `Home` centres the light at 50% / 50%.
- `Enter` or `Space` starts replay.
- `Escape` hides the light, leaves keyboard mode, and blurs the plate.
- Show a visible terracotta focus ring and the keyboard-specific hint.
- Pointer/touch input and keyboard focus or arrow/`Home` input cancel an in-flight replay;
  `Enter`/`Space` starts a fresh replay.

### Touch fallback

Use tap-to-place rather than drag. A non-mouse pointerdown while reduced motion is off places the
light at the tapped point, focuses the stage, activates the reveal, and announces that another tap
will move the light. Repeated taps move the light. Keep `touch-action: manipulation` so normal page
scrolling is not suppressed, and show the touch hint for coarse/no-hover pointers.

### Replay

The **Replay light** button and keyboard replay action run a 2800 ms light sweep along a quadratic
Bézier path from `(0.17, 0.58)` through `(0.48, 0.12)` to `(0.83, 0.46)` with ease-in-out cubic
timing. Pulse the radius during the sweep and apply slightly stronger opposing parallax. Announce
when replay starts and completes. Pointer/touch input and keyboard focus, arrow, or `Home` input
take over cleanly.

## Radius, motion loop, and reduced motion

- Start the light at 68% / 44%. Compute the resting radius as
  `clamp(min(stage width, stage height) × 0.37, 130px, 285px)` and recalculate on resize.
- Use frame-rate-independent exponential smoothing for manual movement. Cap large frame deltas and
  stop requesting frames once the current values reach their targets.
- Under `prefers-reduced-motion: reduce`, show the full colour plate immediately with no mask,
  parallax, spotlight motion, or replay animation. Pointer, touch, and keyboard light inspection are
  intentionally bypassed in this mode.
- The Replay button remains operable in reduced motion; it keeps the full colour plate visible and
  announces that animation is disabled.
- Listen for preference changes. Enabling reduced motion cancels replay and reveals the full plate;
  disabling it returns to the idle spotlight state. CSS must also suppress transitions, animations,
  and smooth scrolling under reduced motion.

## Responsive details

- Above 980 px: two-column essay with a stage height clamped between 520 px and 680 px.
- At 980 px and below: hide the masthead note, stack the essay, arrange the introduction in two
  columns, and clamp the stage height between 470 px and 590 px.
- At 620 px and below: use one introduction column, a full-width Replay button, a stage height of
  `min(128vw, 520px)` with a 430 px minimum, compact stage chrome, and a stacked colophon. Hide the
  stage mode label and scale bar while retaining the coordinates.
- Support a minimum viewport width of 280 px and prevent horizontal overflow at 1440, 768, and 390 px.

## Technical constraints

- Static HTML, CSS, and JavaScript only; no package files, dependencies, external assets, web fonts,
  network requests, analytics, tracking, API keys, or personal data.
- Use relative local references to `./styles.css` and `./script.js`.
- Keep both SVG compositions inline and original. Do not copy third-party prompts, source, or assets.
- Keep animation work focused on custom properties, transform, and opacity, and avoid unnecessary
  DOM work in the animation loop.
- Keep the deliverable self-contained and do not edit shared repository files.

## Acceptance criteria

- `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, `prompt.md`, and the generated
  1440×900 `preview.webp` exist, and `meta.json` validates with the exact required facts above.
- Two aligned original SVG layers render without external resources; the base layer has an accessible
  title/description and the colour duplicate is hidden from assistive technology.
- Mouse movement reveals colour through the feathered standard/prefixed radial mask, updates the
  coordinate readout, and produces restrained opposing parallax; mouse leave fades the reveal.
- The mask centre and radius are interpolated through JavaScript-updated custom properties, not by
  transitioning the `mask-image` function, and unsupported masking degrades to full colour.
- Keyboard focus is visible; arrows, `Shift` + arrows, `Home`, `Enter`, `Space`, and `Escape` behave as
  described, with appropriate hints and status messages.
- Touch taps place and move the light without drag or scroll suppression.
- Replay follows the specified 2800 ms curved path, announces start/completion, and yields to manual
  pointer/touch or keyboard focus/arrow/`Home` input.
- Reduced motion at load or changed live shows the complete colour plate immediately with no mask,
  parallax, or replay animation; the Replay button still gives clear status feedback.
- Layouts have no horizontal overflow at 1440, 768, or 390 px, and the responsive changes match the
  breakpoints above.
- The page has no console errors, failed resources, or external requests.
- `node --check script.js` exits successfully.
- `prompt.md` remains standalone, with no repository-relative links, temporary-file references, or
  third-party prompt/source/assets.
