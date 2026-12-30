# Field Sheet Drawer

Build an original, responsive field-note drawer component for a fictional ecology survey kit. The visual direction should feel like a real paper field sheet: warm recycled paper, graphite typography, moss-green accents, red-pencil annotation details, a binder clip, and a quiet marsh-map stage behind the modal. Avoid glossy SaaS styling, glassmorphism, gradients that look synthetic, and third-party assets.

## Core behavior

1. Use a native modal `<dialog>` as the overlay. On load, show the drawer open so the component is immediately visible. Provide a visible stage trigger to reopen it after dismissal.
2. At desktop widths, present a right-aligned paper drawer about 480px wide. At mobile widths, turn it into an edge-to-edge bottom sheet with rounded top corners and safe-area padding.
3. Support pointer drag dismissal from the top handle. Close only when the user drags beyond a meaningful distance or flicks downward with enough velocity. Do not make the entire sheet draggable, and do not interfere with text selection, scrolling, or form controls.
4. Close via the explicit close button, Escape, or a click on the backdrop outside the sheet. Restore focus to the opener after closing. Respect `prefers-reduced-motion`: disable drag motion and transitions while retaining every close mechanism.
5. Include a short editable note form: title, observation text, selectable tags, recorder/conditions/plot metadata, and a save button. Autosave drafts to `localStorage` with a debounce, flush pending edits when the drawer closes, and restore the cached draft on reopen. Announce save state through an `aria-live` status region with explicit success and failure copy. Storage failures must not crash the demo or claim a successful save.

## Visual and content requirements

- Create the survey dashboard and all artwork locally with CSS and inline SVG. No external fonts, images, libraries, analytics, or network requests.
- Include a stylized estuary transect map with observation points, a compact notes ledger, species/plot/water metrics, and restrained field-notebook typography.
- Make the drawer feel physical but readable: subtle paper grain, fine rules, a binder-clip detail, and a small amount of rotation on decorative stamps or clips only.
- Keep text content coherent and fictional. Use the title “Field Sheet Drawer” and a short description about tactile paper, responsive bottom-sheet behavior, native modal semantics, and cached local drafts.
- Support 1440px, 768px, and 390px layouts without horizontal overflow. Ensure form controls have visible keyboard focus, the drag handle is not the only way to close, and the close button and tag controls have at least 44px touch targets. Keep small stage text at WCAG AA contrast; the final stage treatment uses `#4F554A` on `#D9D0BD` for 5.02:1.

## Delivery

Deliver a static component with `index.html`, `styles.css`, `script.js`, a generated 1440×900 `preview.webp`, `meta.json`, `README.md`, and this standalone prompt. The component must remain self-contained and must not depend on repository-root packages or runtime services.
