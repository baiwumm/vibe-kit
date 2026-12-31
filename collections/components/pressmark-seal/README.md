# Pressmark — Hold-to-Seal Reading Room Request

An editorial hold-to-confirm request button for a fictional rare-books reading room. Press and hold the circular seal while a vermilion ink ring closes, release after the full circle to stamp a numbered call slip, or lift early to cancel.

## What it is for

Pressmark is a component-stage demo for deliberate confirmation: irreversible or consequential actions that deserve a moment of attention rather than a single click. It fits archive and library request desks, reservation holds, destructive-action confirmations, and any interface where a hold-to-confirm control should feel printed and composed rather than mechanical. The reading room, the volume, the reader, and the slip number are fictional; the demo is local-only and dependency-free.

## Areas and components

| Area | Contents | Key interactions |
| --- | --- | --- |
| Editorial column | Eyebrow, serif headline, deck paragraph, three-step legend, colophon note | Explains the hold rhythm and keyboard shortcuts |
| Call slip | Slip number, volume record, pressmark, reader, desk, perforation, seal button | Slip number updates when a fresh slip is prepared |
| Seal button | Circular seal with progress ring, two half-arc captions, centre label | Press and hold, release to stamp, Esc or early release cancels |
| Stamp impression | Textured vermilion seal with the reading-room emblem and slip number | Appears when a full ring is released; reduced-motion shows it without the press-in motion |
| Status and reset | Live status line, keyboard hint, "Prepare a fresh slip" button | Announces state changes; reset increments the slip number and restores idle |

## Defaults and rules

- Hold time is 1.2 seconds; the ring fills clockwise from the 12 o'clock notch.
- The seal arms at 100% and waits for release; releasing before the ring closes cancels with an "unsealed" message.
- Esc cancels while holding or armed; window blur, focus loss, or pointer cancel interrupts the hold.
- Keyboard: Space or Enter starts and completes a hold; both are prevented from triggering native button clicks.
- The stamp shows the current slip number; "Prepare a fresh slip" increments it (0417 → 0418 …) and restores idle.
- `prefers-reduced-motion: reduce` removes the stamp press-in transform, hover lift, and drain animation; the ring still reports progress.
- All state lives in memory; nothing is stored or sent.

## Run it

Static item, no package or build step. Serve `collections/components/pressmark-seal/` with any static server, or use the generated gallery demo after `npm run build`:

```bash
npm run build -- --slug components/pressmark-seal
npm run screenshot -- --slug components/pressmark-seal
```

## Stack and accessibility

Semantic HTML, modern CSS, and vanilla JavaScript. The seal is a native button with a stable accessible name that updates at the armed state and is described by the keyboard hint; a polite live status region announces holding, armed, cancelled, and sealed states. Focus is visible on the seal and reset controls, the stamped state moves focus to "Prepare a fresh slip", and all controls are keyboard operable.

## Assets and credit

The open-book emblem, favicon, stamp impression, seal ring, paper grain, and all lettering are original inline SVG/CSS created for this item. Fonts use local system stacks only. No external images, fonts, scripts, or network requests are used.

## Known limits

- The request desk is a fictional demonstration; no request is stored, sent, or logged.
- Slip numbers advance only in memory and restart at 0417 on reload.
- The demo is in English; the gallery card carries a Chinese localization through `i18n.zh`.
- The stamp's ink texture uses SVG filters; browsers without SVG filter support show the stamp as clean vector shapes.

## Build history

- 2027-01-01: Initial build by StepCode · DeepSeek V4.1 Flash. Topic proposed by the agent in the coarse-directive flow and selected by the maintainer (`pressmark-seal`); built from the selected card.
- 2027-01-01: Maintainer accepted the demo and requested finalization. `prompt.md` was calibrated against the final build and acceptance criteria (ring captions, responsive details, `i18n.zh` card copy, preview commands), and the draft PR was marked ready for review.
