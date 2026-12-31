# Aerostat Lab — Reacquisition Beacon

## Goal

Build an original static HTML/CSS/JavaScript feedback component for a fictional research-balloon ground station. One button should run a signal-acquisition sweep and move the interface through standby, scanning, weak signal, locked, and lost states with clear visual and accessible feedback.

## Audience and subject

The audience is a flight-operations team recovering research balloon B-17 “Mistral”. The subject is a direction-finder scope searching a 25 km recovery sector. The interface should feel like a purposeful cyanotype instrument panel, not a generic dashboard or neon sci-fi toy.

## Visual direction

Use the existing `blueprint` style with a compact, specific palette:

- Blueprint field: `#082b3b`
- Deep blueprint: `#061f2b`
- Panel blue: `#0b3243`
- Chalk paper: `#e4e7d8`
- Muted blue-grey: `#9bb4b7`
- Mint receiver trace: `#9bd6c0`
- Amber weak carrier: `#e0b35a`
- Clay lost signal: `#e58b73`

Use a system condensed sans-serif for display type, a system sans-serif for UI copy, and a monospace stack only for actual telemetry and coordinates. The radar plate is the primary visual object. Keep the telemetry column quiet and let the sweep, blip, progress, and state copy carry the feedback.

## Required structure

Create `index.html`, `styles.css`, `app.js`, `meta.json`, `README.md`, and this prompt. Do not add a package manifest or external dependencies. Use only relative local assets.

The page includes:

- A skip link and one main landmark.
- A masthead identifying Aerostat Lab, ground station 03, and local simulation mode.
- A compact console heading and a two-column instrument layout.
- A direction-finder panel with an original inline SVG radar, range rings, compass ticks, sweep wedge, signal blip, coordinates, and state badge.
- A telemetry column with balloon identity, altitude, heading, drift, last contact, labelled native progress, status message, one action button, and a five-state sequence.

## States and timing

| State | Scope | Progress | Signal | Message |
| --- | --- | --- | --- | --- |
| Standby | Quiet scope, faint blip | 0% | — | Ready for a new sweep. |
| Scanning | One clockwise sweep | 8% | Searching | Sweeping the recovery sector. |
| Weak signal | Amber pulsing carrier at 247 degrees with the sweep beam held on that bearing | 48% | −84 dBm | Weak carrier found at 247 degrees. Holding the sweep. |
| Locked | Mint carrier at 247 degrees inside the recovery corridor with the wide sweep sector parked across that carrier bearing | 100% | −61 dBm | Signal locked. Balloon B-17 is inside the recovery corridor. |
| Lost | Faint clay carrier | 100% | No carrier | Signal lost. Try another sweep. |

Use deterministic outcomes: the first acquisition locks, the second loses the signal, and later attempts alternate. Normal timing reaches the weak state after 850 ms and the terminal state after 2700 ms. Under `prefers-reduced-motion`, use 160 ms and 520 ms without animated sweep or pulse effects.

## Interaction requirements

- The native **Reacquire signal** button starts one acquisition.
- During acquisition, set `aria-disabled="true"`, change the label to **Scanning…**, and ignore repeat activation while preserving focus.
- Update the scope, badge, signal strength, progress, status message, and `aria-current` state together.
- On lock, change the action to **Reacquire again**. On loss, change it to **Try again**.
- If reduced-motion preference changes during acquisition, finish the pending deterministic result immediately.
- Do not use random outcomes, per-frame layout reads, network requests, storage, or server calls.

## Accessibility and responsiveness

- Use semantic headings, a labelled native progress element, a native button, visible focus, and a skip link.
- Give the SVG a title and description, and duplicate all changing state information in text.
- Announce routine state changes with `role="status"` and `aria-live="polite"`.
- Mark the scope `aria-busy` during acquisition and expose the busy button with `aria-disabled`.
- Use `aria-current="step"` for the current state and never rely on colour alone.
- Respect `prefers-reduced-motion`.
- Support 1440×900, 768-wide, and 390-wide layouts without horizontal page overflow.
- Keep the primary action at least 44 px tall.

## Metadata

Set `type` to `components`, `slug` to `balloon-reacquisition-beacon`, `category` to `feedback`, `style` to `blueprint`, `createdAt` to `2026-12-31`, `stack` to `html`, `css`, `javascript`, and `svg`, `models` to `DeepSeek Harness:Step 5`, `source.type` to `original`, `license` to `MIT`, `entry` to `index.html`, and `preview` to `preview.webp`. Include Chinese `i18n.zh` title and description copy.

## Acceptance criteria
- One button starts a complete, deterministic acquisition sequence.
- Standby, scanning, weak, locked, and lost states are visually distinct and available as text.
- Progress, signal strength, badge, scope, status message, and state sequence stay synchronized.
- Keyboard-only users can start and repeat acquisitions without losing focus.
- Reduced-motion users receive the same outcomes without animated sweep or pulse effects.
- The page has no external assets, network calls, new dependencies, random outcomes, or placeholder content.
- The radar remains the visual focus at desktop and mobile sizes.
