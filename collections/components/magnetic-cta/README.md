# Magnetic CTA — Kinetic Festival Button

A playful static component study for a fictional creative festival. The call-to-action leans toward the pointer, carries a soft traveling sheen, and resolves into a confirmation state without losing its shape.

## Run

Open `index.html` directly, or serve this folder with any static server.

## Interaction

- Move the pointer near the button to pull it across a small magnetic field.
- Hover or focus to reveal the sheen and arrow nudge.
- Press to compress the button; click or press Enter to toggle the confirmation state.
- Touch devices keep the button stable and use the same confirmation interaction.
- `prefers-reduced-motion` disables magnetic movement and shortens transitions.

## Implementation

Static HTML, CSS, and JavaScript with inline SVG. Pointer movement is smoothed in `requestAnimationFrame`; no dependencies, external assets, or network requests are used.

## Known limitations

- Confirmation is a local demo state; the form does not submit or persist data.
- Magnetic movement is pointer-only and is disabled for reduced-motion preferences.

## Asset provenance

All graphics, icons, textures, and motion are original CSS or inline SVG created for this specimen. No third-party images, fonts, scripts, or brand assets are used.

## Build history

- 2026-12-30: Initial original build. Topic selected by the agent without maintainer confirmation; final prompt to be calibrated after acceptance.
- 2026-12-30 — Topic proposed by the agent, selected by the maintainer; accepted after review. `prompt.md` regenerated from the final implementation.
