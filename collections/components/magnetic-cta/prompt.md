# Magnetic CTA — Kinetic Festival Button

Build an original, self-contained static UI component for **Kinetic Festival**, a fictional creative festival. The finished item is a polished interaction study: warm paper, a fine drafting grid, oversized editorial type, a lime magnetic call-to-action, and violet/coral accents. The component must work as a standalone demo opened directly in a browser or served by any static server.

## Delivery and metadata

Deliver `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, `prompt.md`, and a generated 1440×900 `preview.webp`. Use static HTML, CSS, JavaScript, and inline SVG only: no package manifest, dependencies, external fonts, images, scripts, analytics, brand assets, or network requests. All paths must be relative and the runtime must remain local-only.

Use these exact metadata facts:

- Title: `Magnetic CTA — Kinetic Festival Button`
- Description: `A playful, cursor-attracted call-to-action with a traveling sheen, icon morph, press feedback, and an accessible confirmation state.`
- Type: `components`; slug: `magnetic-cta`; category: `buttons`; style: `playful`
- Source: `original`; license: `MIT`
- Entry: `index.html`; preview: `preview.webp`
- Model: `DeepSeek Harness:Step 5`
- Stack: `html`, `css`, `javascript`, `inline-svg`; createdAt: `2026-12-30`

## Final visual system

- Use `--paper: #f3efe6`, `--ink: #191916`, `--muted: #6f6b62`, `--lime: #d9ff43`, `--violet: #6243ed`, and `--coral: #ff6b4a`, with a light color scheme.
- Build a full-viewport stage with `auto 1fr auto` rows for the header, centered hero, and footer. Use `100svh`, fluid padding, and a fixed 72×72px drafting grid that fades toward the bottom. Add restrained coral and violet radial washes behind the content.
- Use a locally available sans-serif stack (`Inter`, `"Helvetica Neue"`, Arial, sans-serif) for interface text and Georgia/Times New Roman serif for the heading; do not download fonts.
- Header: a `k.` circle mark, `Kinetic Festival`, and `Edition 026 · Lisbon`. The brand links to `#top` and has an accessible home label.
- Hero: an uppercase eyebrow `A tiny study in attraction` with a coral dot; the two-line heading `Good buttons` / italic violet `lean in.`; and the lede `A magnetic call-to-action for people who make things move. Come for the curve, stay for the click.`
- The heading uses a fluid `clamp(3.4rem, 9.2vw, 8.8rem)` size, normal serif weight, tight tracking, and `0.82` line-height. Keep the composition centered and editorial rather than card-based.
- Surround the button with two circular field guides: a dashed inner circle and a lower-opacity solid outer circle. They are decorative, pointer-transparent, and scale with the viewport.
- The CTA is an inline-flex lime pill with a 2px ink border, 999px radius, 9px solid ink shadow, 22px label/icon gap, a 42px circular ink icon holder, and padding `20px 24px 20px 34px`. Use `min-width: min(292px, 100%)`, `max-width: 100%`, and content that fits without wrapping. Its computed width must stay stable when the label changes to the longer confirmation copy.
- Keep the hint `Move your cursor. Tap on touch.` beneath the field. Reserve space for the violet confirmation status so announcing a state does not shift the layout.
- Footer: `Made to be pressed`, a small coral separator dot, and `Keyboard friendly`.

## Interaction specification

1. Listen for pointer movement on the magnetic zone, not the whole page. Ignore touch pointers and `prefers-reduced-motion: reduce`.
2. For a mouse or pen pointer, calculate the offset from the zone center, multiply by `0.16`, and clamp X to ±34px and Y to ±24px. Smooth toward the target in `requestAnimationFrame` with a `0.16` interpolation factor; stop scheduling frames once the remaining movement is negligible.
3. Track the pointer within the button as clamped percentage coordinates for a 90px radial white sheen. Reveal the sheen on hover and keyboard focus, and reset the magnetic offset on pointer leave or button blur.
4. On non-touch pointer down, ease the button scale to `0.96`; restore it to `1` on window pointer up. Use `0.22` scale interpolation. Hover raises the solid shadow to 12px and active press lowers it to 4px; the resting shadow is 9px.
5. Hover nudges the arrow 3px to the right. Clicking toggles a local confirmation state without submitting or persisting anything:
   - Default: label `Get your pass`, arrow icon, lime background, ink text.
   - Confirmed: label `You're on the list`, violet background, white text, white icon holder with a violet check, and an 8deg icon rotation. The arrow exits with a small rotate/translate while the check scales into place.
   - Default status: empty. Confirmed status: `Pass reserved. See you under the lights.` Toggling back restores the label and sets `Ready when you are.`
6. Use the final easing palette (`cubic-bezier(0.22, 1, 0.36, 1)`) with approximately 320ms color/background transitions, 420ms icon transitions, 220ms shadow transitions, and a 240ms sheen fade.

## Accessibility and reduced motion

- Use semantic `main`, `header`, `section`, and `footer` landmarks, one `h1`, a real `button` with `type="button"`, and `aria-describedby="buttonHint"`. Decorative icons and dots are hidden from assistive technology.
- Native button behavior must provide Enter/Space activation. Show a 4px violet `:focus-visible` outline with 7px offset, and reveal the sheen on focus as well as hover.
- Put the confirmation message in an element with `role="status"` and `aria-live="polite"` so both confirmation and reset are announced without moving focus.
- Use `#6f6b62` muted ink for small metadata on the `#f3efe6` paper background; verify at least 4.5:1 contrast for normal-size text. Do not use pale accents for essential copy.
- For `prefers-reduced-motion: reduce`, disable the magnetic transform, prevent pointer-driven movement, and reduce transition/animation durations to `0.01ms`. If the preference changes at runtime, reset the offset and scale. Confirmation, keyboard operation, touch taps, and status announcements must still work.
- Touch input must retain tap confirmation but must not trigger magnetic tracking or the non-touch press-scale behavior.

## Responsive behavior

- Support 1440px, 768px, 390px, and 320px widths without horizontal overflow or clipped focus rings.
- At 640px and below, use 20px stage padding, hide the edition label, reduce hero padding, apply `clamp(3.2rem, 17vw, 5.6rem)` to the heading, shrink the field guides, and reduce footer type.
- Keep the CTA inside the available zone width at every size. The confirmation label must not widen the button, wrap awkwardly, or overlap the icon.

## Acceptance criteria

- [ ] All seven delivery files exist; metadata matches the exact facts above; the preview is 1440×900.
- [ ] The initial page renders the specified festival identity, paper/grid background, editorial hero, field guides, lime CTA, hint, and footer with no external requests.
- [ ] Mouse movement produces a smooth offset within ±34px/±24px, the sheen follows the pointer, and leaving the zone returns the button to center.
- [ ] With motion allowed, non-touch press scales the CTA to `0.96`, updates the shadow, and releases cleanly; touch does not magnetic-track or press-scale.
- [ ] Click, Enter, and Space toggle the exact labels, colors, icons, and live status messages, and a second activation restores the default state.
- [ ] The CTA bounding-box width is unchanged before and after confirmation at 1440, 768, and 390px, and the longest label fits at 320px.
- [ ] Keyboard focus is clearly visible, the status is announced politely, and focus is never stolen by the confirmation.
- [ ] Reduced motion removes translation/scale and shortens transitions while preserving confirmation and announcements.
- [ ] The layout remains usable and overflow-free at 1440, 768, 390, and 320px, and the muted metadata meets the required contrast.
