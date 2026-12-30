# Toast Constellation

Build an original, responsive toast-stack component for **Morrow**, a fictional collaboration tool used by productivity-focused teams. The component should feel calm, precise, and quietly confident: warm off-white canvas, pale sage stage, charcoal typography, cobalt info accent, moss success accent, and amber warning accent. Avoid glossy SaaS styling, heavy gradients, external assets, and third-party brand references.

## Core experience

1. Create a beautiful demo stage with a compact trigger panel on the left and a notification orbit on the right. Seed three notifications on load so the component is immediately legible: one success, one info, and one warning.
2. Provide trigger buttons for all three states. Each click prepends a new toast with original fictional workspace copy. Keep at most three active toasts; the oldest exits when a fourth arrives.
3. Give every toast a visible progress bar and a selectable 5-, 8-, or 12-second auto-dismiss duration. Duration changes apply to new notifications.
4. Pause a toast’s timer on mouse hover and whenever keyboard focus enters it. Include an explicit pause/resume button for touch and keyboard users, plus a manual close button.
5. Animate toast entry, exit, and stack reflow smoothly. Include clear-all and replay-demo controls, a dynamic active count, and a friendly empty state.
6. Support keyboard shortcuts `1`, `2`, and `3` for the three trigger states, and `Esc` to dismiss the newest toast or the focused toast when focus is inside the stack.

## Accessibility and resilience

- Use a semantic notification list, unique toast heading/description IDs, descriptive button labels, and a visually hidden polite live region for new and dismissed notifications.
- Keep focus visible. After removing a focused toast, move focus to the next toast’s close button or back to the first trigger when the stack is empty.
- Respect `prefers-reduced-motion`: remove enter/exit movement and pause auto-dismiss timers while retaining manual dismiss, pause-state feedback, replay, and all keyboard controls.
- Pause timers while the document is hidden. Do not steal focus when a toast times out.
- Keep touch targets comfortable, normal-size metadata at WCAG AA contrast, and all controls operable without a pointer.

## Visual and content requirements

- Use only static HTML, CSS, and JavaScript with no dependencies, external fonts, images, scripts, analytics, or network requests.
- Draw all icons and orbital decoration locally with inline SVG or CSS. Use relative asset paths.
- Keep every brand, person, message, and workspace detail fictional and original. Include a small footer noting that Morrow is fictional and the demo is local-only.
- Support 1440px, 768px, and 390px widths without horizontal overflow. At tablet widths, place the intro and trigger panel side by side above the stage; at mobile widths, stack them and keep toast controls clear of the copy.
- Use restrained shadows, fine borders, generous spacing, and a minimal system-font hierarchy. The notification stack should remain the visual focal point.

## Delivery

Deliver `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, this standalone `prompt.md`, and a generated 1440×900 `preview.webp`. Metadata must use `$schema: "../../../schema/template.schema.json"`, type `components`, slug `toast-constellation`, category `feedback`, style `minimal`, source `original`, model `DeepSeek Harness:Step 5`, license `MIT`, entry `index.html`, and preview `preview.webp`. The item must remain self-contained and must not depend on repository-root packages or runtime services.
