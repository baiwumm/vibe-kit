# Thornbury House — Evening Sale Preview Deck

An editorial, auction-house preview deck for **Thornbury House**, a fictional London saleroom, presenting its
Spring Evening Sale of Saturday 20 March 2027. It is a complete static slide experience: seven 16:9 slides on a
1200 × 675 canvas, scaled to fit any viewport, built as one HTML page with original inline SVG artwork plates
and no dependencies.

Everything is fictional demo content: the auction house, artists, lots, estimates, provenance, condition notes,
address, phone number, email (`saleroom@thornburyhouse.example`, IANA-reserved `.example` TLD), the
"Thornbury Live" platform and every figure. No bidding, payment or data collection happens anywhere.

## What it is for

- Auction houses, galleries and art-fair teams that want a catalogue-style preview deck they can present from a
  browser or embed on a website — and adapt by editing the copy inside `index.html`.
- A dependency-free presentation-viewer pattern in plain HTML, CSS and JavaScript: slide state, a scaled 16:9
  canvas, an index drawer, speaker notes, keyboard/swipe navigation and deep links, all in one small script.
- An editorial layout study: ivory paper, Georgia display type, DIN-class micro-labels, hairlines, a bronze
  accent, and a single deep-ink contact panel, with every artwork drawn from code.

## Slides and interactions

| # | Slide | Contents | Interactions |
| --- | --- | --- | --- |
| 01 | Cover | Kicker `Spring Evening Sale`, 126px `Evening / Sale.` with an italic word and bronze full stop, italic sub-line, three-column Date / Saleroom / Viewing block, and an original SVG arch motif (the Bruton Place entrance, `MCMXI` plaque) captioned `The saleroom entrance · 9 Bruton Place` | Deck navigation; all chrome below |
| 02 | The lead lot | Kicker `Lot 12 — Featured work`, 94px `Ochre / Nocturne.`, artist `Mara Ellery (1889–1964)`, medium line, estimate `£380,000 – 520,000`, provenance `Private collection, Sussex, since 1968`, a condition-report pointer, and the framed 344 × 430 SVG painting with a catalogue caption | Deck navigation |
| 03 | Six lots to watch | 60px `Six lots to watch.`, right-hand note, 3 × 2 grid of six lots (03, 08, 12, 19, 27, 34) each with a 112 × 140 original SVG plate, artist, title, estimate; Lot 12 is preselected; a `Lot note` strip below | Click any lot card to select it (`aria-pressed`, bronze top rule and diamond marker) and update the live-politeness note strip with that lot's medium, estimate and provenance line |
| 04 | Provenance & condition | 66px `Provenance / & condition.`, italic intro, report credit, and a right-hand tabbed record: a four-entry timeline (1931 → 1933 → 1968 → 2026) and a condition report (`Overall condition: very good` plus support, surface, frame and examination rows) | Tab buttons (`role="tablist"`): click, or ← / → while a tab is focused, to switch panels; `aria-selected`, roving `tabindex` and `hidden` panels |
| 05 | Estimates at a glance | 60px `Estimates, at a glance.`, an eight-row table (Lot, artist & work, estimate) with a dot-and-bar range plot on a square-root scale to £520,000; the Lot 12 row is tinted paper with a bronze bar | Deck navigation; the table is static and reads cleanly to screen readers (`caption`, `th`, `scope`) |
| 06 | The evening | 68px `The evening.`, six-stop horizontal timeline from 17:00 to 21:15 (doors, champagne, sale begins, interval, sale resumes, reception); the 19:00 stop is highlighted in bronze; house notes along the footer | Deck navigation |
| 07 | Bidding & contact | 66px `How to bid.`, 2 × 2 numbered methods (in person, telephone, absentee, online), closing line `Good evening, and good luck at the sale.`, and a deep-ink contact panel with address, bidding office phone (`tel:`), email (`mailto:`), viewing, deadlines, terms and a ghosted `T` monogram | `tel:` / `mailto:` links only; deck navigation |

## Viewer chrome and keyboard

- **Top bar** — round `T` seal, `Thornbury House / London`, deck title, `Lot index`, `Notes`, slide counter,
  and round previous / next buttons.
- **Bottom bar** — viewing line, seven progress ticks (the active tick widens and turns bronze) and the shortcut
  hint. Clicking a tick jumps to that slide.
- **Lot index drawer** — a right-hand dialog listing all seven slides with number, title and blurb; the current
  slide carries `aria-current`. Opens from the button or `I`; closes with its ×, the scrim, `Esc` or by picking
  a slide. Focus moves into the drawer, is trapped while open, and returns to the element that opened it.
- **Speaker notes** — a dark note card above the bottom edge showing the current slide's note (updated on every
  slide change). Toggled by the `Notes` button or `N`; `Esc` closes it and returns focus to the button.
- **Keyboard** — `←` / `→`, `PageUp` / `PageDown` and `Space` (unless a button or link has focus) move between
  slides and wrap at the ends; `Home` / `End` jump to the first / last slide; `I` toggles the index, `N` toggles
  notes, `Esc` closes the open overlay. Arrow keys on a focused tab switch tabs without changing the slide.
- **Pointer / touch** — horizontal drags of 48 px or more on the stage move to the previous / next slide; buttons,
  links and the notes card are excluded.
- **Deep links** — `#slide-1` … `#slide-7` open the matching slide (`history.replaceState` keeps the hash in sync
  while navigating); the hash is also honoured on `hashchange`.
- **Announcements** — a visually hidden `aria-live` status line announces `Slide N of 7: <title>` on change.

## Run it

Static files only — no `package.json`, no build step, no dependencies:

- Open `index.html` directly in a browser, or
- From the repository root: `npm run build -- --slug templates/thornbury-evening-sale` then `npm run preview`
  and visit `http://127.0.0.1:4173/templates/thornbury-evening-sale/`.

All asset references are relative (`styles.css`, `app.js`), so the deck works from the
`/templates/thornbury-evening-sale/` sub-path.

## Assets and credit

- Original HTML, CSS, JavaScript, copy and artwork, MIT licensed. No third-party code, libraries or images.
- Every artwork plate, the cover arch motif, the seal, the icons and the data-URI favicon are original inline
  SVG drawn in `index.html` (shared `<symbol>` definitions used by the cover, the lead-lot slide and the
  highlights grid). No external images or fonts.
- Typography uses local system stacks only: Georgia for serif display and catalogue captions, a DIN-class
  grotesque (`Bahnschrift`, `DIN Alternate`, `Segoe UI`) for micro-labels, `Segoe UI` for body copy and a
  monospace stack (`Cascadia Mono`, `Consolas`, `SF Mono`) for counters, estimates and lot numbers.
- Brand, artists, lots, estimates, provenance, condition notes, address, phone number and email are fictional.
  `saleroom@thornburyhouse.example` uses the IANA-reserved `.example` TLD. The phone number uses the UK
  Ofcom drama range.

## Known limits

- The 1200 × 675 slide canvas scales down as one piece below desktop widths rather than reflowing into a mobile
  layout; at 390 px the slide is drawn at about 0.3× and is best read in landscape. Chrome labels switch to
  icon-only buttons and the counter is hidden on very narrow screens.
- English-only interface copy; `meta.json` carries a Chinese gallery card title and description for the Vibe
  Kit directory.
- No persistence and no fullscreen API: the current slide lives in the URL hash only, so a reload returns to
  the same slide but notes, tab and lot selections reset to their defaults.
- Typography metrics vary slightly by platform depending on which local serif, grotesque and monospace fonts
  are installed; the screenshots are captured with Georgia, Bahnschrift and Cascadia Mono on Windows.
- The range plot on slide 05 uses a square-root scale so small estimates remain legible; the caption and header
  say so, and the exact figures are printed beside every bar.

## Build history

- **2026-12-30 — initial build (pending maintainer acceptance).** Topic proposed by the agent in
  coarse-directive mode (`templates` requested with no brief; card
  `thornbury-evening-sale · templates/presentation · style editorial` selected by the maintainer from three
  rendered high-fidelity visual drafts). Built from scratch as a dependency-free static deck with the seven
  slides, viewer chrome, lot index drawer, speaker notes, progress ticks, in-slide lot picker, provenance /
  condition tabs, keyboard, swipe and deep-link navigation described above. No third-party prompt, template,
  screenshot or asset was used.
- **Prompt source:** agent-proposed topic, selected by the maintainer. `prompt.md` was written from this final
  implementation; it will be re-calibrated once the maintainer accepts the demo.

> AI生成
