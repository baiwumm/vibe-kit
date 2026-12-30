# Blueprint Design Language

## Philosophy

Blueprint is a design language for fictional maritime engineering instruments: tide-gate controls, survey terminals, pump-station monitors, and maintenance logs. It borrows the visual logic of a working drawing rather than the decoration of a dashboard. Every screen should feel measured, legible, and calm under pressure. Cyanotype depth establishes the instrument ground; paper white creates a readable drawing sheet; drafting cyan describes structure; signal amber marks a decision that needs human attention.

The system is deliberately original. Its hierarchy comes from dimension lines, registration marks, numbered figures, title blocks, and the contrast between a dense technical ground and a quiet sheet of paper. It does not imitate a real manufacturer, a third-party design system, or a specific historical blueprint. The maritime references are fictional and the diagrams are explanatory graphics, not engineering instructions.

Use Blueprint when a product needs to communicate precision without becoming cold. Keep the interface sparse, label measurements explicitly, and let one amber signal carry the most important exception. Avoid decorative waves, rounded consumer cards, gradient glamour, and ornamental iconography: the drawing itself is the identity.

## Color

The palette is small enough to remember and specific enough to reuse. Hex values are normative and match `tokens.json` exactly.

| Token | Value | Role |
| --- | --- | --- |
| `color.abyss` | `#031C28` | Deepest cyanotype ground for masthead and footer. |
| `color.navy` | `#0B3B4D` | Primary cyanotype surface and dark ink on paper. |
| `color.navy_lift` | `#11495D` | Raised instrument surfaces and dark dividers. |
| `color.drafting_cyan` | `#7DE0E8` | Drafting lines, diagram traces, and dark-surface interaction. |
| `color.cyan_wash` | `#D9F2F3` | Selected surfaces and quiet information fields. |
| `color.paper` | `#F4F7F5` | Default specimen paper. |
| `color.white` | `#FFFFFF` | Reverse text and clean drawing sheets. |
| `color.ink` | `#062733` | Primary reading ink on paper and white. |
| `color.slate` | `#526D78` | Secondary annotations and supporting copy. |
| `color.rule` | `#CAD8DB` | Hairlines, grid lines, and quiet borders. |
| `color.signal_amber` | `#F5B942` | Attention, advisory states, and focus on dark surfaces. |
| `color.amber_wash` | `#FFF0C8` | Advisory surface behind amber marks. |
| `color.signal_coral` | `#F07B68` | Fault and validation signals, never body copy. |

Navy and abyss are grounds, not interchangeable accents. Use white or drafting cyan on those grounds. On paper, use ink for primary text and slate for secondary text. Amber is a signal: one advisory marker is useful, a page full of amber is noise. Coral is reserved for errors and faults and must be paired with text or an icon so color is never the only carrier of meaning.

## Typography

Typography pairs a system grotesque with a system monospace. The preferred sans stack is `'Helvetica Neue', Helvetica, Arial, sans-serif`; the preferred mono stack is `'SFMono-Regular', Consolas, 'Liberation Mono', monospace`. No font files are downloaded. Platform fallbacks are expected, so layouts must tolerate modest metric changes.

Headings use the grotesque at weight 700 with tight tracking and compact leading. Display XL ranges from `3.25rem` to `7rem`, Display L from `2.5rem` to `4.75rem`, Heading L from `2rem` to `3rem`, and Heading M is fixed at `1.5rem`. Display leading is `0.92`; heading leading is `1.04`. Body Large is `1.125rem`, Body is `1rem`, and both use `1.65` leading. Labels are `0.75rem` and micro annotations are `0.6875rem`; both are uppercase monospace with restrained tracking.

Use sentence case for prose and title case only for named instruments or figure labels. Mono is evidence: dimensions, token names, timestamps, station codes, and figure numbers. Do not set long paragraphs in mono. Keep line length near 62–72 characters and never justify technical copy.

## Spacing and Grid

The base unit is `4px`. The preferred spacing sequence is 4, 8, 12, 16, 24, 32, 48, 64, and 96 pixels. Small controls use 8–16 pixels of internal spacing; panels use 24–32 pixels; major sections use 96 pixels on desktop, 64 pixels on tablet, and 48 pixels on mobile.

The layout uses a disciplined 12-column grid with 24-pixel desktop gutters, 16-pixel tablet gutters, and 12-pixel mobile gutters. Desktop margins are 48 pixels, tablet margins 24 pixels, and mobile margins 20 pixels. The maximum content measure is 1320 pixels. Columns are equal and fluid; content spans should describe relationships rather than force symmetric cards. At narrow widths, twelve-column spans collapse to full-width blocks in reading order.

Background grids are orientation aids, not content borders. On navy, fine 24-pixel cells and stronger 96-pixel cells use low-opacity drafting cyan. On paper, the same rhythm uses the quiet rule color. Keep the grid behind text at a low contrast and remove it when it competes with dense data.

## Borders, Radius, and Elevation

The default border is a 1-pixel rule. A 2-pixel navy border marks a selected or load-bearing element. Dashed 1-pixel lines indicate hidden edges, extents, and centerlines; they are not a substitute for a visible disabled state. Registration corners and crosshairs frame drawings without adding heavy boxes.

Radius is normally `0px`. Instrument surfaces may use `2px` where a tiny edge softening helps raster rendering. Avoid pills and large rounded cards. Elevation is drawn as a hard offset shadow: `0 1px 0 #CAD8DB` at rest and `5px 5px 0 #CAD8DB` when raised. Dark panels use `0 1px 0 #11495D`. Do not use soft ambient shadows; a lifted drawing should look physically stacked, not floating in glass.

## Motion

In product use, motion explains a state change rather than performing continuously. The fast duration is `120ms` for copy feedback and small control changes, the base duration is `180ms` for hover and focus transitions, and the drawing duration is `420ms` for a single line reveal. The shared easing is `cubic-bezier(0.2, 0.8, 0.2, 1)`. The specimen loops its small motion-track markers only to demonstrate the three duration families and uses one restrained status pulse. A visible pause toggle stops every looping animation and exposes its state with `aria-pressed`; system reduced-motion preferences stop the same animations without requiring the control.

Animate transform and opacity only. Keep interaction targets stable and never delay keyboard feedback. Under `prefers-reduced-motion: reduce`, remove entrance animation, line drawing, smooth scrolling, and non-essential transitions. The specimen must remain complete and immediately readable in that mode.

## Accessibility

All body copy meets normal-text contrast on its intended surface. Dark surfaces use white or drafting cyan; paper surfaces use ink or slate. Focus is always visible: amber on navy and ink on paper, with a 4-pixel offset. Controls retain their footprint on hover and focus. Text inputs have persistent labels, helper text, explicit error copy, and `aria-invalid` state; status messages use a polite live region.

Copy buttons expose the value they copy to assistive technology and report success through a live status. The motion toggle is a native button with a stable label, an explicit pressed state, and a polite status message. Color is reinforced by token names, labels, and status words. Diagrams have descriptive titles and descriptions, while decorative grids are hidden from assistive technology. The page uses semantic landmarks, a skip link, one `h1`, ordered section headings, and a logical tab order. At 390 pixels, controls remain at least 44 pixels tall and no content depends on hover.

## Usage

Start with `color.navy` or `color.paper`, add one structural accent from drafting cyan, and reserve amber for the single most important advisory. Compose pages on the 12-column grid, but let technical drawings break out as full-width figures when they need room. Use mono annotations to connect a control to its dimensions, units, station code, or revision.

The tokens in `tokens.json` are the exportable source of truth. The demo's CSS custom properties mirror those values for a dependency-free static implementation. When adapting Blueprint, preserve the relationships and contrast rules before changing individual hues. A valid adaptation can become warmer, cooler, or more compact, but it should still read as a precise instrument rather than a generic dashboard.
