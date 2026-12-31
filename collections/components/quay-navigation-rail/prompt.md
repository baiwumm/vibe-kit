# Quay Navigation Rail — final implementation brief

Build one original static UI component called **Quay Navigation Rail** for a fictional harbor operations workspace. The audience is port operators, dispatchers, and logistics coordinators who need a compact, keyboard-first way to move between five daily work areas.

## Visual direction

Use a precise Swiss International Style composition: a strict grid, warm white surfaces, ink black type, signal red for the active marker, square corners, thin rules, generous alignment, and monospace metadata. Use only system sans-serif and monospace fonts. Draw all icons and the small harbor schematic as original inline SVG. Do not use external assets, fonts, scripts, libraries, analytics, or network requests.

## Required structure

Create a full-viewport component stage with:

1. A compact header containing the Quay wordmark, an original quay mark, a breadcrumb, and static harbor time.
2. A vertical navigation rail with exactly five destinations: Overview, Berths, Vessels, Cargo, and Signals.
3. A sliding signal-red active indicator driven by a CSS custom property.
4. A content region with five pre-rendered panels, one per destination. Only the selected panel is visible.
5. A footer with a small keyboard shortcut hint.

Each destination needs an original inline line icon and a two-digit index. The Overview panel should include three harbor metrics, an original berth schematic, and a short movements list. The other panels should provide concise, fictional previews for berth status, vessel schedule, cargo throughput, and harbor signals.

## Interaction model

- Clicking a destination selects it and reveals its panel.
- `ArrowUp` and `ArrowDown` move focus and selection, wrapping at the first and last destination.
- `Home` selects Overview and `End` selects Signals.
- The active button has `tabindex="0"` and `aria-current="page"`; all other buttons have `tabindex="-1"`.
- Native `Enter` and `Space` activation must continue to work.
- Focus must be clearly visible. Include a skip link to the current content region.
- Keep the breadcrumb, content region label, active button, and a visually hidden polite status message synchronized.
- Do not inject panel HTML with `innerHTML`; toggle pre-rendered panels instead.

## Responsive and motion requirements

- Below 720 px, turn the rail into a five-column horizontal bar with compact icon-and-label buttons.
- Keep the layout free of horizontal overflow at 1440 px, 768 px, and 390 px.
- Allow vertical scrolling when content is taller than the viewport.
- Respect `prefers-reduced-motion` by disabling indicator and panel transitions.
- Use relative paths for the stylesheet and script.

## Metadata and documentation

Provide `meta.json`, `README.md`, `prompt.md`, `index.html`, `styles.css`, and `script.js`. The metadata must identify the item as `components`, slug `quay-navigation-rail`, category `navigation`, style `swiss`, stack `html`, `css`, `javascript`, and `inline-svg`, model `DeepSeek Harness:Step 5`, original source, MIT license, entry `index.html`, and preview `preview.webp`. Include English and Chinese card copy and creation date `2026-12-30`.

The README must explain positioning, structure, keyboard behavior, local run, assets and fonts, responsive behavior, limitations, and build history. The build history must note that the topic was proposed by the agent and selected by the maintainer via unattended batch authorization. Do not create a fake preview; the integration pipeline will generate it.

## Acceptance criteria

- Exactly five destinations are present and all five panels change correctly.
- Mouse click, `ArrowUp`, `ArrowDown`, `Home`, and `End` update selection and focus as specified.
- Roving tabindex, `aria-current`, visible focus, skip link, and live status are implemented.
- The active indicator slides on wide screens and across the horizontal bar on narrow screens.
- No horizontal overflow occurs at 1440, 768, or 390 px.
- No external request, dependency, placeholder, or repository-relative documentation link is present.
- `node --check script.js` succeeds and the scoped repository build succeeds when dependencies are available.
