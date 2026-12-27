# Build brief — Rasterwerk Modular Desk-Object Shop

Build a complete, static ecommerce storefront for **Rasterwerk**, a fictional Zürich studio
that designs modular desk objects on an 8 mm grid. Deliver it as dependency-free HTML, CSS
and JavaScript with original copy and code-drawn SVG illustrations. Brand, products, prices,
address and email are fictional; the email uses the IANA-reserved `.example` TLD and no
external request of any kind is allowed.

## Deliverables

- `index.html` — document shell, meta tags, inline data-URI favicon, eight hidden SVG product
  symbols, hero system plate, ruler drawing, static page sections and both `<dialog>` shells.
- `styles.css` — design tokens, layout, components, dialogs, responsive rules and
  reduced-motion overrides.
- `app.js` — product catalogue array, grid/filter rendering, quick-view configurator, cart
  state and drawer rendering, event delegation and announcements.
- `meta.json`, `README.md`, `prompt.md` and `preview.webp` (1440×900, captured from the built
  page with the repository screenshot script).

## Goal and audience

- Audience: design-conscious home-office shoppers and studio buyers looking for orderly
  desk accessories; secondarily, front-end developers who want a reusable static
  catalogue + configurator + cart pattern.
- Experience: a poster-like Swiss catalogue page that still behaves like a shop — filter the
  grid by family, open an object, configure finish and module, watch the price update, add
  it to a cart drawer and see subtotal, shipping and total recalculate.

## Visual direction

- Swiss International Style in the lineage of the `swiss` style: white paper `#FFFFFF`, ink
  `#111111`, signal red `#E62314` reserved for accents, stone `#F3F1EC` for illustration
  panels, body text `#2B2A27`, muted text `#6B6862`, hairlines `rgba(17,17,17,0.16)`.
- Zero border radius everywhere, no gradients and no drop shadows; depth comes from 1 px ink
  borders, flat ink blocks and the signal-red accent.
- Type: local Helvetica-class grotesque stack for display and body, local system monospace
  for labels, prices and metadata (`font-variant-numeric: tabular-nums`). Display headings
  use weight 800 with tight tracking (`-0.04em` to `-0.05em`) and line-height `0.88–0.95`;
  body copy is `14–18px` with `1.5` line-height; mono labels are `10–11px` uppercase with
  `0.06em–0.08em` tracking.
- Layout: 12-column grid inside `min(100% - 2 * clamp(16px, 3vw, 48px), 1320px)` with `24px`
  gutters. Breakpoints: 4-column product grid on desktop, 2 columns at ≤1100 px, 1 column at
  ≤600 px; hero, section header, system section and modal stack at ≤980 px; at ≤720 px the
  top line middle label, primary nav and footer columns collapse, and the masthead shrinks
  to 62 px.
- Motion: short linear color swaps (`150ms`) on hover, `cubic-bezier(0.22, 1, 0.36, 1)` for
  the card top rule, arrow badge and drawing nudge, and dialog/drawer entrance keyframes.
  Everything must be removed or shortened under `prefers-reduced-motion: reduce`.

## Page structure

1. **Topline + sticky masthead** — ink topline with three mono labels; white sticky header
   (72 px tall) with red square mark, `RASTERWERK` wordmark, anchors `Katalog`, `System`,
   `Kontakt`, and an ink `Cart` button with a white count badge. Header has a 1 px ink bottom
   border and `#catalogue`, `#system`, `#contact` use `scroll-margin-top: 84px` so anchor
   jumps do not hide headings under it.
2. **Hero** — left 7 columns: eyebrow with red square, three-line display headline
   `Objects on / an 8 mm / grid.` (`grid.` in signal red), intro paragraph, primary
   `Browse the catalogue ↓` and outline `Read the system` buttons, and a three-stat row
   (`08 Objects`, `04 Families`, `8 mm Module`). Right 5 columns, bottom-aligned: a framed
   `figure.plate` with a 520×400 SVG system plate (40-unit grid, outlined circle with red
   centre square, red module square with stone cut-out, stacked trays, ink block with red
   dot, ruler with major/minor ticks) and a caption bar `Abb. 01 — System 8` /
   `Schale 01 · Winkel 30 · Block 08`. Hero ends with a 1 px ink rule.
3. **Catalogue** — section index `01 Katalog`, `The complete catalogue` heading and a short
   note. A filter bar (top ink rule, bottom hairline) with label `Family`, five chips
   (`All 08`, `Trays 02`, `Tools 03`, `Paper 02`, `Cables 01`) using `aria-pressed`, and a
   right-aligned mono status `Showing 08 of 08 objects` with `aria-live="polite"`. Product
   grid of eight cards.
4. **System** — full-bleed ink section: index `02 System`, `One grid. / Every object.`
   headline, paragraph, and three numbered principles (`Der Modul / The module`,
   `Die Oberfläche / The finish`, `Das Stapel / The stack`) separated by translucent white
   rules. Below, a white 1200×48 SVG ruler labelled `Abb. 02 — Der Modul, 0–80 mm` with
   minor ticks every 2 mm, major ticks and labels every 8 mm from 0 to 80.
5. **Footer** — oversized `RASTERWERK.` wordmark (period in red) over an ink rule, three
   columns (`Visit`, `Index`, `Contact`), and a mono base line with the fictional-brand and
   demo-store notices.
6. **Product quick view** (`<dialog id="product-dialog">`) — header bar with kicker
   `Quick view — 01 / 08 · Trays` and a 40 px square close button; scrollable body with a
   two-column grid: stone art panel (index label, framed 4:3 drawing, `Abb. …` note) and a
   white details column (eyebrow, product name `h2`, blurb, config form, buy row, shipping
   note, four-row spec table).
7. **Cart drawer** (`<dialog id="cart-dialog">`) — right-pinned 440 px drawer at full height
   with `Cart (n)` title and close button, scrollable body (empty state or line items) and a
   pinned footer (summary, free-shipping note, red checkout button, demo notice).

## Catalogue data

Families and counts: Trays 2, Tools 3, Paper 2, Cables 1. Finishes shared by most objects:
Raw Aluminium (`#D6D3CA`, +0), Graphite (`#1B1B1B`, +6), Signal Red (`#E62314`, +8).

| # | id | Name | Descriptor | Family | Base CHF | Options (value, delta) |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `schale-01` | Schale 01 | Stacking Tray | trays | 38 | Finish; Module: `1 × 1` +0, `2 × 1` +12, `2 × 2` +24 |
| 02 | `winkel-30` | Winkel 30 | Bevel Ruler | tools | 24 | Finish; Length: `20 cm` +0, `30 cm` +6, `40 cm` +12 |
| 03 | `stift-04` | Stift 04 | Pen Block | tools | 32 | Finish; Slots: `4 slots` +0, `6 slots` +10, `9 slots` +18 |
| 04 | `block-08` | Block 08 | Paperweight | tools | 28 | Finish; Weight: `240 g` +0, `400 g` +6, `600 g` +10 |
| 05 | `karte-a6` | Karte A6 | Index Box | paper | 42 | Finish; Ruling: `5 mm grid`, `Dot grid`, `Ruled` (all +0) |
| 06 | `raster-a5` | Raster A5 | Grid Notebook | paper | 18 | Cover: Signal Red, Ink (`#111111`), Natural (`#D8D2C4`) (all +0); Ruling: `5 mm grid`, `Dot grid`, `Blank` (all +0) |
| 07 | `kabel-02` | Kabel 02 | Desk Clamp | cables | 16 | Finish; Pack: `Pack of 2` +0, `Pack of 4` +12, `Pack of 6` +20 |
| 08 | `leiste-60` | Leiste 60 | Module Rail | trays | 54 | Finish; Length: `60 cm` +0, `90 cm` +18, `120 cm` +34 |

Each product also carries a one-paragraph fictional blurb and four spec rows (material,
footprint/length, height/format/cable, weight/cards).

## Product illustrations

Draw eight original SVG symbols (`viewBox="0 0 400 300"`, stone background, faint 40-unit
drafting grid) and reuse them through `<use>` in cards, quick view and cart thumbnails:
nested stacking trays with a red core; a ruler with ticks and a red 45° set square; four pens
rising from a slotted ink block; an isometric ink paperweight with a red dot; fanned index
cards in an ink box; a gridded A5 notebook with a red elastic band; a cable loop held by a
red desk clamp; and a notched ink rail carrying three blocks. Cards also show the available
finish colours as small square swatches.

## Key interactions

1. **Family filter** — clicking a chip sets the active family, re-renders the grid, toggles
   `aria-pressed`, updates `Showing NN of 08 objects` and announces the result.
2. **Quick view** — clicking a card opens the modal dialog via `showModal()`, populates it
   from the product data, resets configuration to the first value of each option and
   quantity 1, locks page scroll and focuses inside the dialog. Finish/option radios update
   the price (`base + deltas`, multiplied by quantity) immediately. Quantity buttons clamp
   1–9 and disable at the bounds. Close button, `Esc` and backdrop click close the dialog
   and restore focus to the triggering card.
3. **Add to cart** — merges matching `product + option values` lines, closes quick view,
   renders the cart and opens the drawer. Cart count appears in the header badge and
   `aria-label`.
4. **Cart drawer** — line items show thumbnail, name, descriptor, option summary, stepper,
   `Remove` and line total. Steppers clamp 1–9, re-render and keep focus on the matching
   control. `Remove` deletes the line and moves focus to the next line or close button.
   Shipping is `CHF 9` below `CHF 120` subtotal and `Free` from `CHF 120`; the note reads
   `Add CHF … more for free shipping.` or `Free shipping unlocked.`. `Checkout — CHF …`
   reveals `Demo store — no payment is taken and no order was placed.` and announces it.
   The empty state offers `Browse objects`, which closes the drawer and focuses the first
   card after scrolling to `#catalogue`.
5. **Keyboard and accessibility** — skip link, visible red focus rings, real `fieldset` /
   `legend` and radio groups, `aria-label` on icon-only controls, live region for cart and
   filter announcements, no horizontal scrolling at 1440 / 768 / 390 px.

## Constraints

- Pure static HTML/CSS/JS with relative asset paths (`./styles.css`, `./app.js`); no
  framework, no build step, no external fonts, scripts, images or network requests.
- Keep all files inside `collections/templates/rasterwerk-design-shop/`; inline SVG
  favicon via data URI.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`, `dialog`), one `h1`,
  logical heading order, descriptive labels on drawings.
- No secrets, analytics, tracking, personal data or real brand references.

## Acceptance checks

- Catalogue renders all 8 objects; each filter chip shows the right count and empty filters
  are impossible.
- Opening each product, changing every option and quantity, and adding to cart produces the
  expected price, cart count, option summary, subtotal, shipping and total; identical
  configurations merge and different ones stay separate.
- Checkout shows the demo notice without clearing the cart; removing all lines returns the
  empty state and hides the summary.
- Zero console errors, page errors, failed resources or external requests; no horizontal
  overflow at 1440, 768 and 390 px; main interactions work with keyboard only; reduced
  motion removes entrance animations and smooth scrolling.
- `preview.webp` is captured at 1440×900 from the built page via the repository screenshot
  script.
