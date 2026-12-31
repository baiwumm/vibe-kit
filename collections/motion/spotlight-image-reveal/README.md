# Parapet — Casa Vela Spotlight Reveal

An editorial motion specimen for **Parapet**, a fictional independent architecture journal.
The page presents Casa Vela, an imagined coastal house, as a measured monochrome plate. A soft
spotlight follows the pointer and reveals an aligned colour illustration underneath, turning the
drawing into a small act of visual exploration.

## What it is for

- A visual-essay hero or editorial feature that rewards pointer exploration without navigation.
- A reference for a soft radial `mask-image` reveal rather than a draggable before/after split.
- A compact example of pointer, keyboard, touch, replay, parallax, and reduced-motion states in
  one static interaction.

## Structure and key interactions

| Area | Contents | Behavior |
| --- | --- | --- |
| Journal masthead | Original Parapet wordmark, issue line, and fictional publication note | Static editorial framing |
| Essay introduction | Serif headline, project dek, four project facts, and Replay button | Replays a curved light path across the plate |
| Monochrome plate | Original inline SVG elevation with grid, hatching, cypress trees, terrace, and pool | Base layer shifts gently against the pointer |
| Colour plate | Aligned original inline SVG with warm plaster, terracotta, sea green, and reflected light | Revealed only inside a feathered radial mask; shifts subtly in the opposite direction |
| Stage chrome | Plate label, scale, live X/Y readout, and input hint | Hint changes for pointer, keyboard, and touch input |

### Controls

- **Pointer:** enter and move across the plate to position the light; leaving fades the reveal.
- **Keyboard:** focus the plate, then use arrow keys to move the light. `Shift` increases the step,
  `Home` centres it, `Enter` or `Space` replays, and `Escape` hides the light.
- **Touch:** tap any point on the plate to place the light; tap again to move it.
- **Replay:** the button and keyboard replay action sweep the spotlight along a curved path.
- **Reduced motion:** the full colour plate is shown immediately, with parallax and replay
  animation disabled.

## Run it

Static files only. Open `index.html` directly, or build the item from the repository root:

```bash
npm run build -- --slug motion/spotlight-image-reveal
npm run screenshot -- --slug motion/spotlight-image-reveal
```

The demo uses relative `./styles.css` and `./script.js` paths and works under the gallery's
two-level demo route.

## Assets and credit

All HTML, CSS, JavaScript, copy, branding, and both architectural SVG compositions are original
work in this MIT repository. The project, people, publication, and location are fictional. No
images, fonts, icons, scripts, or other assets are fetched from the network; typography uses local
system serif, sans-serif, and monospace stacks.

## Accessibility and known limits

- The plate is focusable, exposes instructions and a polite status region, and has a visible
  focus ring. Keyboard operation mirrors the pointer mechanism.
- Touch uses tap-to-place rather than drag, so the page does not need to suppress scrolling.
- The soft mask uses standard `mask-image` with a `-webkit-` fallback. Browsers without mask
  support show the colour layer at full opacity while active.
- The artwork is deliberately illustrative vector geometry, not a photograph or construction
  document.

## Build history

- **2026-12-30:** Built from an original brief. Topic selected by the agent without maintainer
  confirmation; topic not confirmed. `prompt.md` was written from the final implementation and its
  acceptance criteria; no third-party prompt or reference asset was used.
- 2026-12-30 — Topic proposed by the agent, selected by the maintainer; accepted after review. `prompt.md` regenerated from the final implementation.
