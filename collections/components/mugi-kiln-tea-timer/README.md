# Mugi Kiln — Steep Ritual Tea Timer

A quiet Wabi-Sabi tea steep timer built as a single centered stoneware tablet on an unbleached paper stage. It pairs four loose-leaf steep curves with a hand-brushed ink progress ring, a three-pour infusion stepper, synthesized stoneware bowl chimes, a compact floating stage capsule, and a copy-ready standalone TSX drawer.

## Run locally

```bash
npm install
npm run dev
```

For a production build, run `npm run build` and serve `dist/`. Vite uses `base: './'`, so the built demo also works from a nested subpath. Node 20.19+ or 22.12+ is required. Fonts are bundled locally and the page makes no runtime network requests.

## Stack

- Vite 8.4, React 19.3, TypeScript 7.1 and Tailwind CSS 4.3 via `@tailwindcss/vite`
- Cormorant Garamond 400/500/600 (plus 500 italic) for the title, countdown, seal numerals and tasting notes; DM Sans 400/500/600 for controls; IBM Plex Mono 400/500 for temperatures, steep curves and vessel metadata — all self-hosted through `@fontsource` latin subsets
- `lucide-react` for Play, Pause, RotateCcw, Bell, Volume2, VolumeX, SlidersHorizontal, Code2, Copy, Check and X; the kiln seal mark is original inline SVG
- Pure Web Audio API synthesis with no audio files; original SVG brush filter and ink ring

## What is implemented

- **Pure paper stage** — Full-viewport solid `#F2EDE3` canvas with no navbar, hero copy, sidebar, footer, grain border, vignette or attribution. The card is centered with generous negative space; the only floating element is the corner capsule. On mobile the stage reserves bottom room so the card and capsule never collide.
- **Stoneware card and two-panel composition** — A `max-w-200` (800 px) `#FBF8F1` tablet with a 28 px radius, 1 px kiln-ash border, soft warm elevation, and CSS container queries. Above a 42 rem content width it becomes an asymmetric two-panel composition (dial left, controls right); narrower widths stack into one column. At 1440 px the card is 800×479 px; at 390 px it is 366×702 px with zero horizontal overflow.
- **Header and vessel note** — A terracotta kiln seal with an original leaf glyph, the `Mugi Kiln / Stoneware Tea Room` eyebrow, the Cormorant Garamond `Steep Ritual` title, and monospace vessel metadata (`160 ml shiboridashi`, `4 g leaf · soft water`).
- **Four leaf profiles with three-pour curves** — A recessed 2×2 leaf shelf on `#EEE7D8` with raised stoneware active tile, moss indicator dot, temperature and full three-steep curve:
  - `Dew Grass` — 76°C / 169°F, 50 s · 25 s · 60 s
  - `Shade Veil` — 58°C / 136°F, 95 s · 35 s · 80 s
  - `Plum Ember` — 90°C / 194°F, 42 s · 52 s · 75 s
  - `Roasted Husk` — 96°C / 205°F, 32 s · 45 s · 62 s

  Initial state is `Dew Grass`, first infusion, `00:50`, paused at 100% progress with the complete brushed ring visible. Switching leaves keeps the selected pour and immediately loads that leaf's steep duration and tasting note; switching infusions loads the matching steep from the current leaf.
- **Hand-brushed Enso progress ring** — A 248-unit SVG with 24 compass ticks, a raw-clay track, and a masked brush group containing a moss/ink/ochre wash, a soft bleed, paper streak, charcoal outer calligraphy, inner hairline, bristle lines, and a small ink bead at the moving brush tip. Organic edges come from a localized `feTurbulence` + `feDisplacementMap` filter with a `-15%..130%` filter region and `overflow-visible`, so no edge is clipped. The mask stroke unwinds continuously with the timer. At 00:00 a single 1.4 s moss ripple expands from the ring perimeter.
- **Infusion stepper and controls** — Three 44 px-minimum infusion buttons show roman seal numerals, pour names and seconds; the active pour is a dark ink pill. Leaf tiles are 44 px minimum on phones and 56 px at the desktop container width. The action row holds a 48 px charcoal `Begin steep` / `Pause` / `Resume` / `Steep again` pill, a `Reset` pill and a `Hear the bowl` bell button. A status line reports quiet/running/held/complete state plus `1× real time` or `5× preview`.
- **Timer engine** — `requestAnimationFrame` drives remaining time at 1× or 5× pace, converting `performance.now()` deltas so returning to a background tab catches up rather than silently losing time. Under `prefers-reduced-motion: reduce`, state and ring progress update once per second, the ripple is hidden, and transitions collapse. Pause preserves the exact remaining time; completion stops the loop, shows `00:00` and `The leaf has opened` inside the ring, increments the ripple key, and plays the bowl chime when unmuted.
- **Synthesized acoustics** — `src/lib/ceramicAudio.ts` creates a lazy singleton `AudioContext` only inside a user gesture. The bowl chime uses a 384 Hz root with a detuned twin (+7 cents), 576 Hz fifth, 768.8 Hz octave, 1152 Hz shimmer and 1538 Hz air partial, each with an 18 ms mallet onset and exponential decays up to 2.8 s, plus a short band-passed mallet noise. Leaf and infusion changes play a dry bamboo tap (320→250 Hz over 30 ms plus a quiet reed click). All nodes disconnect on `ended`; audio errors stay silent.
- **Mute and bell semantics** — The stage mute toggle silences automatic completion chimes and bamboo taps. The in-card bell always previews the bowl; in the demo, pressing it while muted also flips the stage toggle back to unmuted through `onRequestUnmute`.
- **Floating corner capsule with `data-vf-stage-chrome`** — The outer wrapper is fixed at `bottom-4 right-4` (16 px inset) with `z-30` and the exact `data-vf-stage-chrome` attribute. It holds one 38 px stoneware capsule with Mute/Unmute, `Controls` and `Code` triggers. In an embedded iframe the chrome is not rendered and the card scales into the safe band between the gallery overlays using the container-query desktop layout.
- **Controls popover** — Fixed at `right-4 bottom-15.5` (62 px above the bottom edge), `w-74` (296 px) capped to `calc(100vw - 24px)`. It offers Timer Pace (`1× Real-Time` / `5× Preview`), Temperature (`°C` / `°F`), Ring Ink Tone (`Moss` / `Sumi` / `Clay`) and `Reset defaults`. It fades and scales in over 200 ms, moves focus to the dialog, closes on Escape, outside pointer-down or the close button, and returns focus to the `Controls` trigger when dismissed by keyboard or button.
- **Copyable TSX drawer** — A right-edge drawer up to 540 px wide on a deep ink surface, with a 260 ms slide-over, dimmed blurred backdrop, header file name, stack strip, line-numbered syntax-highlighted source, footer line count and format. `Copy TSX` uses the Clipboard API with a selection-based fallback, shows `Copied` / `Select & copy`, announces the result politely and selects the source if both copy paths fail. Escape, backdrop click and the close button dismiss it; Tab/Shift+Tab stay inside the drawer; focus returns to the `Code` trigger.
- **Standalone TSX assembly** — `src/lib/exportTsx.ts` imports the real card, ring, hook, types and audio sources with Vite `?raw`, strips their local imports and exports, injects the current `teaCardContent` JSON, and prepends a single React + `lucide-react` import block. The exported `SteepRitualCard.tsx` is a single-file React 19 + Tailwind CSS v4 component; the card injects its own deduplicated `<style href="mugi-kiln-steep-ritual" precedence="default">` block for font stacks and reduced-motion motion rules. The assembly asserts that every part is import-free and that exactly one default export exists.

## Content and structure

- `src/content.ts` — every user-facing string and leaf profile, keyed as `documentMeta`, `teaCardContent` and `stageContent`. Swap values here without touching components.
- `src/types/tea.ts` — leaf, infusion, tone, pace, unit and copy types.
- `src/components/WabiSabiTeaTimerCard.tsx` — the standalone-ready timer card; receives only optional `pace`, `unit`, `inkTone`, `muted`, `onRequestUnmute` and `className` props and imports no chrome.
- `src/components/BrushProgressRing.tsx` — the calligraphic SVG ring and ripple layer.
- `src/components/StageCornerChrome.tsx` — the fixed `data-vf-stage-chrome` wrapper and capsule triggers.
- `src/components/ControlsPopover.tsx` — settings dialog with outside-click and Escape handling.
- `src/components/CodeDrawer.tsx` — copyable source drawer with focus trap and clipboard fallback.
- `src/lib/ceramicAudio.ts`, `src/lib/exportTsx.ts`, `src/lib/highlightTsx.ts` — audio synthesis, TSX assembly and a small deterministic TSX lexer that renders tokens as plain React spans.
- `src/hooks/useReducedMotion.ts` — live `prefers-reduced-motion` subscription.

## Accessibility and reduced motion

Native buttons carry `aria-pressed` for leaf, infusion and setting choices; focus-visible rings use moss green with a 2 px offset. The countdown uses `role="timer"` with `aria-live="off"`, while a separate visually hidden `role="status"` region announces leaf, infusion, pause, resume and completion without reading every tick. The controls popover is a labelled dialog; the code drawer is a modal dialog with a Tab trap and focus restoration. Text contrast was checked against the actual backgrounds: stone ink `#6E6559` is 5.40:1 on the card, 4.65:1 on the recessed tray and 4.91:1 on the stage; secondary meta `#766C5F` is 4.85:1 on the card; terracotta `#A45F40` is 4.62:1 on the card and 4.62:1 against seal numerals; charcoal-on-stone primary text is 14.9:1. Reduced motion disables the ripple, fade/breathe/pulse animations, popover and drawer motion, smooth ring resets and transitions, and switches the timer to one update per second.

## Source, assets and licenses

- Fonts: Cormorant Garamond, DM Sans and IBM Plex Mono from Fontsource, all SIL Open Font License 1.1, bundled locally as latin woff2 subsets.
- Icons: `lucide-react` (ISC) for interface icons; the kiln seal glyph and brush ring are original inline SVG.
- Audio: synthesized in the browser; no recordings or audio files.
- Imagery: no raster images, external URLs, analytics, trackers or API keys.
- `Mugi Kiln`, the tea names, tasting notes and vessel copy are fictional and original to this entry.

## Build history

- **2026-12-28 — original build.** The initial request arrived with a third-party VibeFather prompt (CC BY-NC 4.0) and a reference screenshot. Repository policy in `docs/licensing.md` forbids using that class of prompt or screenshot as generation input for a new MIT entry, so none of its text, copy, layout, assets or screenshots were copied into the repository. The item was rebuilt from an independently written original brief (`source.type: "original"`): a new fictional studio (`Mugi Kiln`), new tea profiles and copy, a new `#F2EDE3` / `#FBF8F1` / `#5E7058` / `#A45F40` palette, a two-panel container-query card, a new layered Enso ring and bead, a new Web Audio bowl and bamboo synthesis voice, a 38 px corner capsule carrying `data-vf-stage-chrome`, a settings popover with three ink tones, and a single-file TSX export assembled from the live source. `prompt.md` was written from this final build and describes the shipped behavior and acceptance checks.
- Verification was run with the repository's official commands plus browser checks at 1440×900, 768×900, 390×844, 360×800 and 320×844 (no horizontal overflow and no card/capsule overlap), keyboard and focus checks, audio scheduling probes, reduced-motion sampling, embedded iframe fit, and an isolated consumer compile/build of the exported TSX.

## Known limitations

- Timer and settings state are intentionally in-memory only; reloading returns to `Dew Grass`, first pour, 1× pace, °C and Moss ink.
- Web Audio requires a user gesture and a browser with `AudioContext`; otherwise the timer and ring still work and chimes stay silent.
- The exported TSX targets React 19 + Tailwind CSS v4 + `lucide-react`; it injects its own font stacks, so Cormorant Garamond / DM Sans / IBM Plex Mono are used when the host app loads them and fall back to system serif/sans/mono otherwise.
- The gallery live iframe is a scaled desktop composition because the iframe is only about 417 px wide; the top-level stage and standalone export render at native 1:1 scale.
