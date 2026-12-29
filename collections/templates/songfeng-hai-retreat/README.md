# Songfeng Retreat — 松风听海 Tea House

A Wabi-Sabi seaside tea-retreat landing page for the fictional **Songfeng Retreat** (`松风听海`) on Shengsi Island: a poetic Chinese serif hero with a live booking bar, three room cards with native `<dialog>` details and a local booking receipt, four tidal tea-ritual tabs, an island walking loop and a locally saved guest note wall.

Static `html` + `css` + `javascript` + `webp` item in the `wabi-sabi` style (`templates/landing-page`), fully self-contained with no runtime dependencies and no external network requests.

## What it is for

- A Chinese-language landing page for boutique guesthouses, tea retreats, independent hotels and lifestyle hospitality brands.
- Demonstrates restrained Eastern wabi-sabi typography and layout: warm paper `#efeae0`, ink `#22201c` and clay `#8e523a`, Noto Serif SC display headings paired with Instrument Serif italic English lines, hairline rules, generous whitespace and mounted-plate photography.
- Shows accessible interaction patterns without frameworks: strict date validation and illustrative availability rules, native `<dialog>` focus trapping and return, a shared-tabpanel roving-tabindex `tablist`, and resilient `localStorage` persistence.

All brand names, people, addresses, phone numbers, prices and notes are fictional; demo prices and availability are illustrative.

## Page structure and interactions

| Section | Contents | Interactions and accessibility |
| --- | --- | --- |
| Header (`.nav`) | Clay seal `隐` + `松风听海` / `SONGFENG RETREAT · SHENGSI`, four anchor links, coordinates `N 30°43′ · E 122°47′`, `预订茶宿` button | Smooth anchor jump; at `≤760px` collapses to a hamburger `#menu-toggle` with `aria-expanded` and closes on link click; active section link highlighted; keyboard-visible skip link to `#main` |
| Hero (`.hero-shell`) | Two-line serif title `听海<em>入室</em>，坐看<em>云起</em>。` (clay `入室` / `云起`) with vertical side poem `冬月既望 · 宜煮茶听涛`, italic English line, intro, date/guest booking bar; right `1600×1107` mounted hero slideshow plus three-column room quick strip below | Changing check-in updates `check-out.min` and auto-bumps check-out to check-in + 1 day when needed; changing dates/guests recomputes nights, available rooms, starting total and per-card totals live; `查看空房` validates and scrolls to `#rooms` with a 1.4s clay pulse on the first available room; slideshow supports prev/next buttons, three dots (`aria-current`), and `ArrowLeft`/`ArrowRight` on the focusable image frame |
| Philosophy (`.philosophy`) | Kicker `OUR HOUSE · 山海十二间`, title, two brand paragraphs, four stats (`12 间 / 0 台 / 2 分钟 / 4 时辰`) | Static |
| Rooms (`#rooms`) | Three cards: 海雾汤屋 `¥1,680`, 松风独栋 `¥2,280`, 竹影茶寮 `¥1,480`, each showing a live `N 晚合计 ¥...` total and `#availability-note` | `查看此间` opens `<dialog id="room-dialog">` with large photo, long description, size/guests/nightly-rate facts, 5 amenity tags and total; closes via `Esc`, backdrop click or `×` and returns focus to the triggering button |
| Tea rituals (`#tea`) | Four double-hour tabs (`卯时 · 晨露`, `午时 · 松荫`, `酉时 · 暮潮`, `戌时 · 夜炉`) showing clock time, tide state, tea name, two-line poem and snack pairing | WAI-ARIA `tablist` with single shared `tabpanel`, roving tabindex and `aria-selected`; mouse click plus `ArrowLeft`/`ArrowRight` (wrapping), `Home` and `End` move and focus |
| Island walk (`#island`) | `island-path.webp` plate and numbered 3-stop list (`听涛台 · 5 min`, `礁石茶亭 · 15 min`, `无人小湾 · 35 min`) | Static |
| Guest notes (`#notes`) | 4 seeded fictional note cards with slight tilt + visitor form (name up to 12 chars, message up to 90 chars, `N / 90` counter); user notes persisted in `localStorage` under `songfeng-retreat:notes:v1` | Submitting prepends an `.is-mine` card (keeps at most 2 user notes, dropping the oldest), announces via `role="status"` and persists locally; `撕下我的手帖` clears all user notes and persists; falls back to memory-only if `localStorage` throws; rendered with `textContent` to prevent XSS |
| Booking dialog (`#book-dialog`) | Opened from room dialog via `选这间 · 填写预订`: stay/room summary, name and contact inputs, then local receipt `#receipt` | Native `<dialog>` focus trapping, Esc/backdrop/close handling; validates required fields and builds a `回执编号 · SF-YYYYMMDD-NNNN` receipt in pure DOM (`textContent`) with zero network requests, focusing the receipt container |
| Footer (`.footer`) | Seal brand, fictional address `嵊泗县东崖路 12 号`, fictional demo phone `0580-0000-000`, fictional-demo and AI-image disclaimer | Static |

### Booking rules (illustrative demo logic)

- Strict `YYYY-MM-DD` date parsing (rejects non-existent calendar dates) and UTC night arithmetic. Stays must be between `1` and `30` nights, with guests restricted to `2` or `4`; invalid submissions display a specific Chinese message in `#booking-error` (`role="alert"`).
- Availability: `4` guests → only 松风独栋 (`maxGuests: 4`); more than `7` nights → 海雾汤屋 is hidden (demo maintenance hold); all three rooms otherwise.
- Price summary `#bk-price` shows `可订 N 间 · ¥(lowestAvailablePrice × nights) / nights 晚起`, formatted with thousands separators.

## Run locally

This is a static item with no `package.json` or build step (fonts are pre-subset and committed under `fonts/`).

From the repository root:

```bash
# Build gallery + this demo once (writes to _site/)
npm run build -- --slug templates/songfeng-hai-retreat
npm run preview
# Open http://127.0.0.1:4173/templates/songfeng-hai-retreat/
```

You can also serve `collections/templates/songfeng-hai-retreat/` directly with any static file server. All local assets use relative paths (`./styles.css`, `./app.js`, `./assets/*.webp`, `./fonts/*.woff2`), so it works under `/templates/songfeng-hai-retreat/`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Markup, copy, form labels, native `<dialog>` shells and relative asset references |
| `styles.css` | Color/type tokens, `@font-face` rules, layout, component styles, responsive breakpoints (`1180px`, `760px`), `:focus-visible`/`:focus-within` focus rings and reduced-motion overrides |
| `app.js` | Slideshow, date/booking state, availability and pricing sync, room and booking dialogs, tea `tablist`, guest notes (`localStorage`), mobile nav |
| `assets/*.webp` | Four AI-generated concept images (`1600×1107`, mounted on a `99px` paper border) |
| `fonts/` | Self-hosted OFL `.woff2` fonts and their `OFL-*.txt` license texts |
| `meta.json` | Gallery metadata (`source.type: "original"`, MIT, `models`, Chinese `i18n.zh` card copy) |
| `prompt.md` | Standalone English build brief calibrated to the final accepted build |
| `preview.webp` | `1440×900` screenshot captured with the repository screenshot script |

## Assets, fonts and licensing

- **Images**: `assets/room-mist.webp`, `room-dusk.webp`, `tea-ritual.webp` and `island-path.webp` were created for this item with the built-in text-to-image service as **AI-generated concept art** (`1600×1107` WebP: `1008px` photo area above a `99px` warm-white mounting border with a plate caption). The generator's original `AI 生成` watermark is preserved inside a white block at the right end of the mounting border — never cropped or erased — and the page also labels them `AI 生成概念图` in captions and `alt` text. No stock photos, real brands or real people are used.
- **Chinese font**: **Noto Serif SC** (SIL Open Font License 1.1, license text in `fonts/OFL-NotoSerifSC.txt`) downloaded from the official Google Fonts repository and subset to the glyphs used on this page (`fonts/NotoSerifSC-subset.woff2`; file carries a 200–900 variable weight axis, declared as `400 700` in `@font-face`).
- **Latin fonts**: **Instrument Serif** (regular and italic, SIL OFL 1.1, `fonts/OFL-InstrumentSerif.txt`) and **IBM Plex Mono** (SIL OFL 1.1, `fonts/OFL-IBMPlexMono.txt`), self-hosted `.woff2`.
- **Code, layout, copy and seal/favicon marks**: original to this item, `source.type: "original"`, MIT license. No third-party template prompt, `DESIGN.md`, screenshot or source was copied. There are no external requests, analytics scripts or trackers.

## Known limitations

- All prices, availability, addresses, phone numbers and receipts are front-end demo logic over fictional content; there is no backend, payment or live inventory. The 4-guest and >7-night restrictions are illustrative rules only.
- User guest notes live only in the visitor's `localStorage` (max 2 retained per browser); they disappear if site data is cleared and fall back to memory-only when storage is unavailable.
- The `AI 生成` label on the concept images is the image service's required watermark; for production use replace the concept images with licensed photography or keep clear AI labeling as required by local law.
- The Chinese webfont contains only the glyphs currently used on this page; if you rewrite the copy with new Chinese characters, re-subset `NotoSerifSC-subset.woff2` (uncovered characters fall back to system serif fonts).

## Build history

- **2026-12-29 — Post-acceptance finalization (maintainer accepted)**
  - Topic proposed by the agent and selected by the maintainer from three rendered visual drafts (card 1 `draft-1-wabi-sabi` 「东方侘寂 · 山海隐宿」). Initial build opened as Draft PR #89 (`548a02f`) and passed CI `Verify`.
  - The maintainer reviewed and accepted the build without UI or interaction changes (`index.html`, `styles.css`, `app.js`, `assets/` and `preview.webp` are unchanged; `--check --verify-preview` still reports block diff `0.00%`).
  - Rewrote `prompt.md` from the final accepted implementation and acceptance criteria (exact hero layout, date error strings, availability rules, room-to-booking dialog flow and receipt format, tea data, storage key/limits, breakpoints and keyboard/focus rules), removed draft-stage notes, and aligned `README.md` to the final behavior.
  - At the maintainer's request to keep documentation consistent with the rest of the repository, rewrote `prompt.md` and this `README.md` in English (Chinese retained only for the demo's on-page UI strings and proper nouns).

- **2026-12-29 — Initial build (coarse-directive topic-selection mode, pending acceptance)**
  - Agent proposed topic cards in coarse-directive mode; maintainer selected card 1 「东方侘寂 · 山海隐宿」 (`songfeng-hai-retreat`, `templates/landing-page`, `style: wabi-sabi`).
  - `source.type: "original"`; no third-party site, prompt or screenshot was used. Draft `prompt.md` was written alongside the initial implementation.
