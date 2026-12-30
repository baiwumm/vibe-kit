# Toast Constellation

Build an original, responsive toast-stack component for **Morrow**, a fictional collaboration tool used by productivity-focused teams. The finished item should feel calm, precise, and quietly confident: warm off-white canvas, pale sage stage, charcoal typography, cobalt info accent, moss success accent, and amber warning accent. It is a self-contained static demo, not a backend notification service.

## Delivery and metadata

Deliver `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, `prompt.md`, and a generated 1440×900 `preview.webp`. Use static HTML, CSS, JavaScript, and inline SVG only. Do not add a package manifest, dependencies, external fonts, images, scripts, analytics, tracking, storage, backend calls, or network requests. Use relative paths and locally available system fonts.

Use these exact metadata facts:

- Title: `Toast Constellation`
- Description: `A calm, auto-dismissing notification stack for a fictional team workspace, with three states, per-toast progress, pause controls, and keyboard support.`
- Type: `components`; slug: `toast-constellation`; category: `feedback`; style: `minimal`
- Source: `original`; license: `MIT`
- Entry: `index.html`; preview: `preview.webp`
- Model: `DeepSeek Harness:Step 5`
- Stack: `html`, `css`, `javascript`, `inline-svg`; createdAt: `2026-12-30`

## Final visual system

- Use a light palette with `--canvas: #f4f4ef`, `--surface: #fdfdfa`, `--ink: #202722`, `--ink-soft: #5f6861`, `--ink-faint: #7b847d`, `--line: #dfe3da`, `--line-strong: #cfd5ca`, `--stage: #ebeee6`, and `--focus: #315fe5`.
- State colors are success `#247356` / tint `#e9f3ed`, info `#3d5fd0` / tint `#edf0fb`, and warning `#a86516` / tint `#faf0df`. Use them for icon holders, state labels, progress, and restrained hover tints; do not rely on color alone because every toast also has a text state label and distinct icon.
- Use a subtle 8px dot grid on the canvas, a 9px dot grid plus a soft white radial wash on the stage, fine borders, and restrained shadows. Avoid glossy SaaS styling and heavy gradients.
- Use local sans-serif (`"Avenir Next"`, Avenir, `"Segoe UI"`, Helvetica, Arial, sans-serif) and monospace (`"SFMono-Regular"`, Consolas, `"Liberation Mono"`, `"Courier New"`, monospace) stacks. Use compact uppercase monospace labels, a 44–62px tightly tracked heading, and a clear toast title/body hierarchy.
- Constrain the page shell to 1320px with fluid inline padding. The header has a circular orbit mark, lowercase `morrow`, and metadata `Component study` / `Feedback / 04`.
- Intro copy: eyebrow `Toast constellation`; heading `Good work,` followed by muted `gently announced.`; body `A calm notification layer for fast-moving teams. Send a signal, watch it settle into the stack, and keep your attention on the work.`
- The trigger panel is a rounded off-white surface titled `Send a signal` with a green `Live` indicator. Its three rows are `Success` / `Saved & synced`, `Info` / `A quiet update`, and `Warning` / `Needs attention`, each with its matching icon and a `1`, `2`, or `3` key hint. Include `Visible for`, a 5/8/12-second select with 8 seconds selected, the note `Applies to new notifications.`, and a dashed `Replay demo stack` button.
- The large `Notification orbit` stage has a `Live preview` kicker, an active-count pill, and a `Clear` button. Its decorative inline SVG contains two rotated ellipses (one dashed), a circle, small star points, connecting lines, and a center dot at 0.58 opacity. Keep the artwork pointer-transparent and behind a centered vertical toast stack.
- Stage hints read `Hover or focus to pause` and `Esc dismisses newest`. Footer copy is `Morrow is a fictional collaboration tool.` and `Local-only demo · no data leaves this page`. Include a readable `noscript` note explaining that JavaScript is required to send, pause, and dismiss notifications.

## Notification content

Use original fictional workspace copy and cycle through these entries independently for each state:

- **Success** — check icon:
  1. `Checklist ready for review` — `Maya moved the final six tasks into Ready. Your launch room is up to date.`
  2. `Comment resolved` — `The note on “Final polish” is closed. Everyone following the thread can see the outcome.`
  3. `Export finished` — `The Spring campaign summary is ready in your workspace downloads.`
- **Info** — info icon:
  1. `Noor accepted your invite` — `The new designer can now edit the Spring campaign workspace.`
  2. `New reply in Launch room` — `Iris left a short reply on the handoff thread. No action is required right now.`
  3. `Weekly digest is ready` — `Twelve quiet highlights from your team are waiting in the Monday digest.`
- **Warning** — warning icon:
  1. `A handoff needs your reply` — `Two comments in Brand direction are waiting on the productivity team.`
  2. `One file could not be attached` — `“Launch-map.fig” exceeded the demo size limit. Try a smaller export.`
  3. `Review window closes today` — `The Spring campaign still has one open review before tomorrow’s handoff.`

Each toast shows its state label, `Just now`, title, message, a descriptive close button, a pause/resume control, a remaining-time readout, and a thin accent progress bar.

## Interaction and lifecycle

1. On load, silently seed one success, one info, and one warning toast in that order. Since each toast is prepended, the visible initial top-to-bottom order is warning, info, success. Seeding must not announce three separate live messages.
2. Clicking a trigger prepends a new toast of that state and advances that state’s copy cycle. Keys `1`, `2`, and `3` do the same; expose them on the trigger buttons with `aria-keyshortcuts`. Ignore shortcut keys when a modifier is held or focus is in an input, select, textarea, or editable element.
3. Keep at most three active toasts. When a fourth is added, dismiss the oldest active toast first. Leaving toasts may finish their exit animation but do not count as active.
4. The duration select offers 5, 8, and 12 seconds, defaults to 8, and affects only newly created toasts. Drive each countdown with a linear Web Animations API progress animation from `scaleX(1)` to `scaleX(0)` over the selected duration; finishing the animation starts auto-dismiss. Refresh the numeric readout every 500ms from the animation’s current time.
5. Pause a toast’s countdown while it is hovered by a mouse, contains keyboard focus, is explicitly paused by the user, is in a hidden document, or has reduced motion enabled. Touch input does not create hover pause; the explicit Pause control must work for touch and keyboard.
6. The explicit control toggles persistent user pause, updates `aria-pressed`, switches between pause/play icons and `Pause`/`Resume` text, and uses a title-specific accessible label such as `Pause auto-dismiss for Checklist ready for review`. While paused, the readout says `Paused`; otherwise it shows whole seconds remaining.
7. Animate entry from 14px down and `scale(0.985)` to rest over roughly 380ms with a 220ms fade. Animate exit 24px right and 5px up at `scale(0.98)`, then remove the node after 280ms. Reflow remaining toasts with a 360ms transform transition so the stack settles smoothly.
8. Provide a per-toast close button. `Esc` dismisses the focused toast when focus is inside the stack; otherwise it dismisses the newest active toast. Do not intercept `Esc` while a native select is focused. Manual dismissal announces the toast title; timeout dismissal does not steal focus or announce a dismissal.
9. `Clear` dismisses every toast, disables itself when no active toasts remain, updates the count to `All clear`, and reveals an empty state with an orbit icon, `All clear.`, and `Send a signal from the panel to start a new stack.`
10. `Replay demo stack` clears immediately without a clear announcement, resets each copy cycle, restores the original three-toast seed, and announces `Demo stack restored with three notifications.`
11. New-toast announcements use the format `State: Title. Message`; manual dismissal uses `Dismissed: Title`; clear-all uses `All notifications dismissed.` Clear the polite live region and set the next message after 40ms so repeated messages are announced reliably.

## Accessibility

- Use a semantic ordered list with `aria-label="Notifications"`, one list item and article per toast, unique heading/message IDs, and `aria-labelledby`/`aria-describedby` on each article.
- Give each close button a title-specific label (`Dismiss notification: <title>`). Hide decorative SVG icons and the progress bar from assistive technology; the numeric timer and pause state convey the same information textually.
- Include a visually hidden `role="status"`, `aria-live="polite"`, `aria-atomic="true"` region for announcements. Do not move focus when a toast arrives or times out.
- If a dismissed toast contained focus, move focus to the newest remaining toast’s close button, or to the first trigger when the stack is empty. If Clear removes the focused toast, return focus to `Replay demo stack`.
- Show a 3px `#315fe5` focus outline with 3px offset on links, buttons, and the select. Keep all controls keyboard-operable and retain comfortable target sizes, including 58px trigger rows and 36px desktop / 32px mobile close buttons.
- Use the reviewed `--ink-soft: #5f6861` for toast metadata, including the state-adjacent `Just now` text and the remaining-time readout, on the `#fdfdfa` toast surface. Verify these small labels reach at least 4.5:1 contrast; do not regress them to the fainter decorative ink.

## Reduced motion

- For `prefers-reduced-motion: reduce`, shorten CSS transitions/animations to `0.01ms`, remove toast translate/scale for both entry and exit, skip stack-reflow animation, and remove leaving nodes immediately.
- Pause every auto-dismiss countdown while reduced motion is active. Disable the pause button, show `Paused`, and expose the explanatory label `Auto-dismiss paused for reduced motion: <title>`. Keep manual close, Clear, Replay, focus handling, live announcements, and keyboard shortcuts fully usable.
- Respond to runtime changes in the motion preference and update all existing toasts, not only future ones.

## Responsive behavior

- Support 1440px, 768px, 390px, and 320px widths without horizontal overflow.
- Above 900px, use a 300–350px intro/trigger column beside the orbit stage. Between 901px and 1050px, fix the side column at 310px and reduce the heading to 49px.
- From 621px through 900px, use one workspace column; place the intro copy and trigger panel side by side above the stage, with a 620px minimum stage height.
- At 620px and below, stack the intro and panel, use 16px page padding, compact the header, reduce the panel/stage radii, narrow the toast stack to `calc(100% - 28px)`, stack the stage hints vertically, and stack the footer. At 360px and below, hide the header metadata and trigger key hints without removing their keyboard functionality.
- Keep toast titles, messages, timers, and controls readable at every width; never clip the progress bar or focus outline.

## Acceptance criteria

- [ ] All seven delivery files exist; metadata matches the exact facts above; the preview is 1440×900.
- [ ] The page renders the Morrow identity, specified palette, trigger panel, orbital artwork, footer, and a silent three-toast seed in warning/info/success visual order.
- [ ] Triggers and keys `1`/`2`/`3` prepend the correct state, cycle the specified copy, respect editable-field/modifier guards, and enforce the three-active-toast limit.
- [ ] The 5/8/12-second setting affects only new toasts; progress and numeric time track the same animation and auto-dismiss starts on completion.
- [ ] Mouse hover, focus, explicit pause, hidden-document state, and reduced motion each freeze the correct countdown without pausing unrelated toasts; Resume, when enabled, restores the remaining time.
- [ ] Entry, exit, and reflow match the specified motion; close, `Esc`, Clear, Replay, count, and empty state behave as described.
- [ ] Semantic list/article relationships, unique IDs, descriptive labels, visible focus, polite announcements, and post-dismissal focus return work with keyboard and assistive technology.
- [ ] Reviewed toast metadata and timer text meet 4.5:1 contrast on the toast surface, and state is never communicated by color alone.
- [ ] Reduced motion removes movement, skips reflow, removes exits immediately, pauses auto-dismiss, disables the pause control with explanatory text, and preserves manual controls.
- [ ] Layouts remain readable and overflow-free at 1440, 768, 390, and 320px with the specified breakpoint changes.
- [ ] The demo makes no network requests and uses no external assets, third-party brands, persistence, or runtime services.
