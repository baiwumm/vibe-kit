# Museum of Almost Useful Things

A five-slide, static exhibition deck for a fictional museum devoted to inventions that are charming, specific, and just a little too late to be useful. The visual direction borrows from bold museum graphics: oversized ink type, primary paper colours, sticker-like labels, hand-drawn object studies, and a bright yellow gallery map.

## Sections

1. **Cover** — an illustrated vitrine of the museum's four signature objects.
2. **Exhibits** — a switchable object label for the Self-Warming Teacup, Two-Left-Hands Umbrella, and Plant-Watering Alarm Clock.
3. **Gallery hall** — five connected rooms with distinct object highlights and a visual route.
4. **Support the museum** — membership cards, operating principles, and the fictional acquisition promise.
5. **Opening night** — a local-only visit planner, dress guidance, and a printable ticket.

## Controls

- Use **Previous**, **Next**, arrow keys, Page Up/Down, Home/End, or Space to move through slides.
- Press **I** or choose **Index** to open the native slide-index dialog.
- Press **R** or choose **Run exhibition** for timed playback; press again to pause.
- Choose an exhibit or gallery room to update its detail panel and pressed state.
- Choose a party size and tour slot, then submit the visit planner to receive an on-page ticket. The planner does not transmit or persist data.
- Slide URLs support direct links such as `#exhibits` and `#hall`.
- On pointer devices, horizontal swipes on the stage move between slides.

## Accessibility

- Slides are semantic labelled sections; inactive slides use the `hidden` attribute.
- The deck exposes a polite live status for slide changes, autoplay state, and planner results.
- All controls are native buttons, links, selects, and radio inputs with visible focus styling.
- The slide index uses the native dialog element and restores focus after closing.
- Reduced-motion preferences disable timed autoplay and replace transforms/transitions with immediate state changes.
- Colour is reinforced by text, labels, shape, and pressed states; the layout does not rely on hover.

## Run locally

From the repository root:

```sh
npm run build -- --slug templates/museum-of-almost-useful-things
npm run preview
```

Open the local URL printed by the preview command and navigate to the item path.

## Verify

```sh
npm run validate
npm run screenshot -- --slug templates/museum-of-almost-useful-things --check --verify-preview
npm run check:gallery
```

The preview is captured by the repository screenshot script at 1440×900; do not crop or edit it by hand.

## Assets

All artwork is original inline SVG embedded in `index.html`. The item uses system fonts and ships without external images, web fonts, packages, analytics, or network requests.

## Limitations

The museum, collection, membership programme, and visit planner are fictional demonstrations. The planner keeps its result only in the current page and does not reserve a real ticket. Timed playback is a linear presentation aid rather than a narrated slideshow.

## Build history

- 2026-12-31 — Initial static implementation by Step 5 through DeepSeek Harness.
- Topic proposed by agent; selected by the maintainer at human review on 2026-12-31 (initially built under the requester’s explicit unattended batch authorization).
- Pre-acceptance self-review and polish: verified with `npm run validate`, `npm test`, full build, `npm run screenshot -- --check --verify-preview`, `npm run check:gallery`, and Playwright browser checks for keyboard navigation, focus retention, `aria-pressed` semantics, text/focus contrast (AA), reduced-motion switching, and 1440/768/390 geometry. Refinement model raw ID: `hallucodex/kimi-k3.2-flash` (canonical display name `Kimi K3.2 Flash`); `meta.models` retains only the initial-build model per spec. `prompt.md` was subsequently regenerated from this accepted build after maintainer review on 2026-12-31.
- **2026-12-31 — Final acceptance and `prompt.md` calibration:** topic proposed by the agent, selected by the maintainer; accepted after review on 2026-12-31 (选题由 Agent 提案、维护者选定，brief 构建后按成品校准). Human visual review by the maintainer passed on 2026-12-31. `prompt.md` was regenerated from the final accepted implementation and acceptance criteria with `meta.json` metadata inlined verbatim and standalone text without repository-relative links. `meta.json`, `README.md`, and `prompt.md` provenance were aligned; demo markup, styles, and behavior are unchanged from the approved build, so the committed `preview.webp` remains fresh.
