# Build brief — pressmark-seal

## What to build

Build `pressmark-seal`, a single-screen component-stage demo for a **hold-to-confirm seal button** in a fictional rare-books reading room called **The Ashby Reading Room**. The item type is `components`, category `buttons`, style `editorial`. It is a static, dependency-free HTML/CSS/JS page (no package.json, no build step, no external requests).

### Audience and purpose

- Audience: readers and librarians at a fictional rare-books reading room, and product teams looking for a deliberate confirmation pattern for consequential actions.
- Purpose: make an irreversible confirmation feel ceremonial and printed rather than mechanical. The visitor prepares a call slip and seals it by pressing and holding a circular vermilion seal until the ink ring closes, then releasing to stamp it.

### Page structure (single screen at 1440×900, stacking on smaller widths)

1. **Masthead** — open-book emblem + `PRESSMARK` wordmark, centre line `The Ashby Reading Room · Rare Books & Manuscripts`, right line `Call slip Nº 0417 · Ground floor`; double hairline rule below.
2. **Editorial column (left)** — mono eyebrow `Hold-to-confirm · Request slip` with a short vermilion rule; large serif headline `Call up the volume, then seal the slip.` (second line italic, vermilion full stop); deck paragraph explaining the press-hold-release rhythm; three-row numbered legend (01 Press & hold, 02 Wait for the full circle, 03 Release to stamp); italic colophon note about deliberate confirmation.
3. **Call slip card (right)** — printed-form styling: overline, serif `Call Slip` title, `Nº 0417` number; double rule; fields Volume (`Tides of the Northumbrian Coast`, italic; `Privately printed, Newcastle · 1887 · Two volumes, folded charts`), Pressmark (`PR–A 417.2` in mono), Reader (`E. M. Hartley`), Desk (`North Gallery · 14`); a perforation row with edge notches and the label `Seal to request`; the seal button; a live status line; a keyboard hint; a `Prepare a fresh slip →` reset button (hidden until sealed); slip footer `Reading room only` / `Return by 16:30`. A figure caption sits under the card: `Fig. 1 — Call slip and seal button · hold 1.2 s, release to stamp`.
4. **Page footer** — `Pressmark — a fictional reading room`, `Component study · Buttons / Editorial`, `MMXXVII`.

### Visual direction

- Editorial print aesthetic: warm laid paper ground (`#ece3d0`) with soft radial light, faint ruled lines, and a multiply paper-grain overlay; slip card in lighter stock (`#fcf8ed`) with a hairline border and a soft warm shadow; ink is warm near-black (`#1e1a15`); one accent only — cinnabar vermilion (`#b23a22`, deep `#8e2a16`).
- Typography: system serif stack (Iowan Old Style / Palatino / Georgia fallbacks) for headline, prose, slip title and volume; monospace stack (ui-monospace / Cascadia / Menlo / Consolas) for every micro-label, code, and number. Uppercase mono labels with wide tracking; serif italic for emphasis.
- The seal button is a 240-unit SVG composition: an outer vermilion progress ring (r=104) with a small start notch at 12 o'clock, two half-arc mono captions on r=88 (`THE ASHBY READING ROOM` over the top arc, `RARE BOOKS & MANUSCRIPTS` under the bottom arc) whose letter-spacing is fitted to the arc on the running font, a pale inner disc (r=70) with a hairline inner ring and a soft blurred shadow beneath it, and a centred serif italic word (`Hold` / `Release`) over a small mono caption (`To seal` / percentage / `To stamp` / `Unsealed`). While holding, a vermilion wash fades in over the disc proportional to progress. The stage scales between 200 and 244 px.
- Stamped state: the button fades and shrinks away; a vermilion rubber-stamp impression takes its place — outer ring r=104, inner ring r=90, serif caps `THE ASHBY READING ROOM` on the top arc and `REQUEST RECEIVED` on the bottom arc, an original open-book emblem flanked by two small diamonds, and `Nº 0417` in mono — rotated −6°, roughened and patchily inked with an SVG `feTurbulence` + `feDisplacementMap` + grain mask filter.

### Key interactions and states

- **idle**: ring track only, centre `Hold` / `To seal`, status `Press and hold until the ring closes, then release.`, hint `Hold Space or Enter · Esc cancels`.
- **holding**: pointerdown (primary button, primary pointer) or Space/Enter keydown (ignore key repeat) starts a 1.2 s requestAnimationFrame fill; ring sweeps clockwise from the notch; centre caption shows `0%` → `100%`; button presses in (scale 0.972); status `Keep holding — the ink ring is closing.`; pointer capture is used for touch and mouse.
- **armed**: at 100% the ring completes, glow appears, centre changes to vermilion `Release` / `To stamp`, status `Ring closed. Release to stamp the slip.`, accessible label becomes `Release to stamp the slip`.
- **stamped**: releasing while armed stamps the slip — stamp impression lands with a 240 ms press-in (scale 1.16→1, rotate −1°→−6°), button disabled and faded, status `Sealed — request Nº A–0417 is logged for the North Gallery desk.`, hint hidden, `Prepare a fresh slip →` shown and focused.
- **cancelled**: releasing before the ring closes, pressing Esc (while holding or armed), window blur, keyboard focus loss, or pointer cancel all cancel: ring drains to zero (280 ms ease-out; instant under reduced motion), centre shows `Unsealed`, and status explains the specific reason (early release, Esc, interrupted); after 1.2 s it settles back to idle copy.
- **reset**: `Prepare a fresh slip` increments the slip number (0417 → 0418 …) in the masthead, slip header, and stamp, restores idle, hides the stamp/reset, and focuses the seal button.
- Native click is never used to confirm; Space/Enter keydown and keyup are prevented so the browser does not scroll or synthesize clicks. Right-click context menu is suppressed on the seal for touch long-press reliability.

### Accessibility and motion constraints

- Native `<button>` for the seal with a stable accessible name; inner visual text is `aria-hidden`; the visible status line is a polite live region (`role="status"` `aria-live="polite"`) updated only at state transitions, never per frame; the keyboard hint is wired via `aria-describedby`.
- Visible `:focus-visible` outlines on the seal (circular, offset 6 px) and reset button; focus moves to the reset button after stamping and back to the seal after resetting.
- Semantic landmarks and headings (`header`, `main`, `section`, `article`, `aside`, `footer`; one `h1`, slip `h2`, legend `h2`s), description list for slip fields, decorative SVGs hidden from assistive technology.
- Responsive at 1440 / 768 / 390 px with no horizontal overflow: two-column grid above 1080 px, single centred column below; at ≤720 px the masthead wraps, headline clamps down, and the seal scales; at ≤420 px the slip number moves to its own masthead line and the slip fields drop to two columns.
- `prefers-reduced-motion: reduce`: transitions collapse, hover lift is removed, the stamp appears at its final rotation without scale-in, and the ring drain is instant; ring progress itself still reports the hold.

### Technical constraints

- All files live in `collections/components/pressmark-seal/`: `index.html`, `styles.css`, `app.js`, `meta.json`, `README.md`, `prompt.md`, `preview.webp`.
- No dependencies, no external fonts/images/scripts, no network requests, no storage, no analytics; favicon is an inline SVG data URI.
- `meta.json`: type `components`, category `buttons`, style `editorial`, tags `buttons`, `hold-to-confirm`, `letterpress`, `seal`, `interaction`, stack `html`, `css`, `javascript`, source `original`, license `MIT`, and optional `i18n.zh` gallery-card copy (Chinese title `Pressmark — 古籍阅览室按住盖印按钮` and a matching one-sentence description).
- Generate the preview with the repository screenshot commands after building; it must be 1440×900 WebP:

  ```bash
  npm run build -- --slug components/pressmark-seal
  npm run screenshot -- --slug components/pressmark-seal
  ```

## Acceptance checks

- The page renders cleanly at 1440, 768, and 390 px with no console errors, failed resources, external requests, or horizontal overflow.
- Idle screen shows the masthead, editorial column, and call slip with the seal button on one 1440×900 screen with balanced composition.
- Pressing and holding the seal (pointer or Space/Enter) fills the vermilion ring over 1.2 s; releasing after the full circle stamps the slip, swaps the button for the textured stamp impression, updates the status with the slip number, and focuses `Prepare a fresh slip`.
- Releasing early cancels with an "unsealed" ring drain and an explanatory status; Esc cancels while holding or armed; blur/pointer-cancel interrupts safely.
- `Prepare a fresh slip` increments the slip number in all three places (masthead, slip header, stamp) and returns the seal to idle.
- With `prefers-reduced-motion: reduce`, the stamp appears without scale/rotate motion and the ring drain is instant, while progress feedback still works.
- Keyboard-only operation is complete with visible focus rings; the live status announces each state transition.
- No external requests, fonts, images, storage, or tracking are used; preview is fresh and 1440×900.
