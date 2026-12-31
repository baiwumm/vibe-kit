# Crumb & Hearth — Sourdough Q&A Community

**Crumb & Hearth** is an original, local-first knowledge community for **home sourdough bakers** — from a first-loaf beginner to an experienced baker comparing fermentation schedules. It opens straight on a working trending feed rather than a marketing page, and runs entirely in the browser with no accounts, servers, or external APIs.

Every person, portrait, question, answer, vote, follower count, badge, and reputation history is invented sample content. Visitor changes (upvotes, collapsed answers, followed topics, drafts, locally published answers, and local point adjustments) stay on the device in `localStorage`.

## Routes

Hash routing keeps everything inside the single built `index.html`:

| Hash route | View |
| --- | --- |
| `#/` | Trending feed with filter tabs, featured field-note card, question stream, and rails |
| `#/question/<question-slug>` | Question header, voted long-form answers with collapse, author card, related questions, closing editor action |
| `#/topic/<topic-slug>` | Topic masthead with follow control, tabbed question list, about/hosts rail |
| `#/write/<question-slug>` | Markdown answer editor with live safe preview, draft autosave, checklist, local publishing |
| `#/reputation` | Reputation hero, four-level badge ladder, rules table, community standards, reset |

Unknown or missing question/topic/write slugs fall back to the default featured question (`gummy-country-crumb`) or featured topic (`country-loaves`) instead of a not-found screen.

## Features

- **App shell** — sticky 68px header with the original book-leaf mark and vermilion dot; desktop left topic rail, center workspace, and right contributor rail; responsive drawers below 820px / 1180px; global search (`/` or `Cmd/Ctrl+K`) over question titles, excerpts, seeded and local answer text, and topics; community menu with **About this demo** and **Reset local demo**.
- **Trending feed** — Trending / Newest / Unanswered filters with live counts and ordering; publishing a local answer updates Unanswered immediately; featured question card with an original inline SVG field-note diagram specific to each question; a shared paper question stream with per-row upvotes; an empty search state with *Clear search* and an editor link.
- **Question reading** — long-form Newsreader answers (every seeded answer ≥180 words), sort by Most helpful / Original order, upvote toggle, collapse/expand with 200ms height+opacity animation, a sticky author panel that follows the selected answer (`wide`), and inline author cards below that width. Locally published answers prepend under a *Published on this device* label.
- **Topics** — every topic renders its own data, emblem seed, follow count, hosts, and related topics. Follow state increments the displayed follower count and marks the topic in the left rail.
- **Editor** — per-question drafts autosave 300ms after typing (`Draft saved on this device`, or `Draft is kept for this session` when storage is unavailable); formatting toolbar inserts Markdown at the textarea selection via native text insertion (`src/lib/format-markdown.ts`) so **Ctrl/Cmd+Z undo history works**; live preview is rendered as React elements from an allowlisted Markdown subset (bold, italic, inline code, safe links, lists, block quotes, paragraphs, `##`/`###` headings) with **no raw HTML injection**; 40-word publish minimum, checklist, clear-draft and publish confirmations, and local publishing (+5 demo points, one polite toast, navigates to the question).
- **Reputation** — progress card, four original SVG badge emblems (New Voice, Helpful Hand, Trusted Guide, Community Anchor), illustrative points table, voting/collapsing explanation, and the four community standards.
- **Persistence** — single versioned key `crumb-and-hearth:v1:community`; reads and writes are wrapped independently in `try/catch`, so a full storage quota does not discard readable drafts or published answers, and disabled storage falls back to in-memory session state without console errors.

## Run and build

Run commands from this item folder only. Requires Node.js 20.19+ or 22.12+ and npm.

```bash
npm install       # install item dependencies
npm run dev       # local Vite dev server
npm run build     # tsc --noEmit && vite build -> static dist/
npm run preview   # serve the production build locally
npm test          # pure-function data/content tests (node:test)
```

`vite.config.ts` sets `base: './'`, `build.outDir: 'dist'`, and `build.sourcemap: false`, and injects the document title and meta description from `src/content.ts` into `index.html` (where `./favicon.svg` is declared via `<link rel="icon" type="image/svg+xml">`).

## Content, fonts, icons, and original artwork

- **Content source of truth**: `src/content.ts` holds the brand variables, primary UI copy, 8 fictional contributors plus the guest profile, 6 topics, 15 questions, every answer block, guidelines, standards, badge ladder, diagram specs, and editor samples. Change brand variables there and rewrite the knowledge base for a different community.
- **Fonts** (self-hosted via Fontsource, OFL-1.1): `@fontsource-variable/newsreader` (display/serif) and `@fontsource-variable/source-sans-3` (UI/sans), imported locally in `src/main.tsx`. No remote font requests.
- **Icons**: `lucide-react` (ISC).
- **Artwork**: every visual is original inline SVG/CSS in `src/components/Artwork.tsx` or `public/favicon.svg` — the book-leaf brand mark + favicon, nine geometric rounded-square contributor portraits, four badge emblems, the topic plot-grid emblem, and static question-specific field-note diagrams. No bitmaps, gradients-for-portraits, stock photos, external avatars, or third-party brand marks. See [ASSETS.md](./ASSETS.md).

## Known limits

- **Fictional sample world**: every contributor, question, answer, vote, read count, follower count, badge threshold example, and reputation history is invented sample content; nothing is live community activity.
- **Local-only persistence**: state lives under one browser's `localStorage` key; there is no account, server sync, multi-device transfer, or incoming activity simulation.
- **Single-page hash app**: all routes live inside one `index.html`; direct `index.html` loads always resolve a valid view, including unknown slugs.
- **Editor Markdown subset**: only the allowlisted inline/block syntax is rendered; raw HTML, images, tables, and code fences are shown as plain text/not supported.

## Assets and licensing

Original code, copy, SVG artwork, and knowledge base — MIT. Fonts and icon library retain their respective OFL/ISC licenses; details are listed in [ASSETS.md](./ASSETS.md).

## Build history

- **2026-12-30** — Initial implementation from a maintainer-supplied brief that referenced the public VibeFather Q&A page as high-level concept direction. Per `docs/licensing.md` §4 (VibeFather prompts are CC BY-NC 4.0 and are neither redistributed nor used as a retained draft), `source.type` is `inspired-by` with the public page URL, and `prompt.md` was regenerated after UI/interaction acceptance in original wording directly from the finished build. Brand, warm-paper palette, sourdough knowledge base, layout, copy, SVG artwork, and code are original; no third-party prompt text or reference screenshot asset is committed, and no external credit link is rendered in the demo UI.
- **2026-12-30** — Build verification and model disclosure: initial build used 商汤小浣熊 with model `Kimi K3.2 Flash` (raw runtime model ID `sn-kimi-k3-2-flash`), recorded as `商汤小浣熊:Kimi K3.2 Flash` in `meta.json` `models`. Later UI, favicon, and formatting refinements do not append to `models`.
- **2026-12-31** — Delivery review and hardening: fixed reset/save races, storage-quota read handling, responsive drawer and editor layouts, focus return across chained overlays, keyboard/search semantics, reduced-motion behavior, Markdown excerpt rendering, contrast, favicon consistency, and confirmation/status edge cases; refreshed `prompt.md` from the final implementation. These review fixes do not change the initial-build model disclosure.
