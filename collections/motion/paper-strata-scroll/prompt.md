# Strata — A Paper-Cut River Journey

## Goal

Create an original, zero-dependency static motion item called **Strata**: a scroll-driven
paper-cut landscape narrative that follows one river through five habitats. The audience
is designers and writers who want a restrained, literary scroll mechanism for an
environmental story, digital field journal, or editorial landing page.

## Deliverable

Build a standalone `index.html`, `styles.css`, and `script.js` with relative local
references. Include complete `meta.json`, `README.md`, and `prompt.md` documentation.
The metadata must identify a `motion` item in category `scroll`, style `warm-paper`, with
English and Chinese card copy, the stack `html`, `css`, `javascript`, `inline-svg`, an
original source declaration, MIT license, and preview entry `preview.webp`.

## Visual direction

Use warm paper cream, muted moss, clay, ochre, and deep ink. Pair elegant literary
system serif headings with small uppercase sans or monospace field-note labels. Suggest
cut paper through flat layered silhouettes, slightly irregular contours, restrained
texture, and soft shadow-free color transitions. Add subtle grain with CSS only.
Use a faint paper veil behind the footer so small metadata remains legible over the
dark foreground without introducing a solid panel.

Compose five original inline-SVG depth layers:

1. Sky, etched sun, and faint paper clouds.
2. Distant mountain ridges with snow highlights and small pines.
3. Wooded highlands, moss hills, and a clay-colored meadow.
4. A winding river with pale water highlights, banks, grasses, a heron, and a small
   paper boat.
5. A dark foreground with reeds, cattails, and framing riverbanks.

The first 1440×900 view must feel complete and beautiful without scrolling: clear
wordmark, readable opening caption, visible sun, layered hills, and a strong river
leading line. At 768 and 390 pixels wide, preserve the composition and eliminate
horizontal overflow.

## Structure and narrative

Use a roughly `320vh` scroll track with a sticky full-viewport stage. Present five
chapters in order:

1. **Headwaters** — “The river remembers.”
2. **Pine pass** — “A quieter current.”
3. **Reed meadow** — “Room to wander.”
4. **Heron marsh** — “The water listens.”
5. **Tidal reach** — “Nothing ends at the edge.”

Each chapter has an uppercase habitat label, serif heading, short literary sentence,
and compact field-note metadata. Only the active chapter is visible in the animated
layout.

## Motion and controls

- Drive all five depth layers from one normalized scroll progress value with distinct,
  restrained parallax distances.
- Interpolate sky and sun colors from morning cream and ochre toward a muted clay
  evening as the journey progresses.
- Move the sun slightly downward and reduce its scale over the full scroll.
- Crossfade captions and update a vertical progress rail and chapter counter.
- Provide chapter-jump buttons with accessible names and `aria-current="step"`.
- Provide Pause/Resume and Replay controls. Pause freezes landscape progress and the
  decorative scroll-cue animation while native scrolling remains available; Replay
  smoothly returns to the beginning.
- Use a passive scroll listener and a damped `requestAnimationFrame` loop. Do not read
  layout in the animation frame. Measure track geometry only on initialization and
  resize, cache repeated values, and stop the loop when the target is reached.
- Suspend animation work when the document is hidden.
- Keep all motion transform-based and avoid continuous full-screen repaint effects.

## Reduced motion and accessibility

When `prefers-reduced-motion: reduce` is active, render a static composed landscape and
show all five captions in a responsive editorial grid. Disable parallax, sun movement,
caption transitions, and decorative animation; hide playback controls and the chapter
rail. The static reading layout must remain available without JavaScript.

Use semantic landmarks, one level-one heading, sensible heading order, visible keyboard
focus, interactive hit areas of at least `44×44px`, and a polite live announcement for
chapter changes. Keep normal text at WCAG AA contrast of at least `4.5:1` against its
paper background, including small clay and muted field-note labels.

## Constraints

- Do not use external images, fonts, scripts, libraries, analytics, trackers, API keys,
  or network requests.
- Use only original inline SVG and CSS-generated texture.
- Do not copy third-party templates, prompts, screenshots, brand assets, or protected
  characters.
- Keep all item files inside the item directory and use relative asset paths.
- Do not add placeholders or unfinished sections.

## Acceptance criteria

- `node --check script.js` exits successfully.
- The item builds with the repository’s static-item build command.
- Browser checks at 1440×900, 768×390, and 390×844 report no console errors, failed
  resources, external requests, or horizontal overflow.
- Scrolling updates parallax, light, captions, counter, and rail from headwaters to
  tidal reach.
- Pause freezes both landscape progress and cue drift, Resume catches up to the current
  scroll position, Replay returns to the start, and chapter buttons navigate correctly.
- Playback and chapter controls have at least `44×44px` hit areas, and all small normal
  text reaches at least `4.5:1` contrast against the paper background.
- No layout reads occur inside the animation frame.
- Reduced-motion mode shows the full static scene and all captions with no parallax or
  decorative motion.
- README documents concept, mechanism, controls, reduced motion, local run, assets and
  fonts, limitations, and the maintainer-selected agent-proposed topic history.
