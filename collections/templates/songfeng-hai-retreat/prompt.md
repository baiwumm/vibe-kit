# Build brief — Songfeng Retreat (松风听海) Wabi-Sabi Seaside Tea House Landing Page

Build a complete, interactive, single-page Chinese landing site for **Songfeng Retreat** (`松风听海`), a fictional seaside tea house on Shengsi Island in Zhejiang, China. The page belongs to `templates/landing-page` in the `wabi-sabi` style. Its audience is travelers looking to spend two or three quiet nights by the sea. Every brand detail, person, address, phone number, price, availability rule and guest note is fictional. There is no backend, payment, inventory system or analytics, and the page must make zero external network requests.

## Deliverables

A static item in `collections/templates/songfeng-hai-retreat/` with no `package.json` and no build step:

- `index.html` — semantic document shell, meta description, inline SVG data-URI favicon, header, main sections, footer, and two native `<dialog>` shells.
- `styles.css` — color and type tokens, local `@font-face` declarations, layout, components, dialogs, responsive rules at `1180px` and `760px`, and `prefers-reduced-motion` overrides.
- `app.js` — vanilla JavaScript (IIFE, `'use strict'`, no imports): slideshow, booking rules and live pricing, room detail and booking dialogs with local receipt, WAI-ARIA tea tablist, `localStorage` guest notes, and mobile navigation.
- `assets/room-mist.webp`, `assets/room-dusk.webp`, `assets/tea-ritual.webp`, `assets/island-path.webp` — four original `1600×1107` WebP concept photographs.
- `fonts/` — self-hosted OFL `.woff2` files plus their `OFL-*.txt` license texts.
- `meta.json` (`type: "templates"`, `slug: "songfeng-hai-retreat"`, `category: "landing-page"`, `style: "wabi-sabi"`, `source: { "type": "original" }`, `license: "MIT"`, `entry: "index.html"`, `preview: "preview.webp"`, plus `i18n.zh` card copy), `README.md`, `prompt.md`, and `preview.webp` (1440×900).

All asset URLs must be relative (`./styles.css`, `./app.js`, `./assets/...`, `./fonts/...`) so the page works under `/templates/songfeng-hai-retreat/`.

## Goal and visual direction

The mood is understated Eastern wabi-sabi: "expensive without shouting" — warm paper, dark ink Chinese serif display type, restrained clay-red accents, hairline rules, generous whitespace, and square photographic plates mounted on warm-white card borders.

- **Palette tokens** (`:root`):
  - `--paper: #efeae0` (page background, with an ultra-subtle dot paper texture), `--paper-deep: #e6dfd2`, `--paper-light: #f6f2ea` (cards, mobile menu).
  - `--ink: #22201c` (headings, dark buttons), `--ink-soft: #5b564d`, `--ink-faint: #8c857a`.
  - `--clay: #8e523a` (accents, two highlighted hero words, primary form CTA, active states, focus rings), `--clay-deep: #733f2b`.
  - Hairlines: `--rule: rgba(34, 32, 28, 0.16)` and `--rule-soft: rgba(34, 32, 28, 0.09)`.
- **Surface language**: zero border radius on cards and buttons, no colorful gradients, no glassmorphism, no heavy drop shadows. Separation comes from 1px hairline rules, warm-paper blocks, and thin-bordered mounted frames.
- **Typography — self-hosted OFL fonts only, never a font CDN**:
  - Chinese serif **Noto Serif SC**: subset to every Chinese glyph used on the page and save as `fonts/NotoSerifSC-subset.woff2`. Declare `@font-face` family `'Song Serif SC'` with `font-weight: 400 700`, `font-style: normal`, `font-display: swap`; use stack `'Song Serif SC', 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif`. (Re-subset if new Chinese copy adds glyphs.)
  - Latin serif **Instrument Serif**: `instrument-serif-latin-400-normal.woff2` and `instrument-serif-latin-400-italic.woff2` (400, normal + italic) for italic English poetry and subtitles; fallback `Georgia, serif`.
  - Monospace **IBM Plex Mono**: `ibm-plex-mono-latin-400-normal.woff2` (400) for coordinates, plate numbers, prices, statistics labels and captions; fallback monospace.
- **Container**: `.page` is `max-width: 1440px` centered with side padding `clamp(20px, 4vw, 56px)` and `overflow: clip`. Section kickers use 12px clay mono/serif small text preceded by a `28px` clay rule.

## Image assets (`assets/*.webp`)

Create four original Eastern wabi-sabi interior and coastal concept photographs and mount each as a `1600×1107` WebP:

- `room-mist.webp`: misty morning seaside tea room — warm white plaster wall, low cedar-wood daybed, handmade black clay teapot, mist outside the window.
- `room-dusk.webp`: dusk mountain villa bedroom — oatmeal linen bedding, warm wall lamp, narrow window framing the sea.
- `tea-ritual.webp`: rough clay teapot and three tea cups on a pine/wood table under eaves, warm golden afternoon light.
- `island-path.webp`: a pale grey stone path winding along a rocky eastern cliff toward an island in mist.

**Mounted-plate construction (exact dimensions)**: photo area on top (`1600×1008` px) plus a `99px`-tall warm-white mounting border below (total `1600×1107` px). On the border's left, print a small mono plate caption `PLATE I / II / III / IV · 中文名 · ENGLISH NAME`. On the border's right end, embed a white rectangle containing the image generator's **original `AI 生成` watermark** — never crop out, paint over, or remove this mark. In addition to the in-image watermark, label the images as AI-generated concept art in captions, `alt` attributes and the footer.

## Page structure and content

### 1. Header (`.nav`, height `92px` desktop / `76px` mobile)
- Left brand link (`href="#top"`): square clay-bordered seal `隐` + `松风听海` and mono sub-label `SONGFENG RETREAT · SHENGSI`.
- Center `<nav id="site-nav" aria-label="主导航">` with four anchor links: `山海居所` (`#rooms`, `.is-active` initially), `茶席私汤` (`#tea`), `岛屿风物` (`#island`), `旅人手帖` (`#notes`). Active link shows a small clay dot below.
- Right block (`.nav-right`): mono coordinates `N 30°43′ · E 122°47′` and a solid ink anchor button `预订茶宿` pointing to `#booking`.
- Include a keyboard-visible skip link (`<a class="skip-link" href="#main">跳到正文</a>`) that moves from off-screen (`top: -64px`) to `top: 12px` on focus.

### 2. Hero (`<section class="hero-shell">`)
Desktop layout is a two-column grid (`minmax(0, 500px) minmax(0, 1fr)`):

- **Left column**:
  - Eyebrow with clay line: `东海之上 · 十二间山海茶宿` (12px, clay).
  - Single `<h1 id="hero-title" class="poem-title">`: two horizontal lines `听海<em>入室</em>，<br />坐看<em>云起</em>。` where `<em>` is non-italic clay `#8e523a` (`入室` and `云起`), rest ink. Size `clamp(44px, 5.15vw, 74px)`, line-height `1.15`, letter-spacing `0.06em`, weight `600`.
  - Vertical side poem (`.vertical-side`, `aria-hidden="true"`): `冬月既望 · 宜煮茶听涛` in `writing-mode: vertical-rl` positioned to the right of the title without overlapping any glyph.
  - English italic line (`Instrument Serif` italic, `23px`): `A quiet room between the tide and the pines.`
  - Intro paragraph (max-width `435px`, 15px, line-height `2`): a quiet retreat hidden among bluestone and pines on Shengsi East Cliff; twelve rooms facing the sea, morning Mingqian tea, waves at night, no television — only mountain wind, vessels and a warm lamp.
  - **Booking form `<form class="booking" id="booking" aria-labelledby="booking-title" novalidate>`**:
    - Header row: `<h2 id="booking-title">查询可住日期</h2>` and note `● 冬季平日赠双人茶席`.
    - Three labeled cells in a grid: `入住 CHECK-IN` `<input type="date" id="check-in" name="check-in" value="2026-12-31" min="2026-12-29" required>`, `离店 CHECK-OUT` `<input type="date" id="check-out" name="check-out" value="2027-01-02" min="2026-12-30" required>`, `人数 GUESTS` `<select id="guests" name="guests">` with `2` (`2 位 · 成人`, selected) and `4` (`4 位 · 成人`).
    - Error paragraph `<p class="booking-error" id="booking-error" role="alert" hidden>`.
    - Action row: price `<p class="bk-price" id="bk-price">` (updated by JS, initially e.g. `仅剩 2 间 · <strong>¥3,360</strong> / 2 晚起` in static HTML, replaced on init by `可订 3 间 · <strong>¥2,960</strong> / 2 晚起`) and submit `<button type="submit" class="bk-cta" id="check-rooms">查看空房</button>` in solid clay.
- **Right column**:
  - `<figure class="img-frame">` with `<img id="hero-photo" src="./assets/room-mist.webp" width="1600" height="1107" alt="...">`, two overlay buttons `#slide-prev` (`aria-label="上一张主视觉"`, `←`) and `#slide-next` (`aria-label="下一张主视觉"`, `→`), and a caption bar with `#slide-caption` (`aria-live="polite"`, initial `01 / 03 · 海雾汤屋 · 晨起看雾起`) on the left and mono `AI 生成概念图` on the right.
  - Far-right vertical rail (`.vertical-rail`): vertical text `甲午冬 · 海岛风物志` and a vertical dot group (`role="group"`, `aria-label="主视觉轮播"`) containing three `<button class="vr-dot" data-slide="0|1|2" aria-label="...">` labeled `第 1 张：海雾汤屋`, `第 2 张：暮色山居`, `第 3 张：松火茶席`. Active dot gets `.is-on` and `aria-current="true"`.
  - Three slides: `room-mist.webp` (`01 / 03 · 海雾汤屋 · 晨起看雾起`), `room-dusk.webp` (`02 / 03 · 松风独栋 · 暮色入山居`), `tea-ritual.webp` (`03 / 03 · 四时茶席 · 松火煮海雾`), each with a matching descriptive Chinese `alt` ending in `AI 生成概念图。`. Switching wraps around modulo 3 and updates `src`, `alt`, caption and dot states.
  - On init, `.img-frame` gets `tabindex="0"`, `role="group"`, `aria-label="主视觉轮播，可用左右方向键切换"`; `ArrowLeft` and `ArrowRight` on it switch slides with `preventDefault()`.
- **Room strip below the hero (`.strip`)**: three columns, each a small linked thumbnail (`.thumb` linking to `#room-mist`, `#room-cedar`, `#room-bamboo`, CSS width `112px` with `aspect-ratio: 1600 / 1107` and `object-fit: cover` on the inner image), mono kicker, Chinese room name, meta line and price:
  - `壹 · ONSEN SUITE` / `海雾汤屋` / `私汤泡池 · 临海木台` / `¥1,680 per night`
  - `贰 · CEDAR VILLA` / `松风独栋` / `独立院落 · 壁炉与茶寮` / `¥2,280 per night`
  - `叁 · TEA PAVILION` / `竹影茶寮` / `榻榻米 · 古树下午茶` / `¥1,480 per night`

### 3. Philosophy (`<section class="section philosophy">`)
Left: kicker `OUR HOUSE · 山海十二间` and `<h2>把日子，过成一块被海风吹过的石头。</h2>`. Right: two paragraphs about twelve rooms among pines and reefs with no TV or alarm clocks (each with a sea-facing skylight, handmade clay teapot and cotton-paper notebook; no "check-in photo" tourism, just tea, walking and watching tides) plus a four-cell `<dl class="stats">`: `居所 12间`, `电视 0台`, `到海 2分钟`, `茶席 4时辰`.

### 4. Rooms (`<section class="section rooms" id="rooms">`)
Section header: kicker `STAY · 山海居所`, `<h2 id="rooms-title">三间居所，各自面朝一片海。</h2>` and right note `<p id="availability-note" aria-live="polite">显示全部三间房型 · 价格含双人早餐与四时茶席</p>`. Three `.room-card` articles in a three-column grid:

| Card id / `data-room` | Plate no | Name | Nightly price | Meta line | Short description focus | Image |
| --- | --- | --- | --- | --- | --- | --- |
| `#room-mist` / `mist` | `壹 · OCEAN MIST SUITE` | `海雾汤屋` | `¥1,680` | `62 m² · 可住 2 位 · 面海私汤 · 8 号房起` | A tiny seaside room for two; bedroom opens straight onto a wooden deck with a private onsen tub facing the morning mist | `room-mist.webp` |
| `#room-cedar` / `cedar` | `贰 · CEDAR VILLA` | `松风独栋` | `¥2,280` | `108 m² · 可住 4 位 · 独立院落 · 壁炉 · 山景` | A standalone courtyard villa in the pines with charcoal fireplace and semi-open tea pavilion, for family or close friends | `room-dusk.webp` |
| `#room-bamboo` / `bamboo` | `叁 · BAMBOO TEA PAVILION` | `竹影茶寮` | `¥1,480` | `48 m² · 可住 2 位 · 榻榻米 · 茶寮 · 竹景` | Tatami and paper-window tea pavilion facing an old bamboo grove, for writing, reading or doing nothing | `tea-ritual.webp` |

Each card shows the image (4:3-ish mounted ratio `1600/1107`), plate number, name, nightly price, description, meta line, a live total `<span class="room-total mono" data-total="mist|cedar|bamboo">` (initially `2 晚合计 ¥3,360` / `¥4,560` / `¥2,960`) and a button `<button class="room-cta" data-open-room="mist|cedar|bamboo">查看此间</button>`.

### 5. Tea rituals (`<section class="section tea" id="tea">`)
Left column: kicker `TEA BY THE TIDE · 四时茶席`, `<h2 id="tea-title">随潮水起落，喝四盏茶。</h2>`, lede about complimentary daily tea changing with the hours and tide. Below it a single shared-tabpanel WAI-ARIA tablist:

- Container `<div class="tea-tabs" role="tablist" aria-label="四时茶席">` with four `<button role="tab" id="tea-tab-0..3" aria-selected="..." aria-controls="tea-panel" data-tea="0..3">`:
  - `卯时 · 晨露` (selected by default)
  - `午时 · 松荫`
  - `酉时 · 暮潮`
  - `戌时 · 夜炉`
- One `<div class="tea-panel" id="tea-panel" role="tabpanel" aria-labelledby="tea-tab-0" tabindex="0">` whose children update on selection: `#tea-clock` (mono time), `#tea-tide` (mono tide phrase), `#tea-name` (tea name), `#tea-poem` (two-line poem separated by `<br />`), `#tea-pair` (tea snack pairing). Data:

| Tab | Clock | Tide phrase | Tea name | Poem (two lines) | Pairing |
| --- | --- | --- | --- | --- | --- |
| 0 卯时 · 晨露 | `06:30` | `潮平 · 晨雾未散` | `明前云雾` | `海雾未散，水刚烧开。` / `第一泡只闻香，不急着喝。` | `配茶点：桂花米糕 · 现烤年糕` |
| 1 午时 · 松荫 | `12:00` | `涨潮 · 松影当庭` | `松荫老白茶` | `日头正盛时，取一撮竹匾陈茶。` / `泡得淡一点，让杯子替你遮阴。` | `配茶点：青梅蜜饯 · 盐渍渍物` |
| 2 酉时 · 暮潮 | `17:30` | `潮满 · 暮色入窗` | `岩茶肉桂` | `潮水涨到礁石最高处，` / `炭炉上老岩茶正发甜。` | `配茶点：栗子糕 · 烤海苔脆` |
| 3 戌时 · 夜炉 | `21:00` | `退潮 · 夜炉温酒` | `陈年普洱` | `夜里听涛，人声渐低。` / `一壶熟普暖到掌心，再去睡。` | `配茶点：烤红枣 · 一小杯米酒` |

Roving tabindex (`tabIndex` `0` on active tab, `-1` on others; `aria-selected` `true`/`false`; panel `aria-labelledby` set to active tab id). Click selects; `ArrowRight` and `ArrowLeft` wrap cyclically, `Home` jumps to first, `End` jumps to last — all calling `preventDefault()`, rendering the panel and focusing the newly active tab.

Right column: `<figure class="tea-media">` with `tea-ritual.webp` and `<figcaption class="matte-note">四时茶席 · 配图为 AI 生成概念图</figcaption>`.

### 6. Island walk (`<section class="section island" id="island">`)
Left image (`island-path.webp` with caption `东崖海径 · 配图为 AI 生成概念图`). Right text: kicker `ISLAND WALK · 岛屿风物`, `<h2 id="island-title">沿东崖，走一段没有目的的路。</h2>`, lede (about a forty-minute unmarked walk from the end of the pine woods, with bamboo staffs and hand-drawn maps borrowed from the front desk), and `<ol class="stops">` with three items (clay mono number `01`, `02`, `03`):
- `听涛台` `· 5 min` — a big rock at the end of the pines, best before sunrise, watching mist retreat off the sea.
- `礁石茶亭` `· 15 min` — stone path exposed at low tide; kettle and rough clay teapot left in the pavilion.
- `无人小湾` `· 35 min` — small semicircular cove of sand and pebbles; do not cross the warning rope.

### 7. Guest notes (`<section class="section notes section--paper" id="notes">`)
Header: kicker `GUEST NOTES · 旅人手帖`, `<h2 id="notes-title">住过的人，留下几句话。</h2>` and note `手帖墙只在本地保存 · 不联网上传`. Two-column grid (`1.45fr 1fr`):

- Left `<div class="notes-wall" id="notes-wall" aria-live="polite">` rendered by JS from a `SEED_NOTES` array plus stored notes. Cards are `<article class="note-card">` (user cards also `.is-mine`) with CSS variable `--tilt` (`transform: rotate(var(--tilt))`, hover rotates to `0deg`), quoted text `“...”` and signature `— name` + origin label. The four seeds are:
  - `林先生` (`杭州`, tilt `-1.2deg`): `在竹影茶寮住三晚，第一次没有设闹钟。早上被潮声叫醒，真好。`
  - `阿禾` (`上海`, tilt `0.9deg`): `暮色时在礁石茶亭泡了一壶岩茶，海风把热气吹散，也把心事吹散了。`
  - `小鹿与阿川` (`宁波`, tilt `-0.6deg`): `孩子们在松风独栋的院子里追松果，晚上围着壁炉烤年糕，舍不得睡。`
  - `无名旅人` (`南京`, tilt `1.1deg`): `房里有明信片和一只陶壶，没有人来打扰。适合自己的地方就是这样。`
- Right `<form id="note-form" class="note-form">`:
  - `<h3 id="note-form-title">写一张手帖</h3>`
  - Labeled `<input type="text" id="note-name" maxlength="12" placeholder="无名旅人" autocomplete="off">` and `<textarea id="note-text" maxlength="90" rows="3" required placeholder="写一句留给下一位住客的话……"></textarea>`
  - Footer with `<span id="note-count" class="mono">0 / 90</span>` (updates on `input` as `${value.length} / 90`) and submit `<button type="submit" class="note-submit">贴上手帖</button>`.
  - Tools row: `<button type="button" id="note-clear" class="note-clear" hidden>撕下我的手帖</button>` and `<span id="note-status" role="status"></span>`.

### 8. Footer (`<footer class="footer">`)
Four columns: brand seal + `松风听海`; `隐于何处` with `嵊泗县东崖路 12 号（虚构地址）` and `浙江 · 舟山 · 嵊泗列岛`; `问询与预订` with `电话 0580-0000-000（演示号码）` and `每日 08:00 – 22:00`; `ABOUT THIS PAGE` stating the page is a fictional design demo, prices/addresses/people are fictional, and all hero visuals are AI-generated concept images. Bottom bar: `© 2026 松风听海 · 仅作设计演示` and `DESIGNED IN QUIET · 山海之间`.

### 9. Dialog shells (`<dialog>`)
- `<dialog id="room-dialog" aria-labelledby="dialog-room-name">`: close button `.dialog-close` (`data-close-dialog`, `aria-label="关闭房型详情"`, `×`), large image `#dialog-room-img`, `#dialog-room-no`, `<h2 id="dialog-room-name">`, `#dialog-room-desc`, `<dl class="dialog-facts">` (`#dialog-room-size`, `#dialog-room-guests`, `#dialog-room-price`), `<ul id="dialog-room-amenities">`, `<p id="dialog-room-total">` and button `#dialog-select-room` (`选这间 · 填写预订`).
- `<dialog id="book-dialog" aria-labelledby="book-dialog-title">`: close button (`data-close-dialog`, `aria-label="关闭预订"`), kicker `RESERVATION · 预订`, `<h2 id="book-dialog-title">核对你的山海小住</h2>`, `#book-summary`, `<form id="book-form" class="book-form">` with `#book-name` (`maxlength="16"`, `required`, `autocomplete="name"`, label `称呼`), `#book-contact` (`maxlength="40"`, `required`, `autocomplete="off"`, label `联系方式（任意演示值）`), a cancel button `再想想` (`data-close-dialog`) and submit `生成入住回执`. Also `<div id="receipt" class="receipt" hidden tabindex="-1">` with `.receipt-seal` (`SONGFENG · RECEIPT`), `#receipt-title`, `<dl id="receipt-list">`, `#receipt-code`, and footnote `回执仅生成于本地浏览器，未发送任何网络请求。`

## Behavior and business rules

1. **Date and stay rules**:
   - Validate dates with `/^\d{4}-\d{2}-\d{2}$/` and round-trip `Date.UTC` fields so invalid dates like February 30 return `null`. Compute `nights` from UTC day difference.
   - `syncDateMins()` sets `#check-out.min` to `checkIn + 1 day` (UTC) whenever `checkIn` is a valid date. On `check-in` `change`, if `nightsBetween(checkIn, checkOut) < 1`, auto-bump `#check-out.value` to `checkIn + 1 day`.
   - `validateBooking()` returns `null` and shows `#booking-error` (`hidden = false`, exact Chinese strings below) when: invalid dates → `请选择有效的入住与离店日期。`; `nights < 1` → `离店日期需要晚于入住日期至少 1 晚。`; `nights > 30` → `单次预订最多 30 晚，谢谢体谅。`; guests not `2` or `4` → `请选择入住人数。`. Otherwise clears/hides the error and stores `state.booking = { checkIn, checkOut, guests, nights, roomId }`.
   - Input `change` events call `applyBookingFromInputs(true)` (live update without error focus changes). Submit calls `applyBookingFromInputs(false)`.
2. **Availability and price sync**:
   - `ROOMS` data (`app.js`): `mist` price `1680`, `maxGuests: 2`, size `62 m²`, amenities `['面海私汤泡池', '临海木台', '双人茶席', '手冲咖啡与明前茶', '蓝牙音箱（可静音）']`; `cedar` price `2280`, `maxGuests: 4`, size `108 m²`, amenities `['独立院落', '炭火壁炉', '半露天茶寮', '双卧 · 儿童床可加', '院中观星位']`; `bamboo` price `1480`, `maxGuests: 2`, size `48 m²`, amenities `['榻榻米茶寮', '手作茶席', '竹景纸窗', '阅读台灯与手帖本', '半露天小浴桶']`. Each room also has a `longDesc` paragraph for its dialog.
   - `getAvailableRooms()`: exclude rooms with `maxGuests < guests`, and exclude `mist` when `nights > 7` (illustrative maintenance hold).
   - `updateAvailabilityUI()`:
     - Unavailable room cards get `hidden = true` and `.is-unavailable`; available cards are shown.
     - `#bk-price` shows `可订 N 间 · <strong>¥total</strong> / nights 晚起` where `total = minPriceOfAvailableRooms * nights` (formatted with `toLocaleString('en-US')` and `¥`), or `这段时间暂无合适房型，请调整日期或人数` if none are available.
     - `#availability-note` shows: all 3 available → `显示全部三间房型 · {shortDate} 入住 · {nights} 晚 · {guests} 位嘉宾`; some → `可选 N 间（{comma-separated Chinese room names}）· {nights} 晚 · {guests} 位嘉宾`; none → `暂无符合人数与日期要求的房型`. `shortDate` uses Chinese month names `['一',...,'十','冬','腊']` followed by `月` and day + `日` (e.g. `12月31日`, `1月2日`).
     - Each card's `[data-total]` becomes `${nights} 晚合计 ${yen(price * nights)}` and `#dialog-room-total` follows the currently selected room.
   - Submitting `#booking` validly with at least one available room: ensure `state.booking.roomId` is an available room (default to `available[0]`), call `$('#rooms').scrollIntoView({ behavior: 'smooth', block: 'start' })`, set `#availability-note` to `已按 {shortIn}–{shortOut} · {nights} 晚 · {guests} 位筛选：可选 {N} 间`, remove any existing `.is-pulse` and add `.is-pulse` to the first available card for `1400ms`.
3. **Room dialog (`openRoomDialog(id)`) and booking dialog (`openBookingDialog()`)**:
   - Track `lastFocusedBeforeDialog = document.activeElement` when opening a room dialog, call `dialog.showModal()` and focus its `.dialog-close` button. Populate image, `alt`, plate number, name, `longDesc`, size, `可住` (`2 位` / `4 位`), nightly price (`¥1,680 / 晚`), 5 amenity `<li>` items (using `textContent`) and total.
   - All `.dialog` elements close when `e.target === dialog` (backdrop click) or a `[data-close-dialog]` button is clicked; native `Esc` works via `<dialog>`. On `close`, return focus to `lastFocusedBeforeDialog` if still valid.
   - `#dialog-select-room` closes the room dialog and opens `#book-dialog` (keeping `state.booking.roomId`). Opening the booking dialog sets `#book-summary` to `${shortIn} 入住 · ${shortOut} 离店 · ${nights} 晚 · ${guests} 位嘉宾 · ${room.name} · ${yen(total)}`, hides `#receipt`, shows and resets `#book-form`, calls `showModal()`, and focuses `#book-name`.
   - On `#book-form` submit: `preventDefault()`; if trimmed name or contact is empty, call `reportValidity()` on them and return. Otherwise compute `total = room.price * nights` and receipt code `code = 'SF-' + checkInDigits + '-' + last4` where `last4` is the last 4 characters of `${checkIn}${checkOut}${roomId}`.replace(/\D/g, ''). Render `#receipt-title` as `谢谢，${trimmedName}。山海已为你留灯。`, rows for 房型 (`room.name`), 入住 (`${checkIn} · 14:00 后`), 离店 (`${checkOut} · 11:00 前`), 时长 (`${nights} 晚 · ${guests} 位`), 合计 (`${yen(total)}（到店支付 · 演示）`) via DOM `createElement`/`textContent`, and `#receipt-code` as `回执编号 · ${code}`. Hide `#book-form`, unhide `#receipt` and call `receipt.focus()`. Never send any network request.
4. **Guest notes storage**:
   - Storage key `STORAGE_NOTES = 'songfeng-retreat:notes:v1'`. Stored value is a JSON array of user notes `{ id, name, text, tilt }` only.
   - Loading parses safely in `try/catch`, requires an array of objects with string `name` and `text`, slices to max 6 stored entries on read, clamps `name` to 12 chars and `text` to 90 chars, sets `from: '你的手帖'`, `mine: true` and a default tilt if missing. Any storage error returns `[]` (in-memory only).
   - Submitting `#note-form`: `preventDefault()`; `name` = trimmed `#note-name` or `'无名旅人'` (sliced to 12); `text` = trimmed `#note-text` sliced to 90. If `text` is empty, focus `#note-text` and return. Create `{ id: 'u-' + Date.now().toString(36), name, text, from: '你的手帖', tilt: (random -1.0..1.0deg fixed to 1 decimal), mine: true }` and `unshift` onto `state.notes`. If user notes exceed 2, remove the oldest user note. Persist, re-render wall, clear textarea and counter, and show `已贴上手帖 · 保存在本机浏览器` in `#note-status` (cleared after 3200ms).
   - `#note-clear` is visible only when user notes exist (`!hidden`). Clicking it removes all `mine` notes from `state.notes`, persists the empty list, re-renders, and shows `已撕下你的手帖` for 2400ms.
5. **Mobile navigation**: `#menu-toggle` toggles `.is-open` on `#site-nav` and syncs `aria-expanded="true" | "false"`. Clicking any `<a>` inside `#site-nav` closes the menu and resets `aria-expanded="false"`.

## Responsive, accessibility and constraints

- **Breakpoints**:
  - `> 1180px`: hero two columns (text left, photo right), rooms three columns, philosophy/tea/island/notes two columns, footer four columns.
  - `≤ 1180px`: hero becomes single column with the photo above the copy (`.hero-right { order: -1 }`), `.vertical-rail .vr-text` hidden, `.vr-dots` horizontal over bottom-right of image; philosophy, tea, island, notes grids become single column with island image on top; rooms become two columns with the first card spanning both (`grid-column: 1 / -1`); note form static; footer two columns.
  - `≤ 760px`: nav `76px` tall with hamburger `.menu-toggle` shown and `.nav-right` hidden; `.nav-links` hidden by default (`position: absolute`, `top: 76px`) and shown as a vertical panel when `.is-open`; hero title `clamp(36px, 10vw, 48px)`; `.vertical-side` becomes static horizontal text below the title; booking grid becomes 2 columns for dates with guests spanning full width below; `.strip`, `.room-grid` (removing first-card span), `.notes-wall`, `.footer-inner` all become single column; `.stats` becomes 2×2; `.dialog-body` becomes single column with image max-height `220px`.
- **Accessibility**:
  - Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), single `<h1>`, logical `<h2>`/`<h3>` order, `lang="zh-CN"`, all inputs wrapped in or referenced by `<label>` and all icon-only buttons given Chinese `aria-label`.
  - Escape user-supplied note strings with `textContent` (never `innerHTML` for user input).
  - Focus rings: `:focus-visible { outline: 2px solid var(--clay) !important; outline-offset: 3px !important; }` plus explicit `input:focus-visible`, `input:focus-within` rules (2px clay outline and faint clay background tint) so date inputs keep a visible ring while focus moves across year/month/day shadow-DOM segments.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` sets `html { scroll-behavior: auto; }` and forces `animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important;` on `*`, `*::before`, `*::after`.
- **Hard constraints**: no external scripts, stylesheets, fonts or images; no `fetch`/XHR/beacons/forms posting to URLs; no analytics or tracking; no API keys, `.env` files, local machine paths or `TODO` placeholders; do not remove or obscure the `AI 生成` watermark on the images.

## Acceptance criteria

1. **Build and gallery checks** pass: item `validate`, `npm test`, page build and screenshot generation producing a `1440×900` `preview.webp` under 1 MB, and fresh preview verification at 1440 / 768 / 390 px with zero console errors and zero external requests.
2. **Responsive layout** at `1440×900`, `768×900` and `390×844` has no horizontal scrolling (`document.documentElement.scrollWidth <= window.innerWidth`).
3. **Booking flow** (verified in a browser):
   - Default load (2 guests, Dec 31 → Jan 2, 2 nights) shows `可订 3 间 · ¥2,960 / 2 晚起` and card totals `¥3,360`, `¥4,560`, `¥2,960`.
   - Selecting 4 guests leaves only 松风独栋 visible (`可订 1 间 · ¥4,560 / 2 晚起`). Returning to 2 guests and choosing a stay longer than 7 nights (≤30) hides 海雾汤屋 and shows 2 rooms. Changing check-in to the day after check-out auto-bumps check-out to check-in + 1. Submitting an invalid >30-night range via script or date manipulation shows the 30-night error message and does not scroll.
   - Valid submit scrolls to `#rooms` and pulses the first available card for 1.4s.
4. **Dialogs**: opening 海雾汤屋 via `查看此间` shows its image, 5 amenity tags and matching total. Closing via `Esc`, backdrop click and `×` returns focus to the triggering button. `选这间 · 填写预订` opens the booking dialog with a correct summary; submitting name and contact shows a receipt containing `回执编号 · SF-` and the right total, and re-opening the dialog resets the form.
5. **Keyboard & widgets**: tea tabs switch content and `aria-selected` with `ArrowLeft`/`ArrowRight`/`Home`/`End` and move focus to the active tab; hero photo frame responds to `←`/`→` and updates `#slide-caption`; a full `Tab` traversal from the top shows a visible focus ring on every step including date inputs.
6. **Guest notes**: posting a note adds a `.is-mine` card and survives reload; posting 3 notes keeps only 2 user notes; `撕下我的手帖` removes all user notes and persists; blocking `localStorage` throws no uncaught errors.
7. **Mobile and reduced motion**: at 390 px the hamburger toggles `.is-open` and `aria-expanded` and closes when a nav link is clicked; with `prefers-reduced-motion: reduce` smooth scroll and transitions/animations are disabled.
