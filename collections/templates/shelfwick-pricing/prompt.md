# Build brief — Shelfwick Bookshop Forecasting Pricing

Build a complete, static pricing page for **Shelfwick**, a fictional inventory forecasting SaaS for
independent bookshops with 1–12 branches. Deliver it as dependency-free HTML, CSS and JavaScript with original
copy and inline SVG artwork. Brand, plan names, prices, address, email and product claims are fictional; the
email uses the IANA-reserved `.example` TLD and no external request of any kind is allowed.

## Deliverables

- `index.html` — document shell, meta tags, inline data-URI favicon, brand-mark SVG symbol, shelf-and-forecast
  plate, hero estimator form, plan cards, comparison table, FAQ accordion, footer and the native trial dialog.
- `styles.css` — design tokens, layout, components, responsive rules and reduced-motion overrides.
- `app.js` — plan and add-on data, estimator state, recommendation rules, price calculation, plan-card syncing
  and trial dialog content.
- `meta.json`, `README.md`, `prompt.md` and `preview.webp` (1440×900, captured from the built page with the
  repository screenshot script).

## Goal and audience

- Audience: owners and buyers at independent bookshops comparing a forecasting subscription; secondarily,
  front-end developers who want a reusable static pricing-calculator pattern.
- Experience: a confident, typographic pricing page that behaves like a small tool — move the branch and title
  sliders, switch billing, tick add-ons, and watch the recommended plan, monthly total and plan cards update
  together before opening a short trial summary.

## Visual direction

- Swiss International Style in the lineage of the `swiss` style, distinguished from a red-accent specimen by a
  cobalt accent: warm paper `#F3F0E7`, surface `#FCFAF4`, ink `#111110`, soft ink `#2E2C27`, muted `#6A665C`,
  tint panel `#E7E3D7`, cobalt accent `#2447E0`, bright cobalt `#8EA2FF` on ink surfaces, accent wash `#E5E9FF`,
  hairlines `rgba(17,17,16,0.18)`.
- Zero border radius everywhere, no gradients and no drop shadows; depth comes from 1 px ink borders, flat ink
  blocks, tint panels and the cobalt accent.
- Type: local Helvetica-class grotesque stack for display and body, local system monospace for labels, prices
  and metadata (`font-variant-numeric: tabular-nums`). Display headings use weight 800 with tight tracking
  (`-0.04em` to `-0.05em`) and line-height `0.9–0.95`; body copy is `14–18px` with `1.5–1.6` line-height;
  mono labels are `10–11px` uppercase with `0.05em–0.08em` tracking.
- Layout: 12-column grid inside `min(100% - 2 * clamp(16px, 3vw, 48px), 1360px)` with `24px` gutters. Hero is
  7 / 5 columns (copy / estimator); section heads are 7 / 5; FAQ is 5 / 7 with a sticky intro. Breakpoints:
  hero stacks at ≤1040 px (the estimator is capped at 680 px), plan cards stack at ≤980 px, masthead becomes
  static with its nav wrapping into a scrollable second row, the estimator widens to the full container, and
  section heads and FAQ stack at ≤860 px, the estimator result stacks and the footer drops to one column at
  ≤560 px, the topline hides its middle label at ≤640 px, and the topline centres while hiding its right label
  at ≤480 px.
- Motion: short linear colour swaps (`150ms`) on links and buttons, `cubic-bezier(0.22, 1, 0.36, 1)` for plan
  card colour transitions and the trial dialog entrance, and smooth anchor scrolling only under
  `prefers-reduced-motion: no-preference`. All animation and smooth scrolling are removed under reduced motion.

## Page structure

1. **Topline + sticky masthead** — ink topline with three mono labels; paper masthead (72 px tall, 1 px ink
   bottom border) with a 30 px book-shelf mark, `SHELFWICK` wordmark, anchors `Estimator`, `Plans`, `Compare`,
   `FAQ`, and an ink `Start trial` button. Sections use `scroll-margin-top: 86px` on desktop and `12px` when the
   masthead is static on small screens.
2. **Hero + estimator (`#calculator`)** — left column: eyebrow `01 — Plans & pricing` with a cobalt square,
   three-line display headline `Know what to / reorder. Before / the shelf empties.` (`Before` in cobalt),
   intro paragraph, three mono proof points (`21-day free trial`, `No card required`, `CSV & ISBN import`), and
   a bordered 720×190 SVG plate showing book spines on a shelf beside a rising six-week demand line that
   crosses a dashed reorder threshold, captioned `Fig. 01 — From shelf to six-week forecast` /
   `Reorder signal · 6 days`. Right column: the bordered estimator panel with `Instant estimate`, heading
   `Build your monthly plan`, a cobalt suggested-plan badge, the form fields, an ink result block and a mono
   fine-print line.
3. **Plans (`#plans`)** — section index `02 — Plans`, heading `Three plans. Priced for the size of your shop.`,
   intro note, and three bordered cards sharing a grid: `Starter`, `Growth`, `Pro`. Each card has a mono index,
   a hidden-by-default cobalt `Suggested` tag, plan name, one-line description, large price with `/mo`,
   billing line, limits line, six bullet features and a full-width `Start 21-day trial` button. The suggested
   card uses an ink background with paper text and a cobalt CTA. A mono footnote sits below the grid.
4. **Compare (`#compare`)** — section index `03 — Compare`, heading `Every feature, line by line.`, and a
   bordered, horizontally scrollable four-column table (`Feature`, `Starter`, `Growth`, `Pro`) grouped into
   `Forecasting & stock`, `Branches & team` and `Support & onboarding`. Marks pair a visible `✓` or `—` with
   screen-reader text `Included` / `Not included`. A mono note below lists the three add-ons and prices.
5. **FAQ (`#faq`)** — section index `04 — FAQ` and heading `Questions before you count your shelves.` in a
   sticky left column; six native `<details>` items on the right: 21-day trial, active-title definition,
   changing plans or billing, importing stock, outgrowing a limit and data privacy. The first item is open by
   default; the summary shows a mono index, question and a plus/minus icon driven by `[open]`.
6. **Footer (`#contact`)** — ink footer with an oversized `SHELFWICK.` wordmark, tagline, four columns
   (`Product` anchors, `Company` fictional Bristol address, `Contact` `hello@shelfwick.example` and hours,
   `Demo notice`) and a mono base line with the fictional-brand and template-demo notices.
7. **Trial dialog (`#trial-dialog`)** — native modal `<dialog>` with ink title bar (`Shelfwick — 21-day
   trial` + close button), eyebrow `No card required`, heading `Start your trial on <plan>`, an estimate
   sentence, a `Plan` / `Billing` / `Estimated total` fact list, an optional cobalt fit warning, a mono demo
   notice and a `Back to the pricing page` button.

## Pricing data and rules

| Plan | id | Monthly | Annual (per month) | Branches | Active titles |
| --- | --- | --- | --- | --- | --- |
| Starter | `starter` | £24 | £19 | 1 | 1,500 |
| Growth | `growth` | £59 | £47 | 5 | 8,000 |
| Pro | `pro` | £129 | £103 | 12 | 20,000 |

- Add-ons: `edi` Supplier EDI bridge +£35/mo, `returns` Consignment & returns ledger +£25/mo, `preorder` Gift
  & event preorder module +£19/mo.
- Estimator defaults: 3 branches, 4,500 active titles, monthly billing, no add-ons — suggesting Growth at
  £59/mo.
- Suggested plan: the first plan in Starter → Growth → Pro order whose branch and title limits both cover the
  current sliders (so 1 branch and ≤1,500 titles suggests Starter; ≤5 branches and ≤8,000 titles suggests
  Growth; anything larger suggests Pro).
- Annual billing takes 20% off the monthly subtotal (base plan plus selected add-ons) and rounds to the nearest
  pound: `annualMonthly = round((plan.monthly + addons) * 0.8)`, `annualTotal = annualMonthly * 12`.
- The estimator breakdown shows base plan at monthly price, add-ons at monthly price and, when annual is
  selected, `Annual saving (20%)` as a negative line, so the lines add up to the displayed total. Plan cards
  show each plan's own annual price and `Billed annually at £…` when annual billing is selected.
- Plan features shown on the cards: Starter — weekly forecast, reorder suggestions, 3 supplier CSV feeds, 1
  staff seat, CSV & PDF exports, email support; Growth — daily forecast, reorder suggestions, 12 supplier CSV
  feeds, 3 staff seats, CSV & PDF exports, priority email support; Pro — hourly forecast, reorder suggestions,
  unlimited supplier CSV feeds, unlimited staff seats, multi-branch stock transfers, named onboarding.
- Comparison table rows: branches (1 / 5 / 12), active titles (1,500 / 8,000 / 20,000), forecast refresh
  (weekly / daily / hourly), supplier CSV feeds (3 / 12 / unlimited), reorder suggestions (all included), CSV &
  PDF exports (all included), staff seats (1 / 3 / unlimited), multi-branch transfers (Pro only), stocktake
  worksheets (all included), priority email support (Growth and Pro), named onboarding (Pro only), 21-day trial
  (all included).

## Key interactions

1. **Estimator updates** — range inputs, billing radios and add-on checkboxes update the branch and title
   outputs, suggested-plan badge, displayed total, billing note, breakdown rows, saving row visibility, plan
   card prices/billing lines and the single `Suggested` plan card immediately on `input` and `change`.
2. **Plan suggestion** — only the suggested plan card carries `.is-suggested` and shows its `Suggested` tag;
   dragging the sliders across a limit moves the highlight and tag to the next or previous card.
3. **Trial dialog** — the masthead button opens the dialog for the suggested plan; each plan card button opens
   it for that plan. The dialog quotes the clicked plan with the current billing, add-ons and sliders. If that
   plan does not cover the current branches or titles, a cobalt note states the plan's limits and names the
   plan that does fit. Close button, `Esc` and backdrop click close it, restore focus to the trigger and
   remove the scroll lock.
4. **FAQ and table accessibility** — native `<details>` toggles by click and keyboard; the comparison table
   wrapper is a focusable region with an accessible name; all marks have screen-reader text.
5. **Keyboard and responsive behaviour** — skip link targeting a focusable `main`, visible focus rings
   (cobalt on light surfaces, paper on ink surfaces), labelled sliders with outputs, fieldset/legend groups,
   `aria-live="polite"` estimate total, no horizontal page scrolling at 1440 / 768 / 390 px.

## Constraints

- Pure static HTML/CSS/JS with relative asset paths (`./styles.css`, `./app.js`); no framework, no build step,
  no external fonts, scripts, images or network requests.
- Keep all files inside `collections/templates/shelfwick-pricing/`; inline SVG favicon via data URI.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`, `dialog`), one `h1`, logical heading order,
  descriptive accessible names on drawings.
- No secrets, analytics, tracking, personal data, real brand references or payment handling.

## Acceptance checks

- Default state shows 3 branches, 4,500 active titles, monthly billing, no add-ons, `Growth suggested`, £59/mo
  and the Growth card highlighted in ink with its `Suggested` tag.
- Moving branches to 1 and titles to 1,500 suggests Starter at £24/mo; moving branches to 6 or titles to 8,500
  suggests Pro at £129/mo; the highlighted card and badge always match.
- Switching to annual shows rounded 20%-off totals, a visible annual saving row whose arithmetic adds up, the
  annual billing note with the yearly total, and every plan card at its annual price and yearly billing line.
- Ticking add-ons adds their monthly prices to the total and breakdown; annual savings still apply to the whole
  subtotal.
- Opening the trial dialog from each plan shows that plan's name, billing and total; clicking Starter while
  the sliders need Growth shows the fit warning naming Growth; closing restores focus and scrolling.
- Zero console errors, page errors, failed resources or external requests; no horizontal page overflow at
  1440, 768 and 390 px; main interactions work with keyboard only; reduced motion removes animations,
  transitions and smooth scrolling.
- `preview.webp` is captured at 1440×900 from the built page via the repository screenshot script.
