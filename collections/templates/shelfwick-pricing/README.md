# Shelfwick — Bookshop Inventory Forecasting Pricing

A static, Swiss-grid pricing page for **Shelfwick**, a fictional inventory forecasting SaaS for independent
bookshops. The page pairs strict editorial typography (warm paper, ink, cobalt accent, zero radii, hairline
rules) with a working pricing flow: a live usage estimator, three plan cards whose suggested state follows the
estimator, a feature comparison table, a native FAQ accordion and a demo trial dialog.

The brand, plan names, prices, address, email and product claims are **fictional demo content**. No account is
created, no payment is processed, and nothing is sent or stored anywhere. The email uses the IANA-reserved
`.example` TLD.

## What it is for

- A starting point for a SaaS product that needs a typographic, grid-led pricing page without a framework or
  build step.
- A reference for a static pricing calculator in plain HTML, CSS and JavaScript: plan data, add-ons, annual
  discount and recommendation rules live in one small script, and every control updates the same state.
- A Swiss-style layout study: poster-scale headline, 12-column grid, monospaced metadata, flat ink blocks and a
  single cobalt accent instead of shadows or gradients.

## Page structure and interactions

| Section | Contents | Interactions |
| --- | --- | --- |
| Topline + masthead | Ink topline (`Shelfwick — Inventory forecasting`, `Plans & pricing · 2026 edition`, `For shops with 1–12 branches`); sticky masthead with a book-shelf mark, `SHELFWICK` wordmark, anchors `Estimator` / `Plans` / `Compare` / `FAQ` and an ink `Start trial` button | Anchor links scroll to sections (instant under reduced motion); `Start trial` opens the trial dialog for the currently suggested plan |
| Hero + estimator (`#calculator`) | Left: eyebrow `01 — Plans & pricing`, three-line headline `Know what to / reorder. Before / the shelf empties.`, intro copy, three trial highlights and an original SVG plate showing book spines beside a rising six-week demand line. Right: `Build your monthly plan` panel with branches slider (1–12), active-titles slider (500–20,000 in steps of 500), monthly/annual billing toggle, three add-on checkboxes, live total, breakdown and `Growth suggested` badge | Every control updates the estimate instantly: suggested plan, total, billing note, breakdown (base plan, add-ons, annual saving) and the `Suggested` state and prices of the three plan cards. The total block is an `aria-live="polite"` region |
| Plans (`#plans`) | Section index `02 — Plans`, heading `Three plans. Priced for the size of your shop.`, three bordered plan cards (`Starter`, `Growth`, `Pro`) with limits, six features and a `Start 21-day trial` button; footnote about GBP, VAT, add-ons and the demo | The card for the suggested plan turns ink-black with a cobalt `Suggested` tag; changing sliders or billing re-highlights the matching card and updates every card's price and billing line. Each card's trial button opens the dialog for that plan with the current estimate |
| Compare (`#compare`) | Section index `03 — Compare`, heading `Every feature, line by line.`, a four-column table grouped into `Forecasting & stock`, `Branches & team` and `Support & onboarding`, plus an add-ons note | Horizontally scrollable wrapper on narrow screens (`role="region"`, `tabindex="0"`, keyboard-scrollable); included/excluded cells pair visible marks with screen-reader text |
| FAQ (`#faq`) | Sticky left intro `04 — FAQ` and `Questions before you count your shelves.`; right column of six native `<details>` items covering trial, active titles, plan changes, stock import, overage and privacy | Native accordion: first item open by default, click or keyboard toggles, plus/minus icon driven by `[open]` |
| Footer (`#contact`) | Oversized `SHELFWICK.` wordmark, tagline, four columns (`Product`, `Company`, `Contact`, `Demo notice`) and a mono base line | Anchor links only; no external requests |
| Trial dialog (`#trial-dialog`) | Native modal `<dialog>` with ink bar, close button, `Start your trial on <plan>`, estimate sentence, `Plan` / `Billing` / `Estimated total` facts, optional fit warning and demo notice | Opened by the masthead or any plan button; shows the clicked plan (or the suggested plan from the masthead) priced with the current billing, add-ons and sliders. If the clicked plan does not cover the current branches or titles, a cobalt note names the plan that does. Close button, `Esc` and backdrop click close it; focus returns to the trigger |

## Pricing model

| Plan | Monthly | Annual (per month) | Branches | Active titles |
| --- | --- | --- | --- | --- |
| Starter | £24 | £19 (billed at £228/yr) | 1 | 1,500 |
| Growth | £59 | £47 (billed at £564/yr) | 5 | 8,000 |
| Pro | £129 | £103 (billed at £1,236/yr) | 12 | 20,000 |

Add-ons (available on every plan): Supplier EDI bridge +£35/mo, Consignment & returns ledger +£25/mo, Gift &
event preorder module +£19/mo.

- **Suggested plan:** the smallest plan that covers both sliders — Starter for 1 branch and up to 1,500 titles,
  Growth up to 5 branches and 8,000 titles, Pro otherwise (up to 12 branches and 20,000 titles).
- **Annual billing:** takes 20% off the monthly subtotal (base plan plus selected add-ons) and rounds to the
  nearest pound; the breakdown shows base plan, add-ons and the annual saving, so the lines add up to the total.
- **Defaults:** 3 branches, 4,500 active titles, monthly billing, no add-ons — which suggests Growth at £59/mo.

## Run it

Static files only — no `package.json`, no build step, no dependencies:

- Open `index.html` directly, or
- From the repository root: `npm run build -- --slug templates/shelfwick-pricing` then `npm run preview` and
  visit `http://127.0.0.1:4173/templates/shelfwick-pricing/`.

Live demo: `https://vibe.baiwumm.com/templates/shelfwick-pricing/`.

## Assets and credit

- Original HTML, CSS, JavaScript and copy, MIT licensed. No third-party code or libraries.
- The brand mark, the shelf-and-forecast plate and the inline favicon are original inline SVG drawn from
  geometric primitives in this folder; no external images or fonts.
- Typography uses local system stacks only: a Helvetica-class grotesque for display and body
  (`"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif`) and a system monospace stack for
  labels, prices and metadata.
- Brand, plan names, prices, address and email are fictional. `shelfwick.example` uses the IANA-reserved
  `.example` TLD.

## Known limits

- Demo pricing only: the estimator, plan highlight and trial dialog run entirely in memory; nothing is saved,
  submitted or charged, and reloading resets the defaults.
- English-only interface copy; `meta.json` carries a Chinese gallery card title/description for the Vibe Kit
  directory.
- The comparison table scrolls horizontally inside its own bordered wrapper below 680 px so the page itself
  never scrolls sideways.
- Typography metrics vary slightly by platform depending on which grotesque and monospace fonts are installed
  locally.

## Build history

- **2026-12-27 — initial build, accepted same day.** Topic proposed by the agent and selected by the
  maintainer in coarse-directive mode (`templates` requested with no brief; card
  `shelfwick-pricing · templates/saas · style swiss` chosen from three candidates). Built from scratch as a
  static pricing page with the estimator, plan cards, comparison table, FAQ and demo trial dialog described
  above. No third-party prompt, template, screenshot or asset was used.
- **2026-12-27 — post-acceptance calibration.** 选题由 Agent 提案、维护者选定；验收后按成品校准 `prompt.md`。
  After the maintainer accepted the demo on 2026-12-27 with no change requests, `prompt.md` was recalibrated
  against the accepted build (responsive breakpoints, skip-link focus target and live-region scope). There
  were no visual changes, so `preview.webp` stays fresh.
