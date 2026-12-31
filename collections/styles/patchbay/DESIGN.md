# Patchbay — Signal Routing Design System

## 1. Concept and boundary

Patchbay is an original visual system for interfaces that make connections visible: radio consoles, audio routers, broadcast tools, and other products where a person needs to understand what is connected to what. The central metaphor is a working patch bay, not a dashboard template. Cables, sockets, meters, and instrument labels are structural parts of the language.

The system is delivered as a live specimen rather than a component framework. It demonstrates how the same rules can govern a marketing hero, a palette, typography, a routing diagram, controls, and motion. All branding and copy are fictional and original.

## 2. Design principles

1. **A connection is the hero.** The active route should be the strongest element on the screen. Secondary information recedes until it is needed.
2. **Hardware stays legible.** Panel surfaces are warm and matte. Ink structure, restrained borders, and port geometry do the work that blur and decoration often do elsewhere.
3. **Type has three jobs.** Condensed display type gives the system a voice, body type keeps instructions readable, and monospace type reports measurements.
4. **State is never color alone.** Labels, pressed states, position, and live-region messages repeat the meaning carried by dye.
5. **Motion follows a signal.** Plug, pulse, and settle form one short causal sequence. Decorative or continuous movement is intentionally absent.

## 3. Color system

All colors are flat. Rack and chalk establish the main contrast; live, return, and brass are reserved for routing, confirmation, and measurement.

| Token | Value | Role | Intended pairings |
| --- | --- | --- | --- |
| `color.rack` | `#1D2025` | Primary ink, dark panels, footer, active meters | Chalk text on rack |
| `color.panel` | `#D5D1C5` | Page ground and quiet hardware surfaces | Rack text on panel |
| `color.chalk` | `#F7F3E9` | Light panels, labels, reversed text | Rack text on chalk; chalk text on rack |
| `color.live` | `#C64232` | Active cable, primary action, on-air signal | Chalk large bold text on live; otherwise non-text signal |
| `color.return` | `#1E776E` | Monitor return, selected route, confirmation | Chalk text on return |
| `color.brass` | `#C59A45` | Output ports, meter peak, dark-surface focus | Rack text on brass |

Rules:

- Do not introduce a seventh accent. If a new state is needed, reuse a token and add a label or shape.
- Do not place rack text on live or return. Do not place chalk text on panel or brass. Live surfaces use chalk text only at `1.2rem` or larger with bold weight; use live as a non-text signal elsewhere.
- Live is an active-connection color, not a generic error color.
- Structural grid lines use a low-opacity mix of rack and the current surface rather than a new token.

## 4. Typography

Three SIL Open Font License 1.1 families are self-hosted in `fonts/` so the rack reads with the same letterforms on every operating system and never depends on locally installed fonts.

- **Display:** `'Patchbay Display', 'Arial Narrow', sans-serif` — self-hosted Archivo Variable with `font-stretch: 80%` (80% width axis) for condensed silkscreen presence without losing lowercase clarity.
- **Body:** `'Patchbay Body', 'Helvetica Neue', Arial, sans-serif` — self-hosted Inter Variable covering weights 400–600+ with tabular-friendly proportions.
- **Instrument:** `'Patchbay Mono', 'SFMono-Regular', Consolas, monospace` — self-hosted IBM Plex Mono in weights 400, 500, and 600, including its symbol subset for arrows (`→`) and infinity (`∞`).

All `@font-face` rules use `font-display: block` with `unicode-range` subsetting, and the two variable font files (`archivo-latin-standard-normal.woff2` and `inter-latin-wght-normal.woff2`) are preloaded in `index.html`. No remote font requests are made. License texts live alongside the font files as `fonts/OFL-Archivo.txt`, `fonts/OFL-Inter.txt`, and `fonts/OFL-IBMPlexMono.txt`.

| Role | Size | Weight | Tracking | Line height | Use |
| --- | --- | --- | --- | --- | --- |
| Hero | `clamp(4rem, 8vw, 7.4rem)` | 800 | `-0.055em` | `0.88` | One short statement |
| Section | `clamp(2.4rem, 5vw, 4.6rem)` | 800 | `-0.045em` | `0.95` | Specimen headings |
| Display specimen | `clamp(3.2rem, 7vw, 6.4rem)` | 800 | `-0.055em` | `0.9` | Type-scale demonstration |
| Heading specimen | `clamp(2rem, 4vw, 3.5rem)` | 700 | `-0.035em` | `1` | Secondary statement |
| Body | `1.08rem` | 400 | `0` | `1.55` | Instructions and descriptions |
| Instrument | `0.76rem`–`1.2rem` | 500 | `0.04em` | `1.4` | Values, IDs, measurements |

Display copy stays short and sentence case. Instrument values use tabular numerals. Never set paragraphs in uppercase or use condensed type for long-form reading.

## 5. Layout and spacing

The base unit is `8px`. The spacing scale is `8 / 16 / 24 / 32 / 48 / 64 / 72px`, with a maximum content width of `1280px` and a standard gutter of `24px`.

The desktop page uses a two-column hero: a broad statement on the left and a dark rack readout on the right. Specimen sections alternate between full-width ruled rows and two-column tool layouts. The routing diagram and its controls remain adjacent at desktop width.

Reference behavior:

- **1440px:** six palette columns, two-column hero, routing diagram beside controls.
- **768px:** three palette columns, stacked hero and tool layouts, readable control widths.
- **390px:** two palette columns, single reading column, full-width controls, no horizontal page overflow.

The top bar is sticky. Section anchors reserve enough scroll margin to clear it at desktop and wrapped mobile heights.

## 6. Shape, surface, and elevation

- Panels use a `4px` radius; ports and indicators use `999px`.
- Borders are `1px` for quiet structure and `2px` for panel edges and primary controls.
- Surfaces are matte. No glass blur, image tint, or gradient wash is allowed.
- The hero rack uses a hard, low-opacity rack-colored offset shadow. Other depth comes from borders and inset state bars.
- The routing stage uses a structural 24px grid. It describes alignment; it is not decoration.

## 7. Component anatomy and states

### Buttons

Buttons are native `<button>` or `<a>` elements with a minimum height of `46px` (`40px` for compact header actions), a `2px` rack border, and a `4px` radius. Hover lifts by `2px`; active moves down by `1px`. Dark, live, return, outline, and disabled states are demonstrated.

### Patch sockets and route

The diagram is visual reinforcement; native radio groups expose the same input and output choices to assistive technology. A route is only applied after the Apply patch action or a preset. The status text names both ends of the connection.

### Swatches

Each swatch is a button containing its name and hex value. Copy success or failure is announced through a polite live region. The hex value remains visible when clipboard access is denied.

### Range and switch

The gain range has a persistent label, a visible output, and tabular numeric feedback. The monitor switch uses a native checkbox with a visible focus state and a text status. Neither control sends or receives audio.

### Meter

The output meter is a visual demonstration. Its numeric dB value is the accessible equivalent, and muted state is named in text rather than shown only by reduced opacity.

### Presets

Presets are native buttons with `aria-pressed`. Applying one updates radios, gain, monitor state, the route, the URL, and the status together.

## 8. Motion grammar

Motion uses transform and opacity only. No animation library is required.

| Name | Duration | Easing | Purpose |
| --- | --- | --- | --- |
| Plug | `140ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Seat the connector |
| Meter | `180ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Confirm a control change |
| Route | `360ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Draw the new connection |
| Settle | `520ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Extend the cable and raise the meter |
| Signal pulse | `360ms` | `linear` | Show direction along the connection |

The motion specimen runs once on activation and reports a settled state. `prefers-reduced-motion: reduce` removes travel and smooth scrolling while preserving the final connected state and status message.

## 9. Accessibility requirements

- Keep one `h1`, ordered headings, semantic landmarks, and a skip link.
- Give every interactive element a visible focus indicator; use brass on dark rack surfaces.
- Keep all controls keyboard operable and all targets at least `44px` tall.
- Label radio groups, range inputs, switches, and status regions.
- Never rely on live red, return teal, or meter position alone to communicate state.
- Announce route, preset, monitor, and motion results through polite live regions.
- Preserve readable contrast for every documented text pairing.
- Respect reduced motion and avoid autoplay animation.

## 10. Token-to-code mapping

`tokens.json` is the canonical DTCG source. CSS custom properties mirror the six colors, three font families, spacing, radii, borders, durations, and easing values. Composite type styles in `styles.css` document intended combinations while keeping the tokens reusable.

## 11. Acceptance checklist

- The item is static HTML/CSS/JS with no runtime dependencies, external assets, or external network requests; all fonts are bundled locally in `fonts/`.
- Palette, type, routing, controls, and motion specimens are all present.
- The route and composer state are reflected in URL query parameters.
- Swatches, radios, presets, range, switch, and motion controls are keyboard operable.
- The page renders at `1440`, `768`, and `390px` without horizontal page overflow.
- JavaScript passes `node --check`; tokens validate and every token color appears in this document.
- The repository screenshot workflow creates the `1440×900` preview; the source item does not hand-crop or fabricate it.
