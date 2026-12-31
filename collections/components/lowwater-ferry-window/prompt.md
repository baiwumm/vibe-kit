# Lowwater Ferry — Tide Window Picker

## Goal

Build an original static HTML/CSS/JavaScript component for a fictional island ferry cooperative. The component should make a six-departure tide timetable feel like a physical crossing desk while keeping selection, availability, validation, and confirmation clear.

## Audience and subject

The audience is residents and visitors choosing a ferry crossing between North Quay and Alder Island. The subject is a falling tide that changes which departures can operate. The interface should feel practical, local, and printed rather than like a generic travel dashboard.

## Visual direction

Use the existing `warm-paper` style with a compact, specific palette:

- Oatmeal stage: `#d8d2bf`
- Paper ticket: `#f4eedc`
- Deep ink: `#24332e`
- River green: `#315f63`
- Deep river green: `#23494e`
- Olive limited marker: `#66704c`
- Clay closure marker: `#a64f38`

Use a system serif for the display heading and selected time, and a system sans-serif for controls and body copy. The tide ribbon is the primary visual object. Keep the ticket structured with a route header, chart, time buttons, selected-crossing summary, action row, and receipt. Avoid generic card grids, decorative gradients, all-caps labels, external imagery, and unnecessary motion.

## Required structure

Create `index.html`, `styles.css`, `app.js`, `meta.json`, `README.md`, and this prompt. Do not add a package manifest or external dependencies. Use only relative local assets.

The page includes:

- A skip link and one main landmark.
- A masthead identifying Lowwater Ferry, the route, winter timetable, and date.
- An introduction explaining the falling tide and the closed 09:40 window.
- A form containing a native range, six time buttons, a selected-crossing summary, guidance, error area, submit/reset actions, status region, and local receipt.
- An original inline SVG tide chart with a curve, grid, six markers, and a ferry token.

## Data and states

Use these six fictional windows:

| Time | Name | State | Depth | Crossing | Note |
| --- | --- | --- | --- | --- | --- |
| 06:40 | First bell | Available | 2.4 m | 18 min | Quiet water before the market boats leave. |
| 08:10 | Morning run | Limited | 2.1 m | 22 min | One vehicle space remains on this crossing. |
| 09:40 | Market bell | Closed | 1.6 m | Suspended | The channel is too shallow. Choose 08:10 or a later open window. |
| 12:20 | Midday link | Available | 2.8 m | 18 min | Direct to the north quay. |
| 15:50 | School crossing | Limited | 2.2 m | 24 min | Priority boarding for the island school. |
| 18:30 | Last light | Available | 2.6 m | 20 min | The final crossing before the harbour closes. |

The initial selection is 12:20. The ferry token on the tide ribbon tracks the selected window and stays horizontally centered on the matching SVG tide marker at desktop, tablet, and mobile widths. Closed windows remain selectable for inspection but cannot be held. Limited and available windows can be held. A successful hold shows a deterministic local reference, changes the submit label to **Crossing held**, reveals **Choose another window**, and moves focus to the receipt heading. Changing the selection after a hold clears the receipt and requires a new hold.

## Interaction requirements

- The native range is the core control. Its thumb travel aligns with the six chart markers.
- Dragging, arrow keys, Home, End, and direct time-button clicks all update the same state.
- Update the token position, marker state, badge, selected time/name, depth, duration, availability, note, `aria-valuetext`, and pressed button together.
- Submitting a closed window reveals a specific inline error, announces it, and focuses the error.
- Submitting an available or limited window creates the local receipt and announces the reference.
- The reset action returns to editing, keeps the current selection, and focuses the range.
- Do not use per-frame layout reads, network requests, storage, or server calls.

## Accessibility and responsiveness

- Use semantic headings, a fieldset/legend, native controls, visible focus, and a skip link.
- Provide text equivalents for every colour-coded state.
- Use `role="status"` for routine updates and `role="alert"` for submission errors.
- Ensure the range has a visible focus treatment even though its native thumb is visually hidden.
- Respect `prefers-reduced-motion`.
- Support 1440×900, 768-wide, and 390-wide layouts without horizontal page overflow.
- Keep controls at least 44 px tall where they are primary actions.

## Metadata

Set `type` to `components`, `slug` to `lowwater-ferry-window`, `category` to `forms`, `style` to `warm-paper`, `createdAt` to `2026-12-31`, `stack` to `html`, `css`, `javascript`, and `svg`, `models` to `DeepSeek Harness:Step 5`, `source.type` to `original`, `license` to `MIT`, `entry` to `index.html`, and `preview` to `preview.webp`. Include Chinese `i18n.zh` title and description copy.

## Acceptance criteria

- All six windows update the complete interface correctly.
- Closed-window validation is specific, inline, announced, and focused.
- Keyboard-only users can select, inspect, hold, and reset a crossing.
- The receipt is clearly labelled as local and does not imply a network booking.
- The page has no external assets, network calls, new dependencies, or placeholder content.
- The tide ribbon remains the visual focus at desktop and mobile sizes.
- Reduced-motion users receive the same states without animated transitions.
