# Margin Notes — Copywriter Portfolio (reproducible brief)

Build a single-page portfolio for a fictional freelance copywriter where typography does the work: an oversized ink headline with highlighter strokes, a code-drawn “copy deck” that types its improved line in front of the visitor, before/after writing samples filtered by type, a tone-of-voice playground on an ink band, three service packages, client quotes, a newsletter and contact form that are honest local samples, and a quiet footer. No photographs, no illustrations, no gradients or shadows: flat paper, ink and a single highlighter accent.

This document describes the final delivered build (`collections/templates/margin-notes-copywriter/`) and its acceptance checks. It is written from the implementation, not from any third-party prompt.

## 1. Fixed fictional values

Use these values exactly so the content, samples and checks stay consistent:

- Brand: **Tessa Marlow** (first name `Tessa`, surname `Marlow` shown with a marker stroke behind it). City: **Bristol**. Specialty: **websites, product pages and email**. Role: freelance copywriter. Template title: `Margin Notes — Copywriter Portfolio`. Document title: `Tessa Marlow — Freelance Copywriter`.
- Fictional clients (invented; use exactly these names): **Pennywick** (budgeting app for freelancers), **Taskpost** (project tracker for small studios), **Fern & Fold** (The Weekender bag), **Pebble Lane Coffee** (coffee subscriptions), **Wren & Wheel** (cargo-bike courier co-op), **Tanner & Tread** (family cobbler since 1934).
- Sample data, voices, packages, quotes, form options and error messages: section 4 below. Every result chip carries the word `sample`; every form confirmation says the form is a sample and nothing was sent. Email placeholders use `you@example.com`.
- No real brands, campaigns, slogans, people, logos or third-party platform names anywhere in the page, slug, metadata or alt text. No external links in the page.

## 2. Stack and project setup

- **Vite 8** + **React 19** + **TypeScript 7** (strict, `tsc --noEmit` in `npm run build`), **Tailwind CSS 4** through `@tailwindcss/vite`. The repository's current toolchain is used rather than older pinned versions; do not add a `tailwind.config.js` — design tokens live in `@theme` inside `src/index.css`.
- Runtime libraries: `motion` (import from `motion/react`), `lucide-react` (icons limited to `Menu`, `X`, `ArrowRight`, `ArrowDown`, `Copy`, `Check`), `@fontsource-variable/fraunces`, `@fontsource-variable/hanken-grotesk`, `@fontsource/ibm-plex-mono` (import `latin-400.css` and `latin-500.css`). No other packages, no icon fonts, no CDN links, no analytics, no external requests.
- `vite.config.ts`: `base: './'`, `plugins: [react(), tailwindcss()]`, `build: { outDir: 'dist', sourcemap: false, assetsInlineLimit: 0 }`. The demo is served from `/templates/margin-notes-copywriter/`, two directories deep, so every emitted asset path must be relative.
- `npm run build` runs `tsc --noEmit && vite build`; `dist/` contains only `index.html`, hashed files in `assets/` (JS, CSS, bundled woff2 fonts) and `favicon.svg`. Nothing from `src/` is copied verbatim. `package-lock.json` is committed; `node_modules/` and `dist/` are not.
- `index.html`: `lang="en"`, charset, viewport, `<title>Tessa Marlow — Freelance Copywriter</title>` and `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />`. No meta description, Open Graph tags, JSON-LD or sitemap.
- `public/favicon.svg`: a 64×64 code-drawn icon — rounded paper square, serif `TM`, slightly tilted marker bar behind the letters.

## 3. Visual language

### Palette (Tailwind theme colours)

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#FAF4E4` | Page ground, ink-band text, form fields, result card on the ink band |
| `panel` | `#EDE3CB` | Before panels, second sheet, result-card note band, dividers and card borders (`border-panel`), card edges |
| `card` | `#FFFDF6` | Copy-deck card and sample cards |
| `ink` | `#1A1915` | Text, buttons, ink band, focus rings |
| `muted` | `#615C50` | Secondary text on paper/card/panel |
| `marker` | `#C8F169` | The only accent: highlighter strokes behind ink text, result/sample chips (ink text), status chips, bullets, the active voice pill's sliding underline, marker-coloured words on the ink band, text selection, favicon bar |

Rules: marker is never used as the colour of small text on paper or card. No gradients (a solid inline-SVG path is used for highlighter strokes), no box shadows except focus rings, no textures, no photographs, no illustrations, no emoji, no glows. Depth comes from paper/card/ink contrast, 1px hairlines and one offset sheet. Only the header uses `backdrop-blur`.

### Typography

- `--font-display: 'Fraunces Variable', 'Iowan Old Style', 'Palatino Linotype', Georgia, serif` — weights 600 and 900 for headlines, the “after” lines, package names/prices, pull quotes, the wordmark and the decorative quotation marks.
- `--font-sans: 'Hanken Grotesk Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif` — weights 400–600 for body, buttons, labels, pills and forms.
- `--font-mono: 'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace` — weights 400/500 for kickers, labels, briefs, numbers, chips, notes and attributions.
- Key sizes: hero H1 `clamp(46px, 6.4vw, 92px)`, line-height `0.95`, tracking `-0.03em`; section H2 `40px → 48px → 56px`, line-height `1.02`, tracking `-0.015em`; hero lede `19px`, line-height `1.55`, `max-w-[42ch]`; body copy 15–17px; sample “after” text Fraunces 600 `26px`, line-height `1.2`; copy-deck “after” line Fraunces 600 `26px` mobile / `28px` from 640px, line-height `1.15`; voice-lab base sentence Fraunces 600 `28px` / `32px`; voice-lab result Fraunces 900 `clamp(28px, 3vw, 42px)`, line-height `1.08`; quote Fraunces 600 `24px`, line-height `1.32`; package price Fraunces 900 `32px`; wordmark Fraunces 900 `22px`.

### Highlighter stroke

Implement one `Stroke` component: `relative isolate inline-block whitespace-nowrap` wrapper with an absolutely positioned block (`-z-10`, `origin-left`, `text-marker`) holding an inline SVG `viewBox="0 0 120 32"`, `preserveAspectRatio="none"`, `className="block h-full w-full overflow-visible"` and one irregular filled path:

`M2.5 7.5 C24 3 60 5.5 117.5 2.5 L116 25.5 C86 30 48 27 4 29.5 C3.2 21 2.8 14 2.5 7.5 Z` with `fill="currentColor"`.

The block's position is set in `em` through per-use presets so the stroke hugs the x-height of its line-height and scales with font size:

| Preset | Classes | Used by |
| --- | --- | --- |
| hero | `-left-[0.06em] -right-[0.07em] top-[0.32em] bottom-[0.03em]` | Hero H1 (line-height 0.95) |
| heading | `-left-[0.05em] -right-[0.06em] top-[0.34em] bottom-[0.01em]` | Section H2s and contact H2s (line-height 1.02–1.05) |
| deck | `-left-[0.05em] -right-[0.07em] top-[0.43em] bottom-[0.09em]` | Copy-deck after line (line-height 1.15) |
| sample | `-left-[0.04em] -right-[0.06em] top-[0.44em] bottom-[0.1em]` | Sample after lines (line-height 1.2) |
| wordmark | `-left-[0.06em] -right-[0.1em] top-[0.46em] bottom-[0.02em]` | Wordmark surname (line-height 1) |

Text colour inside the span never changes. With `grow` (and motion allowed) the block is wrapped in a `motion.span` that animates `scaleX` from 0 to 1, `origin-left`, over `0.6s` with `ease [0.22, 1, 0.36, 1]` after an optional delay; otherwise it renders statically at full width.

### Layout

- One `Container` component: `mx-auto w-full max-w-290 px-6` (1160px max width, 24px gutters). Use it everywhere.
- Sections: `py-16 md:py-24`; the ink voice-lab band `py-16 md:py-20`; the client line `py-10`; footer `py-12`.
- Radii: cards and inputs 6px (`rounded-md`), the copy deck and its offset sheet 10px (`rounded-[10px]`), buttons/chips/pills full (`rounded-full`), small checkboxes `rounded-xs`, before blocks `rounded-sm`.
- `html { scroll-behavior: smooth; scroll-padding-top: 5rem; -webkit-text-size-adjust: 100% }`; body uses paper/ink/sans at 16px with `-webkit-font-smoothing: antialiased`; selection is marker with ink text; `:focus-visible` outlines 2px ink with 3px offset; buttons get `cursor: pointer`; `svg { display: block }`. Do not put `scroll-mt-*` on sections — `scroll-padding-top` alone places anchors 80px from the top, clear of the 64px header.

## 4. Content model and copy

All copy lives in `src/content.ts` as one `as const` object shaped by exported types (`CategoryId`, `FilterId`, `VoiceId`, `NavLink`, `Sample`, `Category`, `Voice`, `Sentence`, `Package`, `Quote`, `Option<T>`), and components never hard-code user-facing strings. Display strings use three markup tokens parsed by `src/lib/rich.ts`:

- `*word*` → highlighter stroke behind the word (paper and card backgrounds).
- `_word_` → the word is coloured `text-marker` (ink band only; used for “voices” in the voice-lab title).
- `\n` → forced line break in a display headline.

`plainRich()` strips `*` and `_` for the typewriter and accessible labels. Keep these strings as written (including curly apostrophes and the minus sign `−`):

### Hero

- Eyebrow: `FREELANCE COPYWRITER · BRISTOL`
- Headline (`\n` = line break): `I write *less.*\nYou sell\n*more.*`
- Body: `I'm Tessa Marlow. I write websites, product pages and email for small brands that would rather be understood than admired.`
- Primary CTA: `See the before and after` → `#work` (ink pill, `ArrowDown` icon). Secondary CTA: `Try the voice lab` → `#voice-lab` (ink outline pill, `ArrowRight` icon).
- Copy deck: kicker `HOME PAGE HERO · DRAFT 4`; status chip `SHIPPED`; before label `Before`; before line `Take control of your finances with our all-in-one budgeting solution.`; after label `After`; after line `Your money, finally *on speaking terms.*`; margin note `−4 words. +1 reason to care.`; result chip `+28% free trials (sample)`.

### Clients

Label `SELECTED CLIENTS`; names in this order: `Pennywick`, `Taskpost`, `Fern & Fold`, `Pebble Lane Coffee`, `Wren & Wheel`, `Tanner & Tread`.

### Writing samples

Kicker `01 · WRITING SAMPLES`; title `One brief, *two versions.*`; intro `Every sample started as a real brief. The first line is what most brands settle for. The second is the one we ran.`; filter group label `Filter samples by type`; “all” chip `All`. Categories and labels: `websites` → `Websites`, `product-pages` → `Product pages`, `email` → `Email`, `taglines` → `Taglines`, `long-form` → `Long-form`. Card labels: `BRIEF`, `Before`, `After`, `Sample numbers`.

| # | Category | Brief | Before | After (with stroke) | Result chips |
| --- | --- | --- | --- | --- | --- |
| 1 | websites | Home page headline for Pennywick, a budgeting app for freelancers | Take control of your finances with our all-in-one budgeting solution. | Your money, finally `*on speaking terms.*` | `+28% free trials (sample)`, `−14% bounce (sample)` |
| 2 | websites | Pricing page intro for Taskpost, a project tracker for small studios | Flexible plans for teams of every size and budget. | One price. Every feature. Invite the `*whole studio.*` | `+11% plan upgrades (sample)`, `−18% pricing questions (sample)` |
| 3 | product-pages | Product page for the Weekender bag by Fern & Fold | The perfect blend of style and functionality for the modern traveller. | Two days of clothes. One bag. `*No luggage queue.*` | `+16% add to cart (sample)`, `−11% returns (sample)` |
| 4 | email | Win-back email for Pebble Lane Coffee subscriptions | We noticed you cancelled! Come back now and receive 25% off your next delivery! | The `*kettle's still on.*` Here's 25% off your next bag. | `38% opened (sample)`, `11% resubscribed (sample)` |
| 5 | taglines | Tagline for Wren & Wheel, a cargo-bike courier co-op | Fast. Friendly. Reliable. Professional. | Across town by five. `*No van, no drama.*` | `Painted on 6 cargo boxes (sample)` |
| 6 | long-form | About page for Tanner & Tread, a family cobbler since 1934 | We are a family-owned business committed to excellence and customer satisfaction. | Three generations of telling people the truth about their boots. Most are `*worth saving.*` | `Avg. time on page 4:10 (sample)` |

### Voice lab

Kicker `02 · THE VOICE LAB`; title `One line.\nSix _voices_.`; intro `Pick a product, then pick who's talking. The facts stay the same; the handshake changes.` Labels: line `THE LINE`, product `PRODUCT`, voice `VOICE`, note `WHAT THIS VOICE DOES`. Copy button: idle `Copy this line`, copied `Copied`, live-region status `Copied to your clipboard.`, failure `Clipboard blocked. Select the sentence and copy it by hand.`

Voice labels and notes (in this pill order):

| Voice id | Label | Note |
| --- | --- | --- |
| warm | Warm | Speaks to one reader, at their pace. |
| dry | Dry | One quiet joke. Never two. |
| blunt | Blunt | Says what happens, then stops. |
| bright | Bright | Lifts the mood. Keeps the facts. |
| poised | Poised | Slower rhythm. No hard sell. |
| plain | Plain | The facts, in the fewest words. |

Products (picker labels) and base sentences:

- `budgeting-app` → `Budgeting app`: `Our app rounds up your purchases and moves the spare change into a savings pot.`
- `cargo-courier` → `Cargo courier`: `Our cargo bikes deliver your parcel across the city on the same day.`
- `coffee-club` → `Coffee club`: `Our subscription sends a fresh bag of coffee to your door every two weeks.`

The full 3 × 6 rewrite set:

| Product | Warm | Dry | Blunt | Bright | Poised | Plain |
| --- | --- | --- | --- | --- | --- | --- |
| Budgeting app | Every purchase tucks a little something away for you. No fuss, no forms. | It rounds up your purchases and hides the change in a savings pot. You'll barely notice. | It rounds up your purchases and moves the change to savings. That's it. | Round up a coffee, round up a train ticket, and watch the little bits add up in savings. | Each purchase is rounded up. The difference settles, quietly, into your savings. | The app rounds up your purchases and puts the change into savings. |
| Cargo courier | Send it with us and we'll pedal it across town today. Carefully, and on time. | Your parcel crosses town by cargo bike today. We do the pedalling. You take the credit. | Your parcel crosses town today. By bike. | Your parcel gets a same-day bike ride across town. No vans, no waiting. | Across the city, the same day, by cargo bike. Done quietly. | Our cargo bikes deliver your parcel across the city today. |
| Coffee club | A fresh bag of coffee turns up on your doorstep every two weeks. We hope it makes your morning. | A fresh bag of coffee arrives every two weeks. We roast it. The kettle does the rest. | Fresh coffee, at your door, every two weeks. | A fresh bag of coffee lands on your doorstep every other week. Mornings just got easier. | Every two weeks, a fresh bag of coffee arrives at your door. No guessing, no queue. | We send a fresh bag of coffee to your door every two weeks. |

### Services

Kicker `03 · SERVICES`; title `Pick a lane. Or *all three.*`; intro `Most projects start with one. Plenty end up using all three.`; footnote `Fixed quote before we start. No hourly billing, no surprise invoices.`

| number | Name | Price | Unit | Turnaround | Items |
| --- | --- | --- | --- | --- | --- |
| 01 | Website copy | from $2,600 | — | 2 to 3 weeks | Page plan and message hierarchy; Every page written, then revised once; A handover sheet for your developer |
| 02 (featured) | Product page | from $950 | per page | 1 week | One page, one job; Headline, body, FAQ and button labels; Two rounds of edits |
| 03 | Email sequence | from $1,300 | — | 10 days | Up to five emails; Subject line options for each; Plain-text versions included |

### Quotes

Kicker `04 · KIND WORDS`; title `In *their* words.`

| Quote (the marker opening mark sits above; keep the closing `”`) | Attribution |
| --- | --- |
| We changed one headline and my sales calls got shorter. That’s the whole review.” | Ruth Okafor, founder, Pennywick |
| Half our words are gone. Nobody misses them, least of all the customers.” | Callum Reid, product lead, Taskpost |
| I used to dread sending emails. Now I just send them.” | Dee Whitaker, owner, Pebble Lane Coffee |

### Newsletter and contact

Section kicker `05 · SAY HELLO`.

Newsletter: title `A useful email, *once a month.*`; body `I take one real sentence from a shop, a site or an inbox, rewrite it, and show what changed and why. Nothing to buy at the end of it.`; sr-only label `Email address`; placeholder `you@example.com`; button `Sign me up`. Errors: `Please add your email address.` / `That doesn't look like an email address. Mind checking it?`. Success: `You're on the list. This is a sample form, so nothing was sent or stored.`

Contact form: title `Tell me what's *not working.*`; body `Rough notes are fine. I'll ask if I need more.`

- `Name` (placeholder `Your name`), `Email` (placeholder `you@example.com`).
- Legend `What do you need?` — checkboxes, in order: `Website`, `Product pages`, `Email`, `Not sure yet` (ids `website`, `product-pages`, `email`, `not-sure`).
- Legend `Budget` with a mono `optional` hint — radio pills, in order: `Under $2,000` (`under-2k`), `$2,000–5,000` (`2k-5k`), `$5,000+` (`5k-plus`), `Not sure yet` (`not-sure`). Nothing preselected; optional.
- `A few lines about the project` (placeholder `What are you selling, who is it for, and what should the page do?`), live hint `{count} of 20 characters minimum` (count capped at 20), `Send` button, mono note `Sample form — nothing leaves this page.`

Errors: name `Please add your name.`; email `Please add your email address.` / `That doesn't look like an email address. Mind checking it?`; needs `Pick at least one — 'Not sure yet' counts.`; message `Tell me a little about the project — 20 characters or more.` / `A few more words, please — 20 characters or more.` Success template: `Thanks, {name}. This is a sample form, so nothing was sent or stored.` (`{name}` is the trimmed name from the successful submit).

### Footer and navigation

Nav links (header, drawer and footer): `Work` → `#work`, `Voice lab` → `#voice-lab`, `Services` → `#services`, `Contact` → `#contact`. Header CTA `Start a project` → `#contact`; home links `#top` with `aria-label="Tessa Marlow — back to top"`. Menu strings: `Open menu`, `Close menu`, `Site menu`, `MENU`. Skip link `Skip to the writing` → `#work`. Footer: `Copywriting for websites, product pages and email · Bristol` and `Clients, results and quotes on this site are invented sample content.` No external credit line.

## 5. Section behaviour (build in this order)

1. **App shell** (`src/App.tsx`): root `div#top.min-h-screen.bg-paper.text-ink`; skip link first (`sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-70 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[14px] focus:font-semibold focus:text-paper`); `<Header />`, `<main>` with Hero → ClientLine → Samples → VoiceLab → Services → Quotes → Contact, `<Footer />`.
2. **Header** (`Header.tsx`): returns a fragment: `<header class="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">` with a `Container` grid (`grid h-16 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]`): wordmark link (`Wordmark`: `font-display text-[22px] font-black leading-none tracking-[-0.015em] text-ink`, first name, space, `Stroke` around surname), centre nav (`hidden lg:flex`, gap 6, `14px font-medium text-muted hover:text-ink`), right side with the desktop CTA (`hidden lg:inline-flex rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-paper`, `ArrowRight`) and the mobile menu button (`size-10 rounded-full border border-ink/15 lg:hidden`, `Menu`, `aria-label`, `aria-expanded`, `aria-controls="site-menu"`). Each nav link is `group relative isolate` with an `aria-hidden` stroke span: `pointer-events-none absolute inset-x-0 bottom-0.5 -z-10 h-2 origin-left -skew-x-12 scale-x-0 bg-marker transition-transform duration-150 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100`.
   The drawer is an `AnimatePresence` child rendered **outside** `<header>` (backdrop-filter would otherwise become the containing block for `position: fixed`): `motion.div#site-menu role="dialog" aria-modal="true" aria-label="Site menu"` with `fixed inset-0 z-50 flex flex-col bg-paper lg:hidden`, fade 200ms in and out. It shows a 64px top row (wordmark link + round close button with `X`, focused on open), a mono `MENU` eyebrow, four stacked links (Fraunces 600 34px, a mono index `01`–`04`, the same marker hover stroke, `border-b border-ink/10 py-4`) and the ink CTA pill. While open: body scroll locked, `Tab`/`Shift+Tab` cycle inside the drawer, `Esc` closes, clicking a link or the close button closes, a `matchMedia('(min-width: 1024px)')` change to desktop closes, and closing returns focus to the menu button on the next frame.
3. **Hero** (`Hero.tsx`): `<section class="relative overflow-x-clip">` (it carries no `id`; `#top` is the root div) with `Container` `grid min-h-[calc(100vh-64px)] items-center gap-12 py-14 lg:grid-cols-[1.08fr_1fr]`. Left: eyebrow (`font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-muted`), `motion.h1` (`fade up 24px / 500ms` on mount, `initial={false}` when reduced) whose `\n` lines are `span.block` containing `Rich` with `grow` and delay `0.55`, lede, two CTA links (`rounded-full px-5 py-3 text-[15px] font-semibold`; primary `bg-ink text-paper`, secondary `border border-ink text-ink hover:bg-ink hover:text-paper`).
   Right: `CopyDeck`. Wrapper `relative`; decorative `“` in `font-display font-black leading-none text-marker select-none pointer-events-none` at `-left-3 -top-10 text-[150px]`, `sm:text-[200px]`, `lg:-left-10 lg:-top-16 lg:text-[240px]`, `z-0`. Inside: `relative z-10 lg:-rotate-1`; an `aria-hidden` second sheet `absolute inset-0 translate-x-3 translate-y-3 rounded-[10px] border border-panel bg-panel`; the card `relative rounded-[10px] border border-panel bg-card p-6 sm:p-8`. Card contents: header row (mono kicker + `bg-marker` pill status), before panel (`rounded-sm bg-panel px-4 py-3`, mono label, `text-[15px] leading-snug text-muted line-through decoration-muted/60 decoration-1` line), after block (mono label + `p` with `min-h-[4.4rem] font-display text-[26px] sm:text-[28px] font-semibold leading-[1.15] text-ink`), then the margin note (`font-mono text-[11px] uppercase tracking-[0.14em] text-muted`) and a `min-h-8` slot for the result chip.
   Typing: a `useTypewriter(plainRich(after), { enabled: !reduced, delay: 850, speed: 60 })` hook reveals the plain line one character at a time with a `w-0.75`, 0.8em-high ink caret while typing; the paragraph also holds an `sr-only` copy of the full sentence (animated span is `aria-hidden`). When typing finishes: render `Rich` (stroke grows from the left 600ms, 0.05s delay; static when reduced) and mount a `motion.span` chip (`rounded-full bg-marker px-3 py-1.5 font-mono text-[12px] font-medium text-ink`) inside `AnimatePresence initial={false}` with pop `opacity 0→1, scale 0.92→1`, duration 250ms, delay 0.35s after typing completes (none under reduced motion).
4. **Client line** (`ClientLine.tsx`): `<section aria-label="SELECTED CLIENTS" class="border-y border-ink/10">`, `Container` `flex flex-wrap items-center gap-x-4 gap-y-2.5 py-10`; mono label `mr-1`; each name as `inline-flex items-center gap-4` containing a `size-1.5 rounded-full bg-marker` dot and the name in `font-display text-[19px] font-semibold leading-none text-ink/70`. No motion. At 1440 all six names plus the label must fit on one row.
5. **Samples** (`Samples.tsx`): `<section id="work" aria-labelledby="work-title" class="py-16 md:py-24">`. `Reveal` wraps `SectionIntro` (kicker, H2 with `RichLines`/heading stroke, intro) and the filter row (`role="group"`, `aria-label`, `mt-8 flex flex-wrap gap-2`): `All` plus one chip per category, each showing label and count (derived from the sample list), pill `border px-4 py-2 text-[14px] font-medium transition-colors duration-150`, active `border-ink bg-ink text-paper` with a `text-paper/60` count, idle `border-ink/15 text-muted hover:border-ink/40 hover:text-ink` with a `text-muted/70` count, `aria-pressed`.
   Grid: `mt-8 grid gap-6 lg:grid-cols-2`; with motion, a `motion.div layout` fades up 20px/450ms once on scroll (`viewport once, amount 0.08`); with reduced motion a plain `div`. Inside, `AnimatePresence mode="popLayout" initial={false}` maps visible samples to `SampleCard` keyed by `id`. Card: `motion.article` with `layout` (when motion allowed), `initial {opacity: 0, y: 16}`, `animate {opacity: 1, y: 0}`, `exit {opacity: 0, transition 150ms}`, `transition {duration: 0.25, delay: index * 0.04, ease EASE}`; reduced motion: `initial={false}`, no exit, zero duration. Classes: `flex flex-col rounded-md border border-panel bg-card p-6`. Content: mono `BRIEF` label, brief `mt-2 text-[16px] font-medium leading-snug text-ink`; columns `mt-5 grid flex-1 gap-5 border-t border-panel pt-5 sm:grid-cols-2 sm:gap-0`; Before column `sm:pr-5` with mono label and struck line on `rounded-sm bg-panel px-3 py-2.5 text-[15px] leading-relaxed text-muted line-through decoration-muted/60 decoration-1`; After column `border-t border-panel pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0` with mono label and `font-display text-[26px] font-semibold leading-[1.2] text-ink` containing `Rich` with the sample stroke preset; results block `mt-6 border-t border-panel pt-4` with mono `Sample numbers` label then `mt-2.5 flex flex-wrap gap-2` of chips `rounded-full bg-marker px-3 py-1 font-mono text-[13px] font-medium leading-snug text-ink`.
6. **Voice lab** (`VoiceLab.tsx`): `<section id="voice-lab" aria-labelledby="voice-lab-title" class="bg-ink text-paper">`, `Container` `py-16 md:py-20`. `Reveal` wraps `SectionIntro` with `tone="ink"` (marker kicker, cream H2 with `_voices_` accent, `text-paper/70` intro). Below: `mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12`.
   Left `Reveal` column: mono `THE LINE` label (`text-paper/55`), base sentence `mt-4 max-w-[24ch] font-display text-[28px] font-semibold leading-[1.22] text-paper sm:text-[32px]`; then `PRODUCT` label and a `role="group"` of three mono buttons (`rounded-full border px-3.5 py-1.5 font-mono text-[13px]`; active `border-marker text-marker`; idle `border-paper/20 text-paper/65 hover:border-paper/50 hover:text-paper`; `aria-pressed`); then `VOICE` label and a `role="group"` of six pills (`relative rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors duration-200`; active `border-paper bg-paper text-ink`; idle `border-paper/25 text-paper/75 hover:border-paper/60 hover:text-paper`; `aria-pressed`). The active pill renders a `motion.span layoutId="voice-underline" aria-hidden` bar `absolute inset-x-3.5 -bottom-0.75 h-0.75 rounded-full bg-marker` that slides in 200ms (instant under reduced motion). Focus outlines on the band use `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper`.
   Right `Reveal delay={0.08}` column: a `motion.div layout` card `flex h-full flex-col rounded-md bg-paper p-6 text-ink sm:p-8` with layout transition `0.3s` (instant when reduced). Top row: mono counter `01 / 06` (zero-padded voice index / total) and a `bg-marker` voice-label chip. Result area `relative mt-6 flex-1` holds `AnimatePresence mode="popLayout" initial={false}` with one `motion.div key={sentenceId:voiceId}` that fades `opacity 0→1` and exits `opacity 0` over 200ms (`initial={false}`/no exit/zero duration when reduced). Inside: the rewritten line (`font-display text-[clamp(28px,3vw,42px)] font-black leading-[1.08] tracking-[-0.01em] text-ink`) and `mt-5 border-t border-ink/10 pt-4` with the mono `WHAT THIS VOICE DOES` label and the 15px muted note. Bottom row `mt-8 flex flex-wrap items-center gap-x-4 gap-y-2`: ink pill button (`rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-paper`) with `Copy` (idle) or `Check` (copied) and label `Copy this line` / `Copied`, plus a `role="status" aria-live="polite"` monospace 12px status line. Copy logic: `copyToClipboard` tries `navigator.clipboard.writeText` then a hidden readonly textarea + `document.execCommand('copy')`; receipt `{ key, ok }` is stored with the `sentenceId:voiceId` key so `copied`/`failed` are derived and reset automatically when the voice or product changes; a 2000ms timer (cleared on unmount and on repeat copies) returns the label to idle.
7. **Services** (`Services.tsx`): `<section id="services" aria-labelledby="services-title" class="py-16 md:py-24">`; `Reveal` heading (`SectionIntro`); `mt-10 grid gap-6 md:grid-cols-3`; each package is wrapped in `Reveal delay={index * 0.08} className="h-full"` so all cards stretch to equal height. Card `flex h-full flex-col rounded-md border p-6 lg:p-7`: featured `border-ink bg-ink text-paper`, others `border-panel bg-card text-ink`. Top row: mono `number` and `turnaround` (`text-paper/60` on ink, `text-muted` otherwise). `h3` `mt-6 font-display text-[27px] font-semibold leading-tight tracking-[-0.01em]`. Price line `mt-2 flex flex-wrap items-baseline gap-x-2`: price `font-display text-[32px] font-black leading-none tracking-[-0.01em]`, optional price unit in mono 12px muted (or paper/60). Items `ul` `mt-6 flex-1 space-y-3 border-t pt-5 text-[15px] leading-snug` (`border-paper/15` on ink, `border-panel` otherwise); each `li` `flex gap-3` with a `mt-[0.42em] size-2 shrink-0 rounded-xs bg-marker` bullet. Footnote under the grid in `mt-6 text-[15px] leading-relaxed text-muted` wrapped in `Reveal delay={0.1}`.
8. **Quotes** (`Quotes.tsx`): `<section aria-labelledby="quotes-title" class="border-y border-ink/10 py-16 md:py-24">`; heading in `Reveal`; `mt-10 grid gap-12 md:grid-cols-3 md:gap-8`; each `Reveal delay={index * 0.09}` wraps a `figure.relative` with an `aria-hidden` marker `“` at `absolute -left-1 -top-7 font-display text-[76px] font-black leading-none text-marker select-none pointer-events-none`, a `blockquote` `relative pt-5 font-display text-[24px] font-semibold leading-[1.32] tracking-[-0.01em] text-ink`, and `figcaption` `mt-5 font-mono text-[13px] leading-relaxed text-muted`.
9. **Contact** (`Contact.tsx`): `<section id="contact" aria-labelledby="contact-kicker" class="py-16 md:py-24">`; `Reveal` with the mono kicker (`id="contact-kicker"`); `mt-6 grid gap-12 lg:grid-cols-2` with `Reveal` newsletter and `Reveal delay={0.09}` contact form. Column headings use `font-display text-[36px] sm:text-[42px] lg:text-[44px] font-black leading-[1.05] tracking-[-0.015em] text-ink` with `Rich`/heading stroke, followed by a 16px muted body at `max-w-[48ch]`/`max-w-[46ch]`.
   Shared field classes: `w-full rounded-md border border-ink/25 bg-paper px-3.5 py-2.5 text-[15px] leading-snug text-ink transition-colors duration-150 placeholder:text-muted/55 focus:border-ink focus:outline-hidden focus:ring-2 focus:ring-ink`; invalid fields add `border-ink`. Labels `block text-[14px] font-medium text-ink`. Buttons: `inline-flex items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-paper transition-colors duration-150 hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink` with a trailing `ArrowRight`. Errors render directly under their field with `role="alert"`, `id="…-error"` linked by `aria-describedby`, `aria-invalid` on the control, and an ink bullet: `mt-1.5 flex items-start gap-2 font-mono text-[12px] leading-snug text-ink` + `mt-[0.42em] size-1.5 shrink-0 rounded-full bg-ink`.
   Newsletter: `form noValidate`; one row `flex flex-col gap-3 sm:flex-row sm:items-start` with an `sr-only` label, `email` input (`h-11.5`, `autoComplete="email"`, `inputMode="email"`) in a `min-w-0 flex-1` wrapper and a submit button (`h-11.5 shrink-0 justify-center`). Validation uses `validateEmail` (codes `required` / `invalid`; regex `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` hoisted at module scope). Submitting empty or invalid sets the error and hides any previous success; typing a valid address clears it; success sets `done`, clears the input and mounts the confirmation.
   Contact form: `form noValidate` `mt-6 space-y-5`. Fields in order: Name (`autoComplete="name"`), Email (`autoComplete="email"`), needs `fieldset` (`aria-describedby` to its error id) with visually hidden native checkboxes (`peer sr-only`) and a drawn 18px box (`flex size-4.5 … rounded-xs border … peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink`; unchecked `border-ink/40 bg-paper text-transparent group-hover:border-ink`; checked `border-ink bg-ink text-paper` holding a `Check` icon 12px, strokeWidth 3; label text 15px), budget `fieldset` with `peer sr-only` radios and pill spans (`inline-flex rounded-full border px-3.5 py-1.5 text-[14px] font-medium …`; checked `border-ink bg-ink text-paper`; unchecked `border-ink/20 text-muted hover:border-ink/40 hover:text-ink`), then the message block: label row `flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between` with the live mono counter (`font-mono text-[11px] tracking-[0.04em] text-muted`), `textarea rows={5}` (`mt-1.5 min-h-32 resize-y`). Submit row `flex flex-wrap items-center gap-x-4 gap-y-2 pt-1`: button (`px-7 py-3`) and the mono `Sample form — nothing leaves this page.` note. Validation: `validateContact` returns codes per invalid field (name `required`; email `required`/`invalid`; needs `required`; message `required`/`tooShort` for trimmed length below 20). On submit, set all errors; if any, keep `done` false; otherwise store the trimmed name, set `done`, reset values to the empty object, then render `Thanks, {name}. This is a sample form, so nothing was sent or stored.` After the first submit attempt, edits re-validate only the fields that currently show an error; editing also hides a visible success note until the next submit.
   Confirmation (`FormSuccess`): `motion.p role="status"` with a `mt-4 border-l-2 border-ink bg-marker px-3.5 py-2.5 text-[14px] font-medium leading-snug text-ink` block, fading `opacity 0→1` over 200ms (no animation under reduced motion). No network request is made by either form.
10. **Footer** (`Footer.tsx`): `<footer class="border-t border-ink/10">` with `Container` `grid gap-8 py-12 md:grid-cols-3`: wordmark link (`#top`, `aria-label`), footer nav (`aria-label`, links with the same 150ms marker hover stroke, `flex flex-wrap gap-x-6 gap-y-2 md:justify-center`), and a `space-y-2 text-[13px] leading-relaxed text-muted md:justify-self-end md:text-right` block with the tagline and the invented-sample note.

## 6. Motion rules

- Easing constant: `[0.22, 1, 0.36, 1]`.
- **Reduced motion is a first-class path.** `usePrefersReducedMotion()` reads `window.matchMedia('(prefers-reduced-motion: reduce)').matches` in `useState`'s lazy initialiser, then subscribes to `change`. With it true: no reveals (plain `div`), no typing (full line at once), no stroke growth (static path), no pop/fade/slide/layout animation, no drawer fade, instant filter swaps, and a CSS block (outside layers) sets `scroll-behavior: auto` and collapses transition/animation durations to `0.01ms`. Never hide a whole element behind `clip-path` or zero opacity waiting for an in-view trigger in this mode. The CSS must not hide content in normal mode either: all hidden start states come from Motion `initial` props, and content is visible in the DOM by default.
- Normal mode: reveals fade up 20px over 450ms once (`whileInView`, `viewport={{ once: true }}`); services 80ms stagger; quotes 90ms stagger; contact columns 90ms stagger; header nav and footer link marker strokes 150ms; drawer fade 200ms; sample exit 150ms, enter 250ms with 40ms stagger; voice-lab cross-fade 200ms, underline slide 200ms, card height 300ms; copy-deck chip pop 250ms; form confirmations fade 200ms.

## 7. Accessibility and quality requirements

- Exactly one `h1` per page; section `h2`s with ids referenced by `aria-labelledby`; package `h3`s; landmarks `header`, `nav` (labelled), `main`, `footer`; skip link is the first tab stop and visibly positioned when focused.
- All controls are native buttons/inputs/links with discernible names; every input/textarea has an associated label; checkbox/radio groups use `fieldset` + `legend`; focus is always visible (2px ink ring/outline; paper outline on the ink band); `aria-pressed` on filter chips, product pickers and voice pills; live status for copy and form confirmations.
- No horizontal overflow at 1440, 768 and 390 (also checked at 360); hero card upright and full-width on mobile; wordmark and menu button stay on one line at 390px.
- No console errors, page errors, failed requests or non-localhost requests. No `node_modules/`, `dist/`, `_site/`, env files, secrets or local absolute paths committed.
- Use canonical Tailwind utilities where they exist: numeric spacing instead of `[Npx]` (for example `max-w-290`, `w-0.75`, `h-0.75`, `-bottom-0.75`, `h-11.5`, `size-4.5`, `min-h-32`, `z-70`), slash opacities on the default scale (`/10`, `/70`, `/95`, `ink/25`, `paper/55`), and numeric rotate/scale/z forms. Brackets remain for colours, grid templates, `clamp()` sizes, `em` offsets, radii such as `rounded-[10px]` and `calc()` heights.
- React code follows the repository's `vercel-react-best-practices` skill: components are module-level (never defined inside another component's render), derived state is computed during render (no effects syncing state), global listeners are cleaned up, regexes are hoisted, conditionals are explicit ternaries, and stable callbacks are used where effects depend on them.

## 8. Deliverables in `collections/templates/margin-notes-copywriter/`

```text
meta.json            # type templates, slug margin-notes-copywriter, category portfolio, style editorial,
                     # i18n.zh card copy, tags, createdAt 2026-12-30, stack, models,
                     # source { type: "inspired-by", url: "https://vibefather.ai/t/copywriter-portfolio-website" }, license MIT
README.md            # purpose, sections table, design system, content source, run steps, verification, limits, build history
prompt.md            # this brief
package.json         # scripts dev/build/preview; exact dependency set from section 2
package-lock.json    # generated by npm install
index.html           # plain title + favicon
vite.config.ts       # base './', react + tailwindcss plugins, outDir dist, sourcemap false
tsconfig.json        # strict, bundler resolution, jsx react-jsx, noEmit, types ["vite/client"]
public/favicon.svg   # code-drawn favicon
preview.webp         # 1440×900 screenshot generated by the repository tool, not hand-cropped
src/main.tsx         # font imports (Fontsource) + index.css + createRoot(<StrictMode><App /></StrictMode>)
src/index.css        # Tailwind import, @theme tokens, base layer, reduced-motion block
src/App.tsx          # page composition
src/content.ts       # every string and data set, typed
src/lib/cx.ts, rich.ts, forms.ts, clipboard.ts, usePrefersReducedMotion.ts, useTypewriter.ts
src/components/      # Header, Wordmark, Hero (with CopyDeck), ClientLine, Samples, VoiceLab, Services, Quotes, Contact, Footer,
                     # Container, Reveal, SectionIntro, Rich (Stroke, Rich, RichLines, STROKE_BOX, EASE)
```

## 9. Acceptance checks

1. `npm run build` in the item directory succeeds (`tsc --noEmit` + Vite); `dist/index.html` references only relative `./assets/…` paths; `dist/` contains no source files.
2. From the repository root: `npm run sync`, `npm run build -- --slug templates/margin-notes-copywriter`, `npm run screenshot -- --slug templates/margin-notes-copywriter`, `npm run validate`, `npm test`, `npm run screenshot -- --slug templates/margin-notes-copywriter --check --verify-preview`, `npm run check:gallery`, and a full `npm run build` all exit 0. The preview is 1440×900 and under 1 MB.
3. Render check at 1440×900 / 768×900 / 390×844 with `prefers-reduced-motion: reduce`: no console errors, no failed or external requests, no horizontal overflow; the hero shows the full after line, both strokes and the result chip at once.
4. Normal motion: hero H1 fades up, strokes grow after it, the after line types at roughly 60ms per character, then the chip pops in; nav link hover grows its marker stroke; scrolling reveals sections once; filtering samples lets leaving cards fade ~150ms and entering cards fade up ~250ms with a 40ms stagger; switching voice or product cross-fades the result in ~200ms and slides the underline; the copied label resets on a voice change and after 2 seconds.
5. Forms: browser-native validation is disabled and all messages are inline; the newsletter accepts a valid email, clears it and shows the sample note; the contact form reports missing name, email, needs and message, refuses a message under 20 characters, accepts a valid submission, shows the thanks line with the entered name and resets. No network request is made.
6. Mobile at 390px: the menu button opens a full-screen drawer with the four links, scroll is locked, focus moves to the close button, `Esc` closes it and returns focus to the menu button, and choosing a link closes the drawer and scrolls to the section under the sticky header.
7. At 1440px the six client names fit on one row; the hero copy deck, sample cards and voice-lab card show the strokes and chips described above; nothing overlaps, no period sits alone on a line after a highlighted phrase (punctuation is kept inside the marked span).
8. Commit with the repository's Conventional Commit and trailer rules (`feat(templates): add margin-notes-copywriter`). Do not commit `node_modules/`, `dist/`, `_site/`, `.temp/` or generated preview copies outside `preview.webp` and `_site/previews/`. When opening a PR, use the repository template at https://github.com/baiwumm/vibe-kit/blob/main/.github/PULL_REQUEST_TEMPLATE.md and keep human-review boxes for the maintainer.

## 10. Source and licence note

The concept of a copywriter portfolio that leads with typography, before/after samples, a tone-of-voice playground, service packages, quotes and local-only sample forms follows a public VibeFather template listing (`https://vibefather.ai/t/copywriter-portfolio-website`). That listing's prompt is CC BY-NC 4.0, which this MIT repository cannot redistribute or use as generation input under https://github.com/baiwumm/vibe-kit/blob/main/docs/licensing.md (section 4). This item therefore keeps only the high-level idea, records `source.type: "inspired-by"` with that URL in `meta.json` and the README, and owns everything else: brand, palette, fonts, copy, all samples and 18 rewrites, packages, quotes, form messages, layout, motion, favicon and code. No third-party prompt text, screenshots, assets or attribution links are included. Fonts are OFL-1.1 via Fontsource, icons are ISC via lucide-react, and `motion`, React, Tailwind CSS and Vite are MIT.

> AI生成
