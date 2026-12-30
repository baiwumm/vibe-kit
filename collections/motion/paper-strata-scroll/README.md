# Strata — A Paper-Cut River Journey

Strata is an original scroll-driven motion study about a river crossing five habitats:
headwaters, pine pass, reed meadow, heron marsh, and tidal reach. It is designed as a
self-contained editorial scene for story-led landing pages, digital field notes, and
environmental narratives.

## Concept

The landscape is built like a stack of cut paper: a pale sky and etched sun, distant
mountains, wooded highlands, a winding river, and a dark reed-lined foreground. Warm
cream, moss, clay, ochre, and ink keep the composition quiet while the changing light
moves from morning toward evening.

## Mechanism

- A `320vh` scroll track holds a sticky, full-viewport stage.
- Five inline-SVG depth layers move at different rates through compositor-friendly
  `translate3d` transforms driven by one CSS progress custom property.
- Sky, haze, and sun colors interpolate through five coordinated palettes.
- Habitat captions crossfade at chapter boundaries; a vertical rail shows progress and
  lets visitors jump to a chapter.
- A passive scroll listener only updates a target progress value. A damped
  `requestAnimationFrame` loop writes CSS variables and stops when the scene settles.
- Track geometry is measured on initialization and resize only. The animation loop does
  not read layout, and it suspends while the document is hidden.
- A faint paper veil behind the footer keeps small metadata legible over the dark
  foreground without adding a solid panel.

## Controls

- **Pause / Resume** freezes or resumes the landscape’s visual progress and the
  decorative scroll-cue motion without preventing native page scrolling.
- **Replay** returns to the headwaters with smooth scrolling.
- **Chapter rail** buttons move to the start of each habitat and expose the current
  chapter with `aria-current="step"`.
- All controls are keyboard operable with visible focus rings and at least `44×44px`
  hit areas. Chapter changes are announced through a polite live region.

## Reduced motion

With `prefers-reduced-motion: reduce`, the sticky scroll mechanism is disabled. The
landscape becomes a static composed scene, every habitat caption is displayed in an
editorial grid, and all parallax, caption transitions, and decorative motion are
removed. Playback controls and the chapter rail are hidden because they are not needed.
The static reduced-motion layout does not depend on JavaScript.

## Local run

No package installation or build step is required. Serve this folder with any static
server, for example:

```sh
python -m http.server 8080
```

Then open `http://localhost:8080/`. From the repository root, the normal Vibe Kit workflow
is:

```sh
npm run build -- --slug motion/paper-strata-scroll
npm run preview
```

The generated demo is available at `/motion/paper-strata-scroll/`.

## Assets and fonts

All landscape shapes, the sun, reeds, water, heron, paper boat, and control icons are
original inline SVG. Grain is made with CSS gradients. Typography uses local system
serif, sans-serif, and monospace stacks. There are no external assets, fonts, scripts,
libraries, trackers, or network requests.

## Limitations

- The scene is an illustrative narrative, not a geographically accurate watershed.
- Very short landscape viewports use a more compact caption scale and controls so the
  sticky stage continues to match the viewport height.
- System font metrics vary by platform, so line breaks may shift slightly.
- Pause freezes the artwork, not the browser’s native scroll position.

## Build history

- **2026-12-30:** Topic proposed by the agent and selected by the maintainer via
  unattended batch authorization. Built as an original static HTML/CSS/JavaScript item
  with no third-party generation inputs. `prompt.md` was written from the final
  implementation and acceptance criteria.
- **2026-12-30:** Accessibility review pass darkened clay, field-note, and muted rail
  text to meet normal-text contrast, paused cue drift with the scene, and expanded all
  playback and chapter targets to at least `44×44px`. A subtle bottom paper veil keeps
  footer metadata readable over the foreground artwork.
- Initial build model: `DeepSeek Harness:Step 5`.
