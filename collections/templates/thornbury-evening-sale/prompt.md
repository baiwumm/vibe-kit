# Build brief — Thornbury House Evening Sale preview deck

Build a complete, static preview deck for **Thornbury House**, a fictional London auction house, presenting its
Spring Evening Sale of **Saturday 20 March 2027**. Deliver it as dependency-free HTML, CSS and JavaScript with
original copy and original inline SVG artwork. The auction house, artists, lots, estimates, provenance,
condition notes, address, phone number, email and all figures are fictional; the email uses the IANA-reserved
`.example` TLD and no external request of any kind is allowed.

## Deliverables

- `index.html` — document shell, meta tags, inline data-URI favicon, shared `<symbol>` artwork sprite, the
  viewer chrome (top bar, stage, bottom bar), seven slides on one 1200 × 675 canvas, the speaker-notes panel,
  the lot index drawer with scrim, and a visually hidden live region.
- `styles.css` — design tokens, chrome, slide layouts, artwork frames, overlays, responsive chrome rules and
  reduced-motion overrides.
- `app.js` — canvas scaling, slide state and chrome syncing, keyboard and swipe navigation, lot index drawer
  with focus trap and focus restore, speaker notes, in-slide lot picker, provenance / condition tabs and hash
  deep links.
- `meta.json`, `README.md`, `prompt.md` and `preview.webp` (1440 × 900, captured from the built page with the
  repository screenshot script).

## Goal and audience

- Audience: collectors and art advisors reviewing a sale preview, and the auction house staff who present it;
  secondarily, front-end developers who want a reusable, dependency-free presentation viewer.
- Experience: a quiet, catalogue-grade deck that feels like a printed evening-sale catalogue brought to life —
  turn pages with the arrow keys or a swipe, toggle a lot index drawer and a speaker-notes card, jump by
  progress tick, and on slide 03 pick a lot to read its note, on slide 04 switch between provenance and a
  condition report.
- Tone: understated, typographic, editorial. No gradients on slides, no glassmorphism, no rounded cards, no
  icons for decoration; depth comes from hairlines, paper/ink contrast and generous whitespace.

## Visual direction

- **Palette** — night chrome `#12110E` with a soft `#1A1814` glow; paper slides `#F4EDDF`, paper tint
  `#ECE3D1`; ink `#191510`, soft ink `#3D372E`, muted `#7C7263`; hairlines `rgba(25,21,16,0.16)` and
  `rgba(25,21,16,0.34)`; bronze accent `#8A6234` with bright `#B58A55` on dark; cream text `#EFE9DC`.
  Artwork palettes: umber `#6D492B`, ochre `#D7A54A`, burgundy `#5B1F25`, totem `#2C3226`; slate `#50646F`
  with stone `#DFD2B7`; room green `#445046`, floor `#8B7A57`, brick red `#A23129`; teal `#27443C` with
  cream `#E7DAC0`; winter sky `#DCD6C8` with field `#B18B4D`; ink `#17191B` with gold `#C7954F`.
- **Typography** — Georgia for serif display (126px cover, 60–94px other slides; line-height 0.92–1, tracking
  −0.03em to −0.035em; italic emphasis and a bronze full stop) and for italic captions; a DIN-class grotesque
  (`Bahnschrift`, `DIN Alternate`, `Segoe UI`) for uppercase micro-labels (8.5–11px, 0.2–0.24em tracking);
  `Segoe UI` for body copy (11–13.5px); a monospace stack (`Cascadia Mono`, `Consolas`, `SF Mono`) for
  counters, estimates and lot numbers. System font stacks only — no web-font requests.
- **Viewer** — full-viewport dark shell in three rows: 60px top bar, 1fr stage, 50px bottom bar. The stage
  centres a 16:9 canvas that is scaled with `transform: scale()` to `min(1, (stageW − 2·padX) / 1200,
  (stageH − 28) / 675)` (padX 32 / 24 / 12 px by breakpoint), so the deck is pixel-identical at 1440 px and
  shrinks as one piece on smaller screens. Slides share a 44 / 54 / 58 px padding box, an absolute folio row
  (`Thornbury House — Evening Sale` left, `01 / 07` right) and a soft slide shadow.
- **Chrome** — top bar: round `T` seal, `THORNBURY HOUSE / LONDON`, centred deck title, outlined `Lot index`
  and `Notes` ghosts with inline icons, monospace counter `01 / 07`, round previous / next buttons. Bottom
  bar: viewing address, seven tick buttons (active tick 40 px wide and bronze; others 24 px at 18% cream),
  shortcut hint with keycaps.
- **Motion** — a 0.42s rise-and-fade for the incoming slide and a 0.3s slide-in for the drawer, both
  `cubic-bezier(0.22, 0.7, 0.2, 1)`; short colour/border transitions on controls. Everything is removed under
  `prefers-reduced-motion: reduce`.

## Slides

1. **01 · Cover** — kicker row (`Spring Evening Sale` — rule — `Thornbury House · London`); 126px display
   `Evening / Sale.`; italic sub-line `Forty lots of twentieth-century and contemporary art, offered in one
   evening at 9 Bruton Place.`; a bottom hairline and three two-line columns: Date (`Saturday 20 March 2027` /
   `Sale begins 7 pm`), Saleroom (`9 Bruton Place` / `London W1J 6EQ`), Viewing (`6–19 March 2027` /
   `By appointment`). Right column: original SVG arch motif — three concentric bronze arches, a translucent
   ochre disc, a mullion line, two lamp dots and an `MCMXI` plaque above a baseline — captioned
   `The saleroom entrance · 9 Bruton Place`.
2. **02 · The lead lot** — kicker `Lot 12 — Featured work` — `Evening Sale · 20 March 2027`; 94px display
   `Ochre / Nocturne.`; artist line `Mara Ellery (1889–1964)`; medium line `Oil on linen · 92 × 71 cm ·
   Painted 1931`; bottom hairline block with `Estimate` / `£380,000 – 520,000` (26px serif) and right-aligned
   `Provenance` / `Private collection, Sussex, since 1968`; diamond note `Condition report available on
   request — summarised on slide 04.` Right column behind a vertical hairline: framed 344 × 430 painting
   (Ochre Nocturne: umber ground, ochre disc, thin cream arc, dark totem, burgundy band, small ochre square)
   with mat border and caption `Lot 12 · Mara Ellery, Ochre Nocturne, 1931` / `OIL ON LINEN · 92 × 71 CM`.
3. **03 · Six lots to watch** — 60px `Six lots to watch.` with a right-aligned `EVENING SALE · FORTY LOTS`
   eyebrow and two-line italic note. 3 × 2 grid of selectable lot cards (no card background; 1px top rule;
   112 × 140 SVG plate in a paper-tint mat; bronze lot label, 17.5px serif artist, italic title, monospace
   estimate with an `ESTIMATE` micro-label):
   - Lot 03 — Hettie Vale, *Harbour Wall, 1936* — £45,000 – 65,000 — slate sea, cream quay wall, sailing boat.
   - Lot 08 — Silas Ord, *The Red Chair, 1948* — £70,000 – 90,000 — brick-red chair in a green room, plant.
   - Lot 12 — Mara Ellery, *Ochre Nocturne, 1931* — £380,000 – 520,000 — preselected (`aria-pressed="true"`).
   - Lot 19 — Cora Lindqvist, *Two Vessels, 1952* — £18,000 – 26,000 — cream jug and bowl on deep green.
   - Lot 27 — Jonah Prynne, *Winter Field, 1959* — £32,000 – 45,000 — bare trees, ochre fields, lane, pale sun.
   - Lot 34 — Ivo Bellweather, *Gilded Arc, 1962* — £110,000 – 150,000 — gold arc over a dark horizon, gold leaf.
   Selected cards show a bronze top rule and diamond before the lot label. A bottom `LOT NOTE` strip
   (`aria-live="polite"`) shows the selected lot's one-line record.
4. **04 · Provenance & condition** — 66px `Provenance / & condition.`, italic intro, report credit at the
   bottom left. Right column: tab list `Provenance` | `Condition report` above a hairline. Provenance panel:
   four-row timeline (1931 studio, 1933 Pemberton, 1968 by descent to Sussex, 2026 consigned), each with a
   serif italic year, a small bronze-outlined node on a hairline spine, a main line and a muted sub-line; a
   bottom note. Condition panel: `Overall condition: very good` + `EXAMINED 12 JAN 2027` grade row, four
   definition rows (Support, Surface, Frame, Examination) and the “as is” note. Both panels share the same
   height so the layout does not jump.
5. **05 · Estimates at a glance** — 60px `Estimates, at a glance.` with right-aligned eyebrow
   `HAMMER PRICES IN POUNDS STERLING` and italic note. Table with header `Lot · Artist & work · Estimate ·
   Range · square-root scale`, eight rows (03, 08, 12, 19, 22, 27, 31, 34) and a dot-and-bar range plot
   (6px dots at each end of a 3px bar on a 1px track) on a square-root scale relative to £520,000; the Lot 12
   row is tinted `#ECE3D1` with a bronze inset bar and bronze plot. Foot line: estimates exclude the 25%
   buyer's premium and the scale is square-root.
6. **06 · The evening** — 68px `The evening.` with `SATURDAY 20 MARCH 2027` kicker and an italic note about
   approximate timings. A horizontal rule across the slide with six stops, each a serif time (34px), uppercase
   label and short description: 17:00 doors & catalogue desk, 18:30 champagne on the landing, 19:00 evening
   sale begins (bronze time, bronze dot), 20:15 interval, 20:35 sale resumes, 21:15 reception & collections.
   Footer: door/cloakroom/lift notes left, `Admission by catalogue · +44 20 7946 0184` right.
7. **07 · Bidding & contact** — 66px `How to bid.`, 2 × 2 methods (01 In person, 02 Telephone,
   03 Absentee, 04 Online) with serif titles and short paragraphs, closing line `Good evening, and good luck
   at the sale.` A deep-ink contact panel (padding 26 / 28px): `THORNBURY HOUSE` micro-label, serif address
   `9 Bruton Place / London W1J 6EQ`, four hairline rows (`Bids office` → `tel:+442079460184`, `Email` →
   `mailto:saleroom@thornburyhouse.example`, `Viewing`, `Deadlines`), a terms paragraph at the bottom and a
   large ghosted italic `T` monogram at 7% opacity.

## Interactions and accessibility

- **Slide state** — one slide visible at a time (`hidden` on the rest); changing slide syncs the counter,
  tick `aria-current`, drawer item `aria-current`, notes copy and count, live-region text, hash, and moves
  focus to the active slide (`tabindex="-1"`, no focus outline). Navigation wraps at the ends.
- **Keyboard** — `ArrowRight` / `PageDown` next, `ArrowLeft` / `PageUp` previous, `Space` next only when
  focus is not on a button, link or input; `Home` / `End`; `I` opens / closes the index drawer; `N` toggles
  notes; `Esc` closes the open overlay. Modifier combinations are ignored. Arrow keys on a focused tab switch
  tabs (with `stopPropagation`) instead of changing slide.
- **Lot index drawer** — `role="dialog"`, `aria-modal="true"`, labelled by its heading; open from the button
  (`aria-expanded`) or `I`; focus moves to the current item; `Tab` / `Shift+Tab` cycle inside; clicking the
  scrim, the × button, `Esc` or an item closes it; focus returns to the element that opened it. Picking an
  item closes the drawer and navigates, focusing the slide.
- **Speaker notes** — dark card positioned inside the stage above the bottom edge; `aria-pressed` on the
  toggle; content always reflects the current slide; `Esc` closes and returns focus to the toggle button.
- **Slide 03 lot picker** — lot cards are native buttons with `aria-pressed`; clicking updates the selection
  and the `aria-live="polite"` note strip.
- **Slide 04 tabs** — `role="tablist"` / `role="tab"` / `role="tabpanel"` with `aria-selected`, roving
  `tabindex`, `hidden` panels and ← / → keys.
- **Swipe** — pointer events on the stage; a horizontal drag of ≥ 48 px that is 1.4× larger vertically than
  horizontally moves to the next / previous slide, ignoring buttons, links, the notes card and the drawer.
- **Deep links** — `#slide-1` … `#slide-7` load that slide; navigation updates the hash with
  `history.replaceState` (wrapped in try/catch for `file://`).
- **Focus visibility** — bronze-bright outline on dark chrome and overlays, bronze outline inside paper slides.
- **Chrome responsive rules** — deck title hidden ≤ 1040 px; top/bottom bar labels (`where`, hint) hidden and
  bottom bar centred ≤ 900 px; button labels become icon-only and brand city/separator hidden ≤ 720 px;
  counter hidden ≤ 560 px. No horizontal overflow at 1440, 768 or 390 px.
- **Reduced motion** — slide-in and drawer-in animations and all transitions are disabled.

## Constraints

- Static item: `index.html`, `styles.css`, `app.js` only — no `package.json`, no build step, no dependencies.
- Relative asset paths only (it must work from `/templates/thornbury-evening-sale/`); zero external requests,
  fonts, scripts, images, analytics, tracking, API keys or personal data.
- All artwork, motifs, icons and the favicon are original inline SVG drawn for this item; no photographs or
  AI-generated images.
- Semantic HTML: one `h1` per slide (where a display title exists), `h2` for other slide titles, a labelled
  table with `caption` / `th` / `scope`, a `figure` with caption for the painting, real buttons for controls.
- English-only demo copy; `meta.json` carries the Chinese gallery card title and description in `i18n.zh`.
- `meta.json`: `type: templates`, `category: presentation`, `style: editorial`, `source.type: original`,
  `license: MIT`, `entry: index.html`, `preview: preview.webp`, `stack: [html, css, javascript, inline-svg]`.

## Acceptance checks

- `npm run build -- --slug templates/thornbury-evening-sale` and `npm run screenshot -- --slug
  templates/thornbury-evening-sale` produce a fresh 1440 × 900 `preview.webp` of the cover slide under 1 MB.
- `npm run validate`, `npm test`, `npm run screenshot -- --slug templates/thornbury-evening-sale --check
  --verify-preview` and `npm run check:gallery` pass; the demo renders clean at 1440, 768 and 390 px with no
  console errors, failed resources, external requests or horizontal overflow.
- All seven slides fit inside the 1200 × 675 canvas with no clipped text; the cover and slide 02 share the
  same appreciated editorial composition; each artwork reads as a distinct, intentional plate.
- Keyboard: arrows / PageUp / PageDown / Space / Home / End move slides and wrap; `I`, `N`, `Esc` work as
  described; focus is visible and restored correctly after closing the drawer and notes; the drawer traps and
  restores focus.
- Slide 03 lot cards toggle selection and the note strip; slide 04 tabs switch panels by click and ← / →;
  drag/swipe changes slides; `#slide-4` deep link opens slide 4; reload keeps the current hash.
- With `prefers-reduced-motion: reduce`, no slide or drawer animation plays and the page is immediately
  readable; with motion allowed, transitions stay short and calm.
- All copy is English, fictional and internally consistent: the dates (Saturday 20 March 2027; viewing 6–19
  March; telephone/absentee deadline 17:00, Friday 19 March; collection Monday 22 March) and the numbers
  (forty lots; 25% buyer's premium; Lot 12 estimate £380,000–520,000) agree across slides.
- `meta.json` passes validation, `README.md` and `prompt.md` contain no scaffold placeholders, and the README
  records the topic’s origin (agent-proposed, selected by the maintainer).

> AI生成
