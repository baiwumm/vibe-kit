# Rasterwerk — Modular Desk-Object Shop

A static, Swiss-grid ecommerce storefront for **Rasterwerk**, a fictional Zürich studio that
designs modular desk objects on an 8 mm grid. The page pairs strict Swiss typography (white
paper, ink, signal red, zero radii, 12-column layout) with a working shop flow: a filterable
catalogue of eight code-drawn objects, a quick-view configurator that reprices as options
change, and a cart drawer with quantity steppers, free-shipping threshold and a demo checkout.

The brand, products, prices, address, email and order flow are **fictional demo content**.
No payment is processed, nothing is stored or sent anywhere, and the email uses the
IANA-reserved `.example` TLD.

## What it is for

- A starting point for a small design-object, stationery or furniture shop that wants a
  typographic, grid-led storefront without a framework or build step.
- A reference for a static catalogue + configurator + cart pattern in plain HTML, CSS and
  JavaScript: product data lives in one array, the grid and dialogs render from it, and all
  state stays in memory.
- A Swiss-style layout study: poster-scale headline, 12-column grid, mono metadata, hairline
  rules, and flat ink/red blocks instead of shadows.

## Page structure and interactions

| Section | Contents | Interactions |
| --- | --- | --- |
| Topline + masthead | Ink topline (`Rasterwerk — Zürich`, `Modular desk objects on an 8 mm grid`, `Katalog 2026`); sticky white masthead with red square mark, `RASTERWERK` wordmark, `Katalog` / `System` / `Kontakt` anchors and an ink `Cart` button with a live count badge | Anchor links smooth-scroll to sections (instant under reduced motion); `Cart` opens the cart drawer |
| Hero | Eyebrow, three-line headline `Objects on an 8 mm grid.` with `grid.` in signal red, intro paragraph, `Browse the catalogue` / `Read the system` buttons, three stats (`08 Objects`, `04 Families`, `8 mm Module`), and a framed `Abb. 01 — System 8` plate drawn in SVG (red module square, circle, stacked trays, ink block, 8 mm ruler) | Buttons jump to `#catalogue` and `#system`; the plate is a static illustration with an accessible title |
| Catalogue (`#catalogue`) | Section index `01 — Katalog`, `The complete catalogue` heading, intro note, family filter chips (`All 08`, `Trays 02`, `Tools 03`, `Paper 02`, `Cables 01`), live result readout, and a 4 / 2 / 1-column grid of eight product cards. Each card has a code-drawn SVG illustration, index, family, finish swatches, name, `from CHF …` price and a `Configure / Open →` hint | Filter chips toggle `aria-pressed`, filter the grid immediately and update the `Showing 02 of 08 objects` readout (`aria-live`). Each card is a stretched `<button>`; hover/focus draws a red top rule and arrow badge |
| Quick view (`#product-dialog`) | Native modal dialog: top bar with kicker `Quick view — 01 / 08 · Trays` and close button; left framed drawing; right column with family eyebrow, product name, blurb, finish swatches and module/length/pack segments, quantity stepper, red `Add to cart — CHF …` button, shipping note and a four-row spec list | Radios (keyboard-arrow navigable) update the running price from base price + option deltas; quantity is clamped 1–9 and disables steppers at the bounds; `Add to cart` merges matching configurations, closes the dialog and opens the cart drawer; close button, `Esc` and backdrop click all close |
| Cart drawer (`#cart-dialog`) | Right-side modal drawer with `Cart (n)` title, empty state (`Nothing configured yet.` + `Browse objects`), line items (thumbnail, name, descriptor, `Finish · Module` summary, stepper, remove, line total), summary (`Subtotal`, `Shipping`, `Total`), free-shipping note (`Add CHF … more for free shipping.` / `Free shipping unlocked.`), red `Checkout — CHF …` button and a demo notice | Steppers clamp 1–9 and refocus the matching control; `Remove` deletes the line and moves focus to the next line or close button; shipping is `CHF 9` below `CHF 120` and free from `CHF 120`; `Checkout` reveals `Demo store — no payment is taken and no order was placed.` and announces it; `Browse objects` closes the drawer and focuses the first card |
| System (`#system`) | Ink section with index `02 — System`, `One grid. Every object.` headline, intro paragraph, three numbered principles (`Der Modul / The module`, `Die Oberfläche / The finish`, `Das Stapel / The stack`) and a full-width white ruler drawing (`Abb. 02 — Der Modul, 0–80 mm`) with 8 mm major ticks | Read-only; decorative ruler is `aria-hidden` |
| Footer (`#contact`) | Oversized `RASTERWERK.` wordmark, `Visit` (fictional Zürich address), `Index` anchors and `Contact` (`hello@rasterwerk.example`) columns, plus a mono base line (`© 2026 Rasterwerk GmbH — fictional brand` / `Template demo for Vibe Kit · no real orders are processed`) | Anchor links only; no external requests |

## Catalogue data

| # | Product | Family | Base | Options (deltas in CHF) |
| --- | --- | --- | --- | --- |
| 01 | Schale 01 — Stacking Tray | Trays | 38 | Finish: Raw Aluminium +0 / Graphite +6 / Signal Red +8 · Module: 1 × 1 +0 / 2 × 1 +12 / 2 × 2 +24 |
| 02 | Winkel 30 — Bevel Ruler | Tools | 24 | Finish as above · Length: 20 cm +0 / 30 cm +6 / 40 cm +12 |
| 03 | Stift 04 — Pen Block | Tools | 32 | Finish as above · Slots: 4 +0 / 6 +10 / 9 +18 |
| 04 | Block 08 — Paperweight | Tools | 28 | Finish as above · Weight: 240 g +0 / 400 g +6 / 600 g +10 |
| 05 | Karte A6 — Index Box | Paper | 42 | Finish as above · Ruling: 5 mm grid / Dot grid / Ruled (all +0) |
| 06 | Raster A5 — Grid Notebook | Paper | 18 | Cover: Signal Red / Ink / Natural (all +0) · Ruling: 5 mm grid / Dot grid / Blank (all +0) |
| 07 | Kabel 02 — Desk Clamp | Cables | 16 | Finish as above · Pack: 2 +0 / 4 +12 / 6 +20 |
| 08 | Leiste 60 — Module Rail | Trays | 54 | Finish as above · Length: 60 cm +0 / 90 cm +18 / 120 cm +34 |

Prices are whole CHF integers rendered as `CHF 38`. Matching configurations (same product and
option values) merge into one cart line; different configurations stay separate.

## Run it

Static files only — no `package.json`, no build step, no dependencies:

- Open `index.html` directly, or
- From the repository root: `npm run build -- --slug templates/rasterwerk-design-shop` then
  `npm run preview` and visit `http://127.0.0.1:4173/templates/rasterwerk-design-shop/`.

Live demo: `https://vibe.baiwumm.com/templates/rasterwerk-design-shop/`.

## Assets and credit

- Original HTML, CSS, JavaScript and copy, MIT licensed. No third-party code or libraries.
- All eight product drawings, the hero system plate, the ruler and the favicon are original
  inline SVG drawn from geometric primitives in this folder; no external images or fonts.
- Typography uses local system stacks only: Helvetica-class grotesque for display/body
  (`"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif`) and a system
  monospace stack for labels, prices and metadata.
- Brand, products, prices, address and email are fictional. `rasterwerk.example` uses the
  IANA-reserved `.example` TLD.

## Build history

- **2026-12-27 — initial build, accepted same day.** Topic proposed by the agent and selected
  by the maintainer in coarse-directive mode (`templates` requested with no brief; card
  `rasterwerk-design-shop · templates/ecommerce · style swiss` chosen from three candidates).
  Built from scratch as a static page with the full catalogue, quick-view configurator, cart
  drawer, system section and footer described above. The maintainer accepted the demo on
  2026-12-27 with no change requests; `prompt.md` was then recalibrated against the accepted
  build and `preview.webp` confirmed fresh, with no visual changes. No third-party prompt,
  template, screenshot or asset was used.

## Known limits

- Demo commerce only: the cart lives in memory and resets on reload, and `Checkout` shows a
  notice instead of collecting payment or persisting an order.
- Product drawings are geometric illustrations shared by cards, quick view and cart; the
  chosen finish or module does not redraw the artwork.
- Typography metrics vary slightly by platform depending on which grotesque and monospace
  fonts are installed locally.
- English-only interface copy; `meta.json` carries a Chinese gallery card title/description
  for the Vibe Kit directory.
