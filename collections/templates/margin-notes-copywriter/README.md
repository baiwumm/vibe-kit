# Margin Notes — Copywriter Portfolio

A typography-led single-page portfolio for **Tessa Marlow**, a fictional freelance copywriter in Bristol. The page is built so the first screen already shows the work: an oversized ink headline with highlighter strokes sits beside a code-drawn copy deck that types its “after” line in front of the visitor, then pops a sample result chip.

Everything on the page is invented sample content: Tessa Marlow, Bristol, the clients (Pennywick, Taskpost, Fern & Fold, Pebble Lane Coffee, Wren & Wheel, Tanner & Tread), the quotes and names, the sample numbers, the prices and the `.example` email addresses. No form submits anywhere; both forms say so in their confirmation message.

## What it is for

- Copywriters, studios and small agencies who want a portfolio where the writing carries the design: before/after samples grouped by type, a tone-of-voice playground, packages, quotes and a simple enquiry form.
- A reference for a text-only editorial page built with React: oversized Fraunces display type, a hand-drawn inline-SVG highlighter stroke, mock-margin notes, an ink band, and code-drawn cards with no photographs, gradients or drop shadows.
- A content-swappable template: every word, sample, voice, package, quote, option and error message lives in `src/content.ts`.

## Sections and interactions

| # | Section | What is on it | Interactions and motion |
| --- | --- | --- | --- |
| 1 | Header (`header`) | Wordmark in Fraunces 900 22px with a marker stroke behind “Marlow”; centre nav (Work, Voice lab, Services, Contact); pill “Start a project”; 64px sticky bar on paper/95 with blur and a 1px ink/10 hairline | Nav links grow a skewed marker stroke on hover/focus in 150ms. Below 1024px the links collapse into a round menu button that opens a full-screen paper drawer: fade in 200ms, staggered links with marker hovers, scroll lock, Tab trap, `Esc` or link click closes it, focus returns to the menu button, auto-closes if the viewport reaches 1024px |
| 2 | Hero | Mono eyebrow; H1 **I write less. / You sell / more.** in Fraunces 900 `clamp(46px, 6.4vw, 92px)` with marker strokes behind “less.” and “more.”; 19px lede; “See the before and after” ink pill and “Try the voice lab” outline pill; copy-deck card on the right | H1 fades up 24px over 500ms, then both marker strokes grow left to right over 600ms (0.55s delay). Deck: `HOME PAGE HERO · DRAFT 4` + `SHIPPED` chip, struck-through “Before” line on edge stock, “After” line typed once at 60ms/char after 850ms, then the marker grows behind “on speaking terms.” and the `+28% free trials (sample)` chip pops in over 250ms. The card sits at −1° on desktop with a second sheet offset 12px and a 240px marker quotation mark behind its top-left corner; upright and full-width below 1024px |
| 3 | Client line | `SELECTED CLIENTS` plus six fictional names in Fraunces 600 19px ink/70, separated by small marker dots | None; wraps on small screens |
| 4 | Writing samples (`#work`) | Kicker, H2 **One brief, two versions.**, lede, filter chips with counts (All 6, Websites 2, Product pages 1, Email 1, Taglines 1, Long-form 1), six cards on card-white with a 1px edge border and 6px radius: brief, Before (on edge, muted, struck through), After in Fraunces 600 26px with a marker stroke on the key phrase, and sample-result chips | Leaving cards fade out over 150ms; entering cards fade up over 250ms with a 40ms stagger (`AnimatePresence mode="popLayout"` + layout animation on the grid). Heading, chips and grid reveal on scroll (20px, 450ms, once). Filter chips are `aria-pressed` buttons; the grid uses a plain div under reduced motion |
| 5 | Voice lab (`#voice-lab`) | Ink band with cream text: **One line. / Six voices.**, the line to rewrite in Fraunces 600 32px, a three-product picker (Budgeting app, Cargo courier, Coffee club), six personality pills (Warm, Dry, Blunt, Bright, Poised, Plain), and a paper result card | Switching voice or product cross-fades the sentence and its “what this voice does” note over 200ms; the active pill flips to paper with a marker underline that slides between pills (`layoutId`); the card height animates over 300ms. “Copy this line” writes the current sentence to the clipboard, swaps the icon to a check and the label to “Copied”, announces the copy in a live region, resets if the voice or product changes, and returns to idle after 2 seconds. A blocked clipboard shows a manual-copy message instead. 18 rewrite strings (3 products × 6 voices) live in `content.ts` |
| 6 | Services (`#services`) | Kicker, H2 **Pick a lane. Or all three.**, three cards: Website copy (from $2,600, 2 to 3 weeks), Product page (from $950 per page, 1 week, ink fill with cream text and marker bullets), Email sequence (from $1,300, 10 days); closing line about fixed quotes | Cards fade up staggered 80ms |
| 7 | Client quotes | Kicker, H2 **In their words.**, three quotes in Fraunces 600 24px, each with an oversized marker opening quotation mark and a mono attribution | Quotes fade up staggered 90ms |
| 8 | Newsletter and contact (`#contact`) | Two columns: “A useful email, once a month.” with copy, email field and “Sign me up”; “Tell me what’s not working.” with Name, Email, “What do you need?” checkboxes (Website, Product pages, Email, Not sure yet), “Budget · optional” radio pills (Under $2,000, $2,000–5,000, $5,000+, Not sure yet), a 20+ character message box with a live counter, “Send”, and a small “Sample form — nothing leaves this page.” note | Newsletter: empty → “Please add your email address.”; invalid → “That doesn’t look like an email address. Mind checking it?”; valid → success note (fades in 200ms) and the field clears. Contact: name, valid email, at least one need and a 20+ character message are required, each with an inline note under the field (`role="alert"`, `aria-invalid`, `aria-describedby`); after the first submit attempt, errors re-check live as fields change; success reads “Thanks, {name}. This is a sample form, so nothing was sent or stored.” and resets the form. Inputs are paper with a 1px ink/25 border, 6px radius and a 2px ink focus ring. Columns fade up 90ms apart |
| 9 | Footer | Wordmark, repeated nav, “Copywriting for websites, product pages and email · Bristol” and the invented-sample-content note, 13px muted | None. No external links |

## Design system

- **Palette** — paper `#FAF4E4` (page ground and form fields), panel `#EDE3CB` (before panels, dividers, card edges), card `#FFFDF6` (sample cards and copy deck), ink `#1A1915` (text, buttons, ink band), muted `#615C50` (secondary text), marker `#C8F169` (the only accent: highlighter strokes behind ink text, result chips, copy-deck chips, marker bullets, underline under the active voice pill, marker text on the ink band, selection colour).
- **Type** — Fraunces Variable 600/900 for display headlines, “after” lines, package names/prices and pull quotes; Hanken Grotesk Variable 400–600 for body and UI; IBM Plex Mono 400/500 for kickers, labels, briefs, numbers, chips and notes. Fonts are self-hosted through Fontsource packages imported in `src/main.tsx`; the mono weights import latin subsets only.
- **Highlighter strokes** — `Stroke` in `src/components/Rich.tsx` draws an irregular inline-SVG path behind the text inside a `relative isolate inline-block` span, so text colour never changes. Each preset (`STROKE_BOX.hero`, `.heading`, `.deck`, `.sample`, `.wordmark`) positions the block in `em` to sit on the x-height of its line-height. In `content.ts`, `*word*` wraps a word in a stroke and `_word_` colours a word marker on the ink band.
- **Layout** — single `max-w-290` (1160px) container with 24px gutters; sections `py-16` mobile / `md:py-24` desktop (the voice-lab band `md:py-20`); cards 6px radius (`rounded-md`) and `p-6`–`p-8`; the copy deck is 10px radius; buttons and chips are pills.
- **Flat surfaces** — no gradients, shadows, glass effects, textures or photographs. Depth comes from the paper/card/ink contrast, 1px hairlines and the offset second sheet behind the copy deck. Only the header uses `backdrop-blur`.
- **Tailwind 4** — tokens are declared in `@theme` in `src/index.css` (`--color-paper`, `--color-panel`, `--color-card`, `--color-ink`, `--color-muted`, `--color-marker`, `--font-display`, `--font-sans`, `--font-mono`); no `tailwind.config.js` is needed with `@tailwindcss/vite`.

## Motion and reduced motion

- A single `usePrefersReducedMotion` hook reads `matchMedia('(prefers-reduced-motion: reduce)')` synchronously on the first render and follows changes. When it is true, `Reveal` renders a plain `div`, `Stroke` renders its final state, the hero typewriter returns the full line immediately, the copy-deck chip is present at once, the sample grid skips `motion` wrappers and exits without animation, the voice-lab cross-fade, underline slide and height animation snap, form messages skip their fade, and the drawer opens without a fade. The same rule is enforced in CSS for transitions and smooth scrolling.
- Scroll reveals use Motion’s `whileInView` with `viewport={{ once: true }}`, 20px rise and 20px/450ms soft-out easing.
- The code, the content and the page ship with no external requests: fonts, icons, scripts and styles are bundled; the only network traffic is the local static files.

## Content source

`src/content.ts` exports one typed `content` object keyed by section (`brand`, `nav`, `hero`, `clients`, `samples`, `voiceLab`, `services`, `quotes`, `contact`, `footer`). Components read copy from it and never hard-code user-facing strings. Display strings support three markup tokens: `*word*` (marker stroke behind the word), `_word_` (marker-coloured word, only on the ink band) and `\n` (forced line break in a display headline). Validation codes, ids and numbers are formatted in components; their messages live in `content.ts`.

## Run it

Requires Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev        # local dev server
npm run build      # tsc --noEmit && vite build -> dist/
npm run preview    # serve the production build
```

From the repository root: `npm run build -- --slug templates/margin-notes-copywriter`, then `npm run preview` and open `http://127.0.0.1:4173/templates/margin-notes-copywriter/`.

- Stack: Vite 8.4, React 19.3, TypeScript 7.1, Tailwind CSS 4.3 via `@tailwindcss/vite`, motion 15, lucide-react 1.96, Fontsource 6.
- `vite.config.ts` sets `base: './'`, `build.sourcemap: false` and `build.outDir: 'dist'`; the build output contains only `index.html`, hashed `assets/` and `favicon.svg` (nothing from `src/` is copied verbatim).
- The page is a single document with in-page anchors: `#work`, `#voice-lab`, `#services`, `#contact` and `#top`. `html { scroll-padding-top: 5rem }` keeps anchored sections clear of the 64px sticky header.

## Assets and licences

- Original code, layout, copy, samples, voices, packages, quotes and inline SVG: MIT, like the rest of this repository.
- Fonts via Fontsource (OFL-1.1, self-hosted, no CDN): `@fontsource-variable/fraunces`, `@fontsource-variable/hanken-grotesk`, `@fontsource/ibm-plex-mono` (latin 400/500).
- Icons via `lucide-react` (ISC): `Menu`, `X`, `ArrowRight`, `ArrowDown`, `Copy`, `Check`.
- Animation via `motion` (MIT); UI via React (MIT); styling via Tailwind CSS (MIT); build via Vite (MIT).
- No photographs, stock imagery, illustrations, emoji, brand logos or external links. The copy deck, quotation marks, highlighter strokes, dots and favicon are drawn in code.

## Verification

Run in this directory and at the repository root after implementation:

- `npm run validate` — passed: 28 items valid, including `collections/templates/margin-notes-copywriter`.
- `npm test` — 98 tests pass, 0 fail.
- `npm run screenshot -- --slug templates/margin-notes-copywriter` — generated `preview.webp` at 1440×900 (46.5 KB) and updated `_site/previews/`.
- `npm run screenshot -- --slug templates/margin-notes-copywriter --check --verify-preview` — renders clean at 1440/768/390 px with no console errors, failed requests, external requests or horizontal overflow; preview fresh (block diff 0.00%, mean delta 0.0, colour histogram difference 0.00%).
- `npm run check:gallery` — gallery pages, cards, filters, prompt drawer, live-play toggle and bilingual search pass (28 localized items).
- `npm run build` — full repository build passes: 18 templates, 6 components, 2 motion, 2 styles.
- Browser checks run with throwaway scripts against the production `dist/` in headless Chrome: 57 interaction/motion checks (reduced-motion final state, hero typing timeline, stroke growth, nav hover, scroll reveal, filter swap, voice-lab switch/copy receipt, form validation and success messages, mobile drawer focus/scroll lock, instant reduced-motion swaps) and 6 structure checks (one H1, resolved anchors, labelled controls, visible skip link, anchor offset under the sticky header, 360px overflow). All were checked at 1440, 768 and 390 widths, and the 1440/768/390 section captures were reviewed visually.

## Known limits

- Single-page, English-only demo. `meta.json` carries a Chinese gallery-card title and description for the directory; the page itself has no language switcher.
- No persistence and no backend: the newsletter and contact forms keep state in memory only, show the sample-form confirmation and reset. A reload clears everything.
- The hero typewriter starts once on mount after 850ms; it does not replay when scrolling back. The copy-deck result chip is shown at once for reduced-motion visitors.
- The clipboard button uses the async Clipboard API with a hidden-textarea fallback; in browsers that block both, the inline message asks the visitor to select the sentence manually.
- The voice-lab result card animates its height (300ms layout animation) when a longer or shorter sentence is chosen; with reduced motion the height changes instantly.
- Fonts are self-hosted by Fontsource with `unicode-range` subsets; the exact line breaks of the big display headlines can differ by a pixel or two between operating systems, although the forced line breaks in `content.ts` keep the hero and headings stable.
- No third-party attribution link is included in the footer (see Build history).

## Build history

- **2026-12-30 — initial build (pending maintainer acceptance).** Built as one original item on branch `templates/margin-notes-copywriter`: a Vite 8 + React 19 + TypeScript 7 + Tailwind 4 single page for fictional copywriter Tessa Marlow, with nine sections, a typed copy-deck hero, filterable before/after samples, an 18-string voice lab with clipboard receipt, three packages, three quotes, two local sample forms and a mobile drawer. Copy, palette (`#FAF4E4` / `#EDE3CB` / `#FFFDF6` / `#1A1915` / `#615C50` / `#C8F169`), typography (Fraunces Variable, Hanken Grotesk Variable, IBM Plex Mono), inline-SVG highlighter strokes, motion timeline and code were written for this build.
- **Reference relationship.** The concept — a typography-led copywriter portfolio with before/after samples, a tone-of-voice playground, packages, quotes and a sample contact form — was suggested by a public VibeFather template page, recorded in `meta.json` as `source.type: "inspired-by"` with `https://vibefather.ai/t/copywriter-portfolio-website`. That page's prompt is CC BY-NC 4.0 and, under this repository's licensing policy (`docs/licensing.md` §4), is not used as generation input and is not redistributed: no prompt text is committed, `prompt.md` was written fresh from the final implementation, and the platform's name and attribution link do not appear in the template, its copy, its slug or its alt text. The brand, palette, copy, samples, voice rewrites, packages, quotes, form messages, favicon and code are original to this item.
- **Stack note.** The reference brief listed an older stack (Vite 6, React 18, Tailwind 3.4). This item follows the repository's current toolchain and the build request's “latest stack” instruction: Vite 8.4, React 19.3, TypeScript 7.1, Tailwind CSS 4.3 with `@tailwindcss/vite` and tokens in `@theme`, motion 15 and lucide-react 1.96.
- **Prompt source.** Written from the final implementation after verification; `prompt.md` describes the delivered build and its acceptance checks.
- **Models.** Initial build recorded as `TeleAgent:DeepSeek V4.1 Flash`.

> AI生成