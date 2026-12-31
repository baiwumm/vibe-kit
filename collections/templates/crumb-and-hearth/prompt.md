# Crumb & Hearth — Sourdough Q&A Community Build Brief

## 1. Product overview

Create a self-contained, browser-only knowledge community named **Crumb & Hearth** dedicated to sourdough baking for home bread bakers, ranging from people baking their first loaf to experienced bakers comparing fermentation schedules. The product tagline is **"Practical baking answers from people who test the dough."** The root URL must land directly on the working trending question feed — never a marketing landing page, hero banner, pricing table, or sign-up wall — and provide four further working destinations: question detail, topic detail, answer editor, and reputation guide.

All named contributors, geometric portraits, questions, answers, vote counts, read counts, follower numbers, badges, and reputation histories are fictional sample data. Every visitor interaction runs locally in the browser and persists only on that device; never simulate live traffic, incoming answers, online indicators, timestamps, calendar dates, or relative posting ages. Do not claim that a locally published answer was sent to or seen by anyone else.

## 2. Technology, structure, and engineering constraints

- Build with **Vite 8, React 19, and TypeScript 5.9** (`strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `jsx: "react-jsx"`).
- Style with **Tailwind CSS 4** through the `@tailwindcss/vite` plugin and a global stylesheet (`src/index.css`) that maps CSS custom properties into `@theme inline` tokens, declares named breakpoints, and defines the long-form answer prose class.
- Use these runtime libraries only:
  - `motion` (MIT) — import `AnimatePresence`, `motion`, and `useReducedMotion` from `motion/react`.
  - `lucide-react` (ISC) — interface icons with `aria-hidden` and text or `aria-label` alternatives.
  - `@fontsource-variable/newsreader` and `@fontsource-variable/source-sans-3` (both OFL) — imported locally so fonts are self-hosted `.woff2` files.
- Include **Prettier 3** for consistent formatting of `src/**/*.{ts,tsx,css}`, `vite.config.ts`, `tsconfig.json`, and `package.json`. Tailwind classes must use canonical numeric spacing, slash opacity, and `rotate`/`scale`/`z` utilities whenever Tailwind has an exact utility; reserve bracket arbitrary values for values without a canonical equivalent (hex colors, complex shadows, grid tracks, non-standard font sizes, custom cubic-beziers).
- The production build script is `tsc --noEmit && vite build`, emitting static assets to `dist/` with Vite configured for relative paths (`base: './'`, `outDir: 'dist'`, and source maps disabled). Never commit `dist/` or `node_modules/`, and do not rely on a server fallback: the built app must work under `/templates/crumb-and-hearth/` using relative `./assets/...` URLs.
- In `index.html`, include `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />` pointing to `public/favicon.svg` (the same book-leaf brand mark as the header), plus a `theme-color` meta tag and an empty `<title></title>` and `<meta name="description" content="" />` placeholder that a Vite `transformIndexHtml` plugin fills from `brand.pageTitle` and `brand.pageDescription` in `src/content.ts` (HTML-escaped). Do not add Open Graph tags, JSON-LD, or SEO keyword blocks.
- Build a dependency-free hash router in `src/lib/router.ts` using `hashchange` and `popstate` listeners. Supported routes:
  - `#/` — trending feed
  - `#/question/<question-slug>` — question detail
  - `#/topic/<topic-slug>` — topic detail
  - `#/write/<question-slug>` — answer editor
  - `#/reputation` — reputation and badge guide
  - Opening `index.html` with an empty hash, `#/`, or `#/index.html` must render the feed. Browser Back and Forward must work. Missing or unknown question/write slugs must resolve to the featured question (`gummy-country-crumb`), and missing or unknown topic slugs must resolve to the featured topic (`country-loaves`) — never render a 404 screen.
- Centralize visitor state with `useReducer` and pure action handlers. Persist visitor state under the single versioned `localStorage` key `crumb-and-hearth:v1:community`. Wrap feature detection, reads, writes, and removal in `try/catch` and sanitize parsed values before use so private-mode, quota errors, or corrupted JSON fall back to in-memory session state with zero console errors. Saved fields: toggled question upvote deltas, locally upvoted answer IDs, collapsed answer IDs, followed topic IDs, per-question draft strings, locally published answers, and local reputation adjustments.
- Keep all editable product data in `src/content.ts` as the single source of truth: `brand` constants, 6 topics, 8 fictional contributors plus the guest profile, badge definitions, 15 questions with structured answer blocks, UI copy strings, filter/tab definitions, answer guidelines, editor checklist, community standards, illustrative point rules, and formatting examples.
- Implement a safe Markdown parser and renderer (`src/lib/markdown-core.ts` and `src/lib/markdown.tsx`) that returns React elements and **never uses `dangerouslySetInnerHTML`**. Supported syntax: paragraphs, `##` and `###` headings, block quotes, unordered lists (`- `), ordered lists (`1. `), bold (`**…**`), italic (`*…*`), inline code (`` `…` ``), links (`[label](url)`), and backslash escapes. Link `href` values must pass `sanitizeHref` (only `https://`, `http://`, and `mailto:` schemes allowed, no control characters; unsafe links render as plain text). Raw HTML, images, tables, and code fences are displayed as literal text.
- Accessibility and keyboard behavior:
  - Use native `<button>`, `<a>`, `<input>`, `<select>`, `<textarea>`, `<nav>`, `<main>`, `<aside>`, and `<article>` elements, with a visible-on-focus "Skip to main content" link to `#main-content`.
  - Modal dialogs and drawers must have accessible names, `role="dialog"` (or `alertdialog` for confirmations), Escape-to-close, backdrop click-to-close, initial focus placement, focus trapping, and focus return to the trigger.
  - Pressing `/` or `Cmd/Ctrl+K` focuses the global search input when the user is not typing in a text field. Provide a clear button inside search.
  - Use restrained polite `aria-live` announcements (a single live region plus toasts where appropriate) for filter result counts, upvote toggles, topic follows, draft save state, and local publishing.
  - Keep `:focus-visible` outlines clearly visible (2px Vermilion with 2px offset) and maintain touch targets of at least 44px on small screens.
- Motion must respect `prefers-reduced-motion: reduce` through both `useReducedMotion()` and a CSS media query that disables smooth scrolling and non-essential transitions. When reduced motion is active, remove route translation/rise, answer entrance rise, collapse height animation, and drawer slide while keeping instant state changes and text feedback.

## 3. Brand variables and visual system

| Token | Value | Usage |
| --- | --- | --- |
| Canvas | `#F3F0E8` | Page background |
| Paper | `#FFFDF8` | Header, cards, reading surfaces, rails |
| Ink | `#202A24` | Primary text |
| Muted | `#68736C` | Secondary labels and metadata |
| Forest | `#234B3A` (hover `#1B3C2E`) | Primary brand color, active tabs, follow dots, primary buttons |
| Sage | `#DDE8D8` | Selected-row backgrounds, badge pills, subtle hover fills |
| Vermilion | `#B84A32` (hover `#9D3C27`) | Accent eyebrows, outline CTA, quote rules, focus rings, upvote accent |
| Blush | `#F4DDD4` | Soft accent fills and error backgrounds |
| Line | `#D9D4C8` | 1px hairline borders |
| Badge Gold | `#8A641C` (soft `#F7EBD8`) | Badge labels and gold highlights |

- **Fonts**: Newsreader Variable (with Georgia / Times fallback) for the brand name, headings, question titles, pull quotes, and long-form answer bodies; Source Sans 3 Variable (with system UI sans fallback) for navigation, buttons, form controls, search, metadata, badges, and helper text. Use tabular numerals (`.tabular` / `font-variant-numeric: tabular-nums`) for all counts and point totals.
- **Grid and breakpoints**:
  - Named breakpoints in `@theme`: `rail` = 820px, `editor` = 900px, `wide` = 1180px (standard Tailwind `sm` = 640px, `md` = 768px, `lg` = 1024px also apply). Minimum supported width 320px; `body` uses `overflow-x: clip`.
  - Sticky Paper header is 68px tall with a bottom hairline.
  - `.workspace-grid` has a 1480px max width, centered, 24px column gaps, 16px horizontal padding below 820px and 28px at ≥820px:
    - `<820px`: single column `minmax(0, 1fr)` (rails hidden; opened via drawers).
    - `820px–1179px`: two columns `208px minmax(0, 1fr)` (left rail visible, right rail in a Contributors drawer).
    - `≥1180px`: three columns `208px minmax(0, 760px) 264px`, except on the editor route where `.workspace-grid.is-editor` is a centered single column with both side rails hidden, and on the question route `<main>` spans columns 2–3.
  - Sticky side rails use `top: 92px` and internal scroll with hidden scrollbars.
- **Shape and elevation**: 4px spacing base; radii `--radius-btn: 10px` (buttons/inputs), `--radius-card: 14px` (standard cards), `--radius-panel: 18px` (featured/editor surfaces), plus full rounding for topic chips and badge pills. Cards and rails are separated by 1px `border-line` strokes rather than drop shadows. The soft elevation shadow `.shadow-overlay` (`0 18px 50px rgba(32, 42, 36, 0.14)`) is reserved for floating UI only (search results dropdown, drawers, and modal dialogs).
- **Motion timings** (all skipped or simplified under reduced motion):
  - Route view fade with 6px rise: 180ms (`opacity: 0, y: 6` → `opacity: 1, y: 0`), keyed by route name and slug; header and rails never animate on route change.
  - Upvote count crossfade: 140ms. Follow button label crossfade: 160ms. Answer sort crossfade: 160ms.
  - Answer collapse/expand height + opacity: 200ms. Local published answer entrance: 220ms.
  - Dialog fade/scale: 160ms; drawer slide + backdrop fade: 200ms; toast entrance: 180ms.
- **Original inline SVG artwork only** (in `src/components/Artwork.tsx`, plus `public/favicon.svg`): book-leaf brand mark with a single Vermilion dot; nine geometric rounded-square head-and-shoulder portraits (8 named contributors with distinct skin tones, hair silhouettes, clothing colors, and sage/blush/ochre/blue/clay backgrounds, plus the guest portrait) — never initials-only avatars, photos, anime/game characters, or real brand logos; four geometric badge emblems; topic plot-grid emblems seeded per topic; and static, question-specific technical field-note diagrams with minimum 12px SVG text. No bitmap assets, stock photography, or looping ambient animations.

## 4. Global chrome, rails, and search

### Header
- Left: `BrandMark` + serif brand name `Crumb & Hearth` linking to `#/`, plus primary nav links **Feed** (`#/`), **Topics** (focuses the left-rail topic list on desktop ≥1180px and opens the Topics drawer below 1180px), and **Reputation** (`#/reputation`).
- Center: global search input with placeholder `Search sourdough baking questions` (`/` and `Cmd/Ctrl+K` focus shortcuts). Search is case-insensitive across question titles, excerpts, question bodies, seeded and locally published answer text, and topic names; show up to 6 grouped results (Questions and Topics sections) in a Paper dropdown with `.shadow-overlay` (160ms scale/fade entrance from 0.99), keyboard navigation support, and a Clear button.
- Right: Vermilion-outline **Write an answer** button linking to `#/write/gummy-country-crumb`, a Contributors trigger on `lg` screens where the right rail is hidden, and a community menu (icon button with accessible label) containing **About this demo** and **Reset local demo**.
- **About this demo** dialog explains that Crumb & Hearth is an original demo with fictional contributors, metrics, and badge histories, and that nothing leaves the browser. **Reset local demo** opens an `alertdialog` confirmation (`Reset local demo data?`, cancel + Vermilion `Reset demo data` button) that clears the `localStorage` key and resets all visitor state (votes, collapses, follows, drafts, published answers, local points).

### Left rail (`≥820px`)
- **Feed** navigation row with Compass icon (Forest background with Paper text when active).
- **Topics** list in order, each showing a Forest dot when followed, the topic name, a separate tabular sample question count (`Country loaves` 42, `Starters & levain` 36, `Crumb & fermentation` 28, `Flour & hydration` 19, `Oven steam & crust` 24, `Shaping & scoring` 31), and a distinct Plus/Check icon button that follows or unfollows the topic with an accessible label and pressed state.
- **Your local profile** card: `Guest contributor` label, geometric guest portrait, starting `240 demo reputation points`, Helpful Hand badge label, progress bar toward Trusted Guide (500 points) labeled `260 points to Trusted Guide` initially and updating as points are earned, plus a link to `#/reputation`.

### Right rail (`≥1180px`, otherwise Contributors drawer)
- **Trusted guides** list with 40px portraits of leading fictional contributors, specialties, and badges.
- **A better answer includes** panel listing three short guidelines, a link to `#/reputation`, and the quiet caption `Reputation figures and activity counts are fictional demo data.` Below 820px, also render a compact `Trusted guides` section after the feed stream.

## 5. Views and content requirements

### 5.1 Trending feed (`#/`)
- Eyebrow `THE CRUMB & HEARTH COMMUNITY` (Vermilion, uppercase, tracked), serif H1 `Trending in sourdough baking` (32px mobile, 38px `sm:` and up), and italic serif tagline.
- Filter button group (`role="group"`, `aria-label="Filter questions"`, each button exposes `aria-pressed`) above the stream, applying to `questions.slice(1)` (the featured question stays pinned in the featured card above, and `Newest` / `Trending` tab badges show the 14 non-featured count):
  - **Trending** — sorted by `filterFeed` on base sample `votes` descending.
  - **Newest** — content-file order returned directly by `filterFeed` (explicitly documented as file order, no dates displayed).
   - **Unanswered** — non-featured questions with no seeded or locally published answers (`sourdough-starter-weekend-away` and `cold-proof-shaping-timing` initially, giving a badge count of 2). Filtering is a pure function `filterFeed(questions, filter, answeredSlugs)` in `src/lib/filters.ts`; publishing a local answer removes that question from Unanswered and updates the badge count.
- Featured card (`Community field note`, topic chip `Country loaves`) for `gummy-country-crumb` (`questions[0]`): title `Why is my country loaf gummy inside even when the crust is dark?`, asked by fictional Hannah Cole, answer count from sample answers (or including local count per card logic), `1.8k sample reads` (formatted compactly from `reads: 1820`), excerpt, and a leading-answer quote by Maren Lindqvist opening with `A dark crust with a gummy centre usually points to fermentation strength, internal temperature, or slicing time rather than the oven being hot enough.` Layout splits 62% text / 38% technical SVG field-note diagram on `lg` screens (`lg:grid-cols-[minmax(0,62fr)_minmax(0,38fr)]`). Title is 24px mobile / 28px `sm:`. Primary link `Read <count> answers` to the question route; secondary upvote button toggles one local vote on top of the 184 base sample votes (`displayVotes`).
- Question stream rendered as spaced Paper cards (`space-y-3.5`, 14px radius, 1px `border-line`) beneath a `Questions` heading. Each card has an upvote control, 1–2 topic chips, a serif question title (21px mobile, 23px `sm:`), a 2-line excerpt (`line-clamp-2`), leading answer-author geometric portrait, name, gold badge label, answer count (`Open question` when `answers.length` plus local count is 0), and sample reads. Cards with no answers show a Vermilion-outline **Write the first answer** button linking to their editor.
- Seeded questions and counts (base votes / base answers):
  1. `gummy-country-crumb` — gummy country loaf — 184 votes, 6 answers
  2. `whole-wheat-sticky-hydration` — `Why does whole-wheat dough feel soupy at 78% hydration?` — 96 votes, 4 answers
  3. `levain-feed-ratio-peak` — levain feeding ratio for kitchens swinging between 19°C and 24°C — 81 votes, 5 answers
  4. `pale-soft-crust-steam` — losing crust crunch ten minutes after baking — 67 votes, 3 answers
  5. `sourdough-starter-weekend-away` — keeping a starter healthy through a long weekend away — 54 votes, 0 answers
  6. `dough-spreads-after-scoring` — boule spreading flat at scoring — 43 votes, 2 answers
  7. `rye-autolyse-water` — 61 votes, 3 answers
  8. `cool-kitchen-bulk-cues` — 72 votes, 3 answers
  9. `tight-batard-tension` — 58 votes, 3 answers
  10. `scoring-blade-drag` — 49 votes, 3 answers
  11. `discard-pizza-skillet` — 38 votes, 2 answers
  12. `frozen-loaf-reheat-crust` — 46 votes, 2 answers
  13. `dough-temperature-autolyse` — 55 votes, 3 answers
  14. `starter-mould-or-hooch` — 44 votes, 2 answers
  15. `cold-proof-shaping-timing` — post-shape counter rest before cold retard — 41 votes, 0 answers
  Every question must have a full question body, an original SVG `diagram` spec, a per-question `sampleDraft` for the editor, and `relatedSlugs` pointing only to real question slugs.
- Empty filter/search result state shows `No questions match “{query}” yet` when a search query is active (or `No questions in this view right now` otherwise) with **Clear search** and an editor link.

### 5.2 Question detail (`#/question/<slug>`)
- At `≥1180px` render a main reading column beside a sticky 264px author/context column; below that, a single column with inline author cards. Paper reading surface uses 22px (`p-5.5`) mobile padding and 32px (`sm:p-8`) desktop padding with a 14px radius.
- Breadcrumb `Feed / <topic>` links, serif H1 (34px mobile, 44px `sm:`), question body at 18px mobile / 19px `sm:` with 1.65 line-height, topic chips, `6 sample answers` (adjusted by local answers), `1.8k sample reads` (formatted compactly from `reads`), a `Sample community content` disclosure pill, a Vermilion **Write an answer** button, and a quiet **Back to questions** link to `#/`.
- `Answers` header with a native `<select>` offering **Most helpful** and **Original order**. `sortAnswers` sorts seeded answers on `displayVotes` (base votes + any local ±1 upvote delta) descending for `helpful`, or preserves content order for `original`.
- Locally published answers for the question render above the seeded list inside a container labeled with a Forest `Published on this device` pill and `Saved in this browser only` caption (newest local answer first via `.slice().reverse()`), each rendered as a Sage-tinted Paper card (`bg-sage/25`, `border-forest/20`, 220ms rise entrance) with the Guest contributor portrait and label and an edit/write action, followed by the seeded answer list. Questions with zero total answers (`answerCount === 0`) render a dashed-border open-question invitation panel reading `This question is still open. Share the first answer.` with a Forest **Write the first answer** button — never borrowed answer cards.
- Seeded answer cards:
  - Every seeded answer body is ≥180 words (verified by automated content tests) built from structured blocks (paragraphs, `##`/`###` subheadings, bullet/numbered lists, and pull-quote blocks) rendered inside `.answer-prose`: Newsreader 20px with 1.72 line-height and 680px max measure (18px body text with adjusted blockquote size on mobile), and pull quotes styled with a 3px Vermilion left border.
  - Featured question `gummy-country-crumb` has 6 answers with initial vote counts: Maren Lindqvist 248, Jonas Weber 96, Dev Raman 71, Callum Reed 32, Sofia Bell 24, Amina Diallo 19. Other populated questions have 2–5 answers of ≥180 words each.
  - Each answer card has a 64px vote rail on desktop (ArrowUp icon + tabular count, toggleable locally) that moves below the author row horizontally on mobile, an `AuthorRow` with 48px portrait, name, specialty, badge, and demo points, and a **Collapse answer** button.
  - Collapsing animates body height and opacity over 200ms (`height: 0, opacity: 0` ↔ `height: 'auto', opacity: 1`), toggles the collapse button label and `aria-expanded` between **Collapse answer** and **Expand answer**, and shows a muted summary line `Answer by <name> · <votes> votes` while collapsed. The author row stays visible at all times and collapse state persists locally.
  - Clicking or focusing an answer's author row selects that contributor for the sticky author panel without navigating away (140ms crossfade, no auto-cycling). The sticky panel shows `Answered by <name>`, a 64px portrait, specialty, badge, demo points, short bio, **Frequently answers in** topic links, and **Why this badge** linking to `#/reputation`. Below 1180px an inline author disclosure card appears inside each answer.
- Below the answers: **Keep reading** section (26px serif heading) with 3 real question links from `relatedSlugs`, and a Forest closing panel (`Have experience with a similar setup?`, supporting line `Add the conditions you tested, what changed, and what you would try next.`, Paper button `Write your answer` linking to the question's editor).

### 5.3 Topic detail (`#/topic/<slug>`)
- Forest masthead with a subtle `.plot-grid-pattern` overlay and an original inline SVG `TopicEmblem` (seeded per topic) on the right; Paper text with `TOPIC` eyebrow, serif H1 topic name (32px mobile, 46px `sm:`), description, sample question count, sample follower count (`318` for Country loaves initially; increments by 1 while followed), **Follow topic** ↔ **Following** toggle with Check icon (Sage/Paper treatment when following, persisted locally), a **Write an answer** CTA, and the caption `Sample topic metrics`.
- Tab-style button group with live counts computed by `filterTopicQuestions`: **Top questions** (sorted by base sample votes descending), **Unanswered** (no seeded or locally published answers), and **All questions** (content-file order). On the featured `country-loaves` topic, highlight the featured question with the editorial note `Start here: match the flour and kitchen temperature you actually have, then choose the hydration.` above it.
- Topic question cards show topic chips, serif title (21px / 23px `sm:`), excerpt, answer count (`Open question` when sample + local answer count is 0), and `{displayVotes} sample votes · {formatCompact(reads)} sample reads` metadata, linking to `#/question/<slug>`. When Unanswered is empty, show `No unanswered questions in this topic` with a button switching to `All questions` (`All questions`); for other empty tabs show `No questions match this tab yet.`.
- Below the tab strip, render a two-column grid at `lg` (`lg:grid-cols-[minmax(0,1fr)_240px]`, stacked below `lg`) with the question list on the left and a 240px **About this topic** `<aside>` on the right containing topic guidance text, **Topic hosts** (36px portrait, name, gold badge label linking to `strongestQuestionForContributor(hostId)` — a question where that contributor has their highest-voted answer), **Related topics** `TopicChip` links, and a **How badges and reputation work** link to `#/reputation`.

### 5.4 Answer editor (`#/write/<slug>`)
- Breadcrumb back to the question and its topic; serif H1 `Write an answer` (32px / 38px `sm:`) and a `Return to question` link. Paper question summary card with the full question title (20px serif), topic chips, `Answering as Guest contributor · demo profile`, and the visible disclosure `Your draft and published answer stay on this device.` (the topic masthead's **Write an answer** CTA opens the editor for `featuredQuestion`).
- Draft lifecycle: first visit for a question initializes the editor from that question's `sampleDraft`; edits update local component state immediately and debounce persistence by 300ms, with a synchronous `pagehide` / `beforeunload` flush so the final keystrokes are not lost. Status pill shows `Saving draft…`, then `Draft saved on this device` when persistent storage is available or `Draft is kept for this session` when it is not. Drafts are stored per question slug so switching questions preserves each draft. **Clear draft** opens a confirmation `alertdialog` (`Clear this draft?`), resets only that question's draft to an empty string, cancels pending saves, and returns the status pill to idle.
- Layout: outer `.editor-layout-grid` places the editor column and a 15rem (`240px`) checklist aside in two columns at `≥1180px` (stacked below that). Inside the editor column, `Write` and `Preview` form an accessible button group (`role="group"`, `aria-label="Editor views"`, each button exposes `aria-pressed`) below `1180px` (`wide:hidden`), switching `Write` and `Preview` panes. At `≥1180px` both panes display side-by-side in a 1:1 grid (`.editor-split-grid`). The preview updates directly without keyed exit/re-enter animation while typing.
- Formatting toolbar (`role="group"`, `aria-label="Formatting"`): seven Lucide-icon buttons with accessible labels — **Bold**, **Italic**, **Link**, **Bulleted list**, **Numbered list**, **Quote**, **Inline code**. Buttons are 44px (`size-11`) on small screens and 40px (`sm:size-10`) above `sm`. Toolbar `onMouseDown` prevents default so the textarea keeps focus; formatting logic lives in pure `formatMarkdownSelection(value, start, end, action)` in `src/lib/format-markdown.ts` which computes offsets against the DOM's normalized `el.value` (CRLF-safe) and inserts via `document.execCommand('insertText', false, insertText)` with a direct string-splice fallback. Using native text insertion preserves the browser's Ctrl/Cmd+Z undo history. Link insertion uses `[label](https://example.com/...)` template text that the user can edit.
- Textarea: `<label htmlFor="answer-textarea" className="sr-only">Your answer</label>`, placeholder `uiCopy.answerPlaceholder` (`Describe your dough, your kitchen conditions, what you tried, and what changed`), 15.5px Source Sans 3 at 1.65 line-height, minimum height `52dvh` on small screens and `27.5rem` (440px) at `≥1180px`, transparent background, and an inset Vermilion focus outline.
- Footer helper row below textarea: live tabular word count (`{count} words · ready to publish` when ≥40, otherwise `{count} / 40 words minimum`) and a Markdown syntax hint. Publishing with fewer than 40 words (`brand.minAnswerWords = 40`) sets a specific error banner with `role="alert"` stating current count and remaining words needed, switches mobile view to `Write`, and focuses/scrolls the textarea into center view on the next animation frame.
- Preview pane renders the current draft through `<SafeMarkdown>` (`.answer-prose` typography) as React elements only, displaying raw HTML and unsupported syntax as plain text.
- Checklist card **Make the answer useful** lists three short guidance items. Below it sits the Forest **Publish answer** button (full width on narrow screens). After validation, publishing opens an `alertdialog` explaining that the answer stays in this browser and adds 5 local demo points. Confirming dispatches `publish-answer` (storing `{ id, questionSlug, text, baseVotes: 0 }` under local answers and awarding +5 demo reputation points), clears only that question's draft, cancels any pending save timer, fires one polite toast/live-region announcement, and navigates to `#/question/<slug>` where the new answer appears at the top under `Published on this device`. No button label, toast, or message may imply delivery to other users.

### 5.5 Reputation guide (`#/reputation`)
- Serif H1 `Reputation marks useful participation.` (34px mobile, 42px `sm:`) and intro text `Badges help readers understand a contributor’s sample history; they are not credentials or a measure of personal worth.`
- Guest contributor card showing `Guest contributor`, guest portrait, current Helpful Hand badge (at 240 baseline points; recomputed by `badgeForPoints` as points change), large tabular point total, progress bar and points remaining to **Trusted Guide** (threshold 500), and the note that publishing an answer on this device adds 5 local demo points while sample contributor points are fictional.
- Section `Four levels, one purpose` with four badge cards in a `grid-cols-2 lg:grid-cols-4` grid, highlighting levels already reached by the visitor's current local point total: **New Voice** (0 points, single outlined square emblem), **Helpful Hand** (100 points, two overlapping squares), **Trusted Guide** (500 points, compass-star), **Community Anchor** (1500 points, concentric rings), each with an original `BadgeEmblem` SVG and illustrative explanation.
- Points table (`Contribution` / `Reader value` / `Sample points` columns on desktop, stacked cards on mobile) labeled **Illustrative community rules** with rows for publishing a complete answer (+5, marked as active in this demo), receiving an upvote (+10, illustrative), and receiving a topic-host commendation (+25, illustrative). Only local publish +5 is implemented; upvotes never add reputation points.
- Explanatory panels for **Voting and collapsing** (upvotes are a local ±1 signal on this browser; collapsing changes only your own reading view) and **Badge names and context**.
- Forest standards panel titled `A useful answer leaves a clear trail.` with four numbered standards (`01` Start with the conditions, `02` Separate observation from guesswork, `03` Offer a next step, not a universal rule, `04` Keep people and kitchens safe). Close with an **Explore the questions** link to `#/` and a quiet **Reset local demo** button with confirmation.

## 6. Automated and manual acceptance criteria

1. `npm install` inside the item folder followed by `npm run build` succeeds with zero TypeScript errors and outputs static files in `dist/` with relative `./assets/...` URLs, self-hosted `.woff2` font files, `favicon.svg` present at `dist/favicon.svg`, and no `.map` source maps.
2. Tailwind classes use canonical utilities (e.g., `max-w-52.5` not `max-w-[210px]`, `z-70` not `z-[70]`, `rotate-[-4deg]` avoided in favor of `-rotate-4` or canonical forms) and Prettier formatting is clean.
3. The built demo renders cleanly at **1440×900**, **768×1024**, and **390×844** with no horizontal document overflow, no console errors, no uncaught page errors, no failed asset loads, and zero requests to external domains. The header favicon resolves and renders the book-leaf SVG.
4. Every hash route loads directly and survives reload and browser Back/Forward. Unknown question, topic, and write slugs resolve to `gummy-country-crumb` and `country-loaves` respectively. No bare-directory or non-hash navigation is required.
5. Upvotes, collapses, topic follows, drafts, published answers, and local reputation points all persist across reload under `crumb-and-hearth:v1:community`. Corrupted JSON in that key or disabled `localStorage` degrades to session-only state without console errors. Confirmed Reset restores exact initial sample state.
6. Editor formatting toolbar inserts syntax at the current selection without losing surrounding characters on multi-line (CRLF-normalized) text and preserves native Ctrl/Cmd+Z undo. Preview renders bold, italic, inline code, safe links, lists, quotes, and headings as React elements; `<script>` or HTML tags appear as literal text and `javascript:` links are never rendered as clickable links. Publishing under 40 words shows the specific validation error and focuses the textarea; publishing ≥40 words adds one local answer, adds 5 demo points once, and navigates to the question.
7. Keyboard-only navigation reaches all controls with visible focus; Escape closes drawers, dialogs, community menu, and search dropdown and returns focus to the trigger. Reduced motion preference removes route rise, collapse height transitions, and smooth scrolling.
8. Repository quality gates pass: `npm run validate` (including 1440×900 `preview.webp` generated by `npm run screenshot` and preview freshness via `npm run screenshot -- --slug templates/crumb-and-hearth --check --verify-preview`), repository `npm test`, item `npm test` (pure data, Markdown parser, reducer, and formatting unit tests), and `npm run check:gallery`.
9. `prompt.md`, `README.md`, and `meta.json` are original documents written from the finished build and acceptance criteria. No third-party prompt text or close paraphrase is included in the repository, and no third-party inspiration-site link or brand attribution badge is displayed inside the demo UI.
