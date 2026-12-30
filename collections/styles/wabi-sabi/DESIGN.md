---
name: "Wabi-Sabi"
version: "1.0"
license: "MIT"
---

# Wabi-Sabi — a quiet material system

## Philosophy and intended use

Wabi-Sabi is an original design language for fictional slow hospitality tools: a
tea-room guestbook, a reservation desk, a ritual planner, or the small screen
beside a hand-thrown cup. Its subject is not emptiness for its own sake. It is
the useful warmth of surfaces that have been touched, the dignity of an
unfinished edge, and the relief of an interface that does not demand attention.

The system treats paper, clay, ash, moss, and sumi ink as working materials
rather than decoration. Composition is deliberately asymmetric: a heading may
yield to a small material study, a note may sit below its field, and one corner
may be rounder than the others. Generous negative space and literary typography
carry the expression; gloss, glow, and visual noise do not.

Use this language for calm, content-led products and editorial specimens. It is
not intended for dense trading screens, urgent alert streams, or data-dense
dashboards where these low-contrast supporting surfaces would slow scanning.
Preserve the semantic roles below instead of sampling colors at random.

## Color: exact values and roles

The palette is intentionally small. Paper and sheet provide the ground; ink
carries language; ash draws quiet boundaries; clay introduces a human action;
moss supports ritual, place, and selected states. The supporting tones are
measured companions, not additional accents.

| Token | Exact value | Role |
| --- | --- | --- |
| `color.paper` | `#F2EEE3` | Main rice-paper ground |
| `color.paper_deep` | `#E4DECF` | Recessed paper and alternating bands |
| `color.sheet` | `#FAF8F1` | Lifted sheets and text on dark materials |
| `color.ink` | `#262B24` | Sumi-ink text and the dark footer |
| `color.ink_soft` | `#555C50` | Secondary body copy |
| `color.ash` | `#A9AC9E` | Decorative stone and quiet marks |
| `color.ash_deep` | `#666E5D` | Borders, rules, and muted metadata on sheet |
| `color.clay` | `#A96346` | Large vessels and decorative clay forms |
| `color.clay_deep` | `#874A33` | Accessible accent text and focus rings |
| `color.moss` | `#566548` | Dark ritual surfaces and selected actions |
| `color.moss_pale` | `#D7DDCA` | Quiet notices and moss-tinted paper |

Use ink on paper, paper_deep, sheet, ash, clay, or moss_pale. Use sheet on ink,
clay_deep, or moss. Use ink_soft for secondary copy only on paper or sheet.
Use clay_deep for small accent text on paper or sheet; use moss only for larger
text on paper or sheet. Ash and clay are decorative materials, not small text
colors. Ink on paper measures 12.46:1, ink_soft on paper 5.97:1, clay_deep on
paper 5.92:1, and sheet on moss 5.90:1. Ash_deep on sheet measures 5.00:1.
Small swatch labels on clay use `#FFFFFF` at full opacity for 4.61:1 contrast;
the clay material itself remains `#A96346`. Moss on moss_pale measures 4.50:1
and is reserved for quiet notice text. Never communicate status through hue
alone: pair it with a label, icon, and shape change.

## Typography

Headings use the installed literary serif stack `'Iowan Old Style', 'Palatino
Linotype', 'Book Antiqua', Palatino, Georgia, serif`. Its role is to make the
specimen feel set rather than assembled. Body copy and controls use the
humanist sans stack `'Avenir Next', Avenir, 'Segoe UI', 'Helvetica Neue', Arial,
sans-serif`; small labels use `'SFMono-Regular', Consolas, 'Liberation Mono',
monospace` to expose the system underneath the softness. No webfonts are loaded,
so glyph shapes may vary by platform without changing the hierarchy.

The display scale runs from `clamp(3.5rem, 8.2vw, 7.6rem)` at the hero to
`clamp(2.6rem, 4.6vw, 4.5rem)` for section headings and `clamp(1.75rem, 2.2vw,
2.25rem)` for cards. Body copy is `1rem`, supporting copy `0.875rem`, control
text `1rem`, and eyebrow labels `0.75rem`. Display line height is `0.98`, heading
line height `1.08`, body line height `1.7`, and label line height `1.4`. Display
tracking is `-0.035em`; labels use `0.12em`. Use regular weight for the large
serif, medium for control emphasis, and semibold only for small UI labels.
Keep prose between 52 and 66 characters per line. Italics are used once, for a
quiet human aside, not throughout an interface.

## Layout, spacing, and rhythm

The specimen uses a twelve-column desktop grid inside a `1280px` container with
`clamp(24px, 4vw, 48px)` gutters. Hero, palette, and component compositions use
unequal column spans to create a readable pause rather than a centered card
wall. At 768px the grid becomes six columns; at 390px it becomes one.

Spacing follows a four-pixel base: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`,
`48px`, `72px`, and `96px`. Use the smaller steps inside controls, the middle
steps inside cards, and the larger steps between sections. Do not invent a new
intermediate spacing for a one-off layout. Section rhythm is `72px` on desktop
and `48px` on small screens. The vertical gap around a component must be larger
than its internal padding so the material can breathe.

## Organic geometry

Primary surfaces use `6px`, `14px`, or `28px` radii. Pills are reserved for tags
and compact controls with a `999px` radius. The organic radius is the
asymmetric pair `58% 42% 47% 53% / 46% 52% 48% 54%`; it belongs to vessels,
stones, and material studies, not to every card. Compose one soft asymmetry per
section instead of rounding every edge differently. Hairline borders are
`1px solid rgba(38,43,36,0.14)`; a stronger structural rule is `1px solid #666E5D`.
Borders should be felt before they are noticed.

## Texture and surface

Paper grain is drawn entirely with layered CSS radial and linear gradients at
`0.26` opacity and a `180px` repeat size. It is fixed above the page, masked with
`#262B24` at low alpha, and set to `multiply`. The effect should read as fiber
and slight unevenness when noticed, never as visible dots or dirt. Keep grain
away from small text where possible. No image, SVG filter, or raster texture is
required. CSS gradients also give the clay vessel its uneven wash; avoid glossy
highlights and pure black shadows.

Elevation is shallow and physical. The `none` value is `none`; `sheet` is `0 1px
0 rgba(38,43,36,0.04), 0 16px 36px -30px rgba(38,43,36,0.28)`; `raised` is `0 2px
0 rgba(38,43,36,0.05), 0 24px 48px -34px rgba(38,43,36,0.34)`; and `inset` is
`inset 0 1px 3px rgba(38,43,36,0.10)`. Use sheet for resting cards, raised for a
lifted ritual, and inset only for pressed fields. Borders and spacing do more
hierarchical work than shadow.

## Motion

Motion should behave like a change in room light. Fast interactions use `180ms`,
ordinary fades use `480ms`, and the hero settles over `1200ms`, all with
`cubic-bezier(0.22,1,0.36,1)`. Fades travel only `8px`. The ritual card has a
`6s` steam loop that changes opacity and vertical position without bouncing.
A visible pause control stops the loop and exposes `aria-pressed`; reduced-motion
users get no steam animation—the steam marks are hidden—no entrance translation,
and effectively instant transitions. Never make meaning depend on animation alone.

## Accessibility

Visible focus is a `3px` clay_deep outline with a `4px` offset; on ink or moss
surfaces the ring becomes moss_pale or sheet. Interactive targets are at least
44px tall. Labels remain visible, errors use text rather than red alone, and
copy confirmations use a polite live region. The specimen has a skip link,
ordered landmarks, semantic headings, and an original abstract material study
with a text alternative. Text reflows at 390px without horizontal scrolling;
controls wrap rather than shrink. Color pairings follow the contrast rules
above, and every icon-only control has an accessible name.

## Usage notes

Export the companion `tokens.json` as the semantic source of truth. Apply
`color.paper` as the default surface, `color.ink` for primary text,
`color.clay_deep` for the main action, and `color.moss` for selected or ritual
states. Let one asymmetric form, one material image, and one serif phrase lead
each composition. Remove ornament before removing space. A successful use feels
quiet but specific: the user can still see what to read, what to touch, and what
has changed.
