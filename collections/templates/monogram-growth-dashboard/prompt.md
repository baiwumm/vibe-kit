# Build Monogram Growth Dashboard

Build the finished static dashboard described here for **Monogram**, a fictional independent design studio. The audience is founders and small creative teams that want a calm, legible view of studio growth rather than a dense operations console. This is a business-metrics dashboard, not a task manager or project board. Treat the copy, datasets, states, and behavior below as implementation requirements.

## Required metadata and deliverables

| Field | Exact value |
| --- | --- |
| Type | `templates` |
| Slug | `monogram-growth-dashboard` |
| Title | `Monogram Growth Dashboard` |
| Description | `A calm, editorial growth dashboard for an independent design studio, with animated metrics and an explorable revenue chart.` |
| Category | `dashboard` |
| Style | `minimal` |
| Source | `original` |
| License | MIT |
| Entry | `index.html` |
| Preview | `preview.webp` |
| Stack | `html`, `css`, `javascript` |
| Initial model | `DeepSeek Harness:Step 5` |
| Created | `2026-12-30` |

Include the Chinese catalog metadata exactly: title `Monogram 增长看板`; description `为独立设计工作室打造的沉静编辑风增长看板，带动画指标、可探索营收图表与多渠道分析。`

Deliver `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, and `prompt.md` in one static item folder, with no `package.json` or build step. The README must document the finished interactions, data ranges, accessibility, responsive behavior, local running, and demo limits. `preview.webp` must be produced by the preview-capture workflow at 1440×900; do not fabricate or manually crop it.

## Visual system

- Use warm paper `#f4f1ea`, deeper paper `#ebe6dc`, panels `#fbfaf6`, ink `#20211d`, muted text `#606259`, soft text `#696b63`, hairlines `#dcd8ce` and `#c9c4b8`, cobalt `#284dff`, and cobalt-soft `#e8ecff`.
- Use the local display serif stack `"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif`; the local sans stack `"Helvetica Neue", Helvetica, Arial, sans-serif`; and the local monospace stack `"SFMono-Regular", Consolas, "Liberation Mono", monospace`. Do not fetch fonts.
- Use a 1440px maximum shell with 48px desktop gutters, hairline borders, approximately 10px small and 16px panel radii, very restrained shadow, generous spacing, and tabular numerals.
- Keep cobalt as the single chromatic accent. The current revenue series is solid cobalt; the previous series is dashed gray. Use a subtle cobalt-to-transparent area fill.
- Create the M-line brand mark, metric icons, sparklines, chart, and all other artwork with inline SVG or CSS. Use no third-party assets, packages, fonts, images, scripts, trackers, or network services.

## Page structure and content

1. **Header.** Use the original inline M-line SVG mark, serif `monogram` wordmark, monospaced `studio index` division, and section links Overview (`aria-current="location"`), Channels, and Activity. Show the fixed status `Data through Dec 30, 2026` on larger screens.
2. **Hero.** Use the eyebrow `Independent design practice` / `Growth report`, the exact headline `A quieter kind` / `of growth.` with `growth.` italic cobalt, and the copy `Revenue, relationships, and the work behind them. A clear view of Monogram’s studio momentum.` Add a period card labelled `Reporting period`, state `Closed`, three buttons `30D`, `90D`, and `12M`, and the active date caption. The initial range is 30D.
3. **Metric overview.** Render four cards in this order: Total revenue, Profit margin, Active partners, and Qualified leads. Each shows an animated value, a signed trend badge, `vs previous period`, and an inline ten-bar sparkline. Initial values are `$48,260`, `64.8%`, `18`, and `32`; initial trends are `+17.0%`, `+3.6 pts`, `+3`, and `+6`.
4. **Revenue panel.** Label it `01 / Revenue` with the heading `Work that adds up.` Show the period total and interval count, a Current period / Previous period legend, the interactive SVG chart, the contextual chart note, and the hint `Hover, tap, or use arrow keys`. The initial rendered summary is `$48,260` and `across 5 weeks`; JavaScript must replace any stale static fallback text on load.
5. **Activity panel.** Label it `02 / Activity` with the heading `In motion.` Render an ordered list of four events, an `04` count badge, and a `Studio pulse` note.
6. **Channels panel.** Label it `03 / Channels` with the heading `Where the work comes from.` Use a real table with columns Channel, Revenue, Pipeline, Conversion, and a screen-reader-only Trend heading. Each row includes the channel name, its fixed descriptor, revenue, open pipeline, conversion pill, and signed trend.
7. **Studio note.** Use the dark editorial panel heading `Small roster.` / `Long relationships.`, a range-specific insight, the referral revenue share, and the footnote `Built for founders who prefer signal over noise.`
8. **Footer and status.** Show `Monogram Studio · Fictional demonstration data` and `Local-first / No tracking`. Include an atomic polite live region for dashboard/chart announcements and a noscript notice explaining that local JavaScript displays the fictional metrics and interactive chart.

## Deterministic local data

Use exactly three datasets. Chart values and previous-period values are expressed in thousands of USD; convert them to whole-dollar USD for tooltips and announcements. Channel revenues must sum to the selected period's total revenue.

### Shared channel descriptors

| Channel | Descriptor |
| --- | --- |
| Referral | Founder introductions |
| Editorial | Journals & publications |
| Partner | Studio collaborations |
| Outbound | Considered outreach |

### 30D — November 2026

- Caption: `Nov 1–30, 2026`; interval noun: `weeks`.
- Total revenue: `$48,260`; margin: `64.8%`; partners: `18`; leads: `32`.
- Trends: revenue `+17.0%`, margin `+3.6 pts`, partners `+3`, leads `+6`.
- Chart labels: `Nov 1`, `Nov 8`, `Nov 15`, `Nov 22`, `Nov 30`.
- Current values: `[7.8, 9.4, 9.8, 10.2, 11.06]`; previous values: `[6.9, 7.6, 8.1, 8.7, 9.94]`.
- Channels: Referral `$20,480` revenue / `$68,000` pipeline / `31.2%` conversion / `+18.4%`; Editorial `$12,640` / `$42,000` / `24.8%` / `+12.1%`; Partner `$9,680` / `$38,000` / `28.4%` / `+26.8%`; Outbound `$5,460` / `$26,000` / `16.9%` / `−4.2%`.
- Activities, in order: Aster & Vale — Brand system approved — `$12,000 booked` — `2h`; Lowland Press — Annual retainer renewed — `12-month agreement` — `1d`; Goodmeasure — Proposal accepted — `$8,400 engagement` — `2d`; Stillform — Discovery completed — `Q1 pipeline` — `4d`.
- Referral share: `42%`.
- Insight: `Referral work is doing the heavy lifting this month, while editorial introductions are opening better-fit conversations.`
- Studio pulse: `Three new conversations and one renewal this month.`
- Chart note: `Steady growth, with a strong final week.`

### 90D — October–December 2026

- Caption: `Oct 3–Dec 30, 2026`; interval noun: `weeks`.
- Total revenue: `$132,840`; margin: `66.1%`; partners: `22`; leads: `79`.
- Trends: revenue `+15.6%`, margin `+4.2 pts`, partners `+5`, leads `+14`.
- Chart labels: `Oct 3`, `Oct 10`, `Oct 17`, `Oct 24`, `Oct 31`, `Nov 7`, `Nov 14`, `Nov 21`, `Nov 28`, `Dec 5`, `Dec 12`, `Dec 19`, `Dec 26`.
- Current values: `[6.4, 7, 7.6, 8.2, 8.8, 9.4, 10, 10.6, 11.2, 12, 12.8, 13.6, 15.24]`; previous values: `[6.4, 6.8, 7.2, 7.6, 8, 8.4, 8.8, 9.2, 9.6, 10, 10.4, 10.8, 11.7]`.
- Channels: Referral `$54,240` / `$182,000` / `33.0%` / `+21.2%`; Editorial `$33,760` / `$114,000` / `26.2%` / `+9.7%`; Partner `$28,960` / `$98,000` / `29.8%` / `+24.6%`; Outbound `$15,880` / `$62,000` / `17.4%` / `+2.8%`.
- Activities, in order: Fablework — Identity program launched — `$18,500 phase one` — `Dec 28`; Common Day — Retainer expanded — `+$3,200 / month` — `Dec 19`; Aster & Vale — Packaging direction approved — `$12,000 booked` — `Dec 11`; Northline — New partnership opened — `Shared prospect list` — `Nov 30`.
- Referral share: `41%`.
- Insight: `Partner collaborations are becoming a reliable second engine, with stronger proposals and less time spent chasing cold leads.`
- Studio pulse: `Four active collaborations and two expanded retainers this quarter.`
- Chart note: `Momentum built every week, ending with the strongest period.`

### 12M — January–December 2026

- Caption: `Jan 1–Dec 30, 2026`; interval noun: `months`.
- Total revenue: `$466,400`; margin: `67.4%`; partners: `26`; leads: `184`.
- Trends: revenue `+18.9%`, margin `+5.1 pts`, partners `+9`, leads `+41`.
- Chart labels: `Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`.
- Current values: `[24.5, 26.2, 29.8, 31.4, 34.6, 36.8, 35.2, 41.6, 44.8, 47.2, 52.6, 61.7]`; previous values: `[26.5, 28, 29.4, 30.6, 31.8, 32.5, 33.2, 34.1, 35, 36.4, 37.2, 37.4]`.
- Channels: Referral `$191,200` / `$620,000` / `34.1%` / `+23.8%`; Editorial `$128,600` / `$410,000` / `27.4%` / `+11.5%`; Partner `$101,800` / `$350,000` / `31.2%` / `+28.1%`; Outbound `$44,800` / `$220,000` / `18.6%` / `+6.4%`.
- Activities, in order: Lowland Press — Annual retainer renewed — `12-month agreement` — `Dec 22`; Goodmeasure — Second engagement signed — `$16,200 program` — `Dec 11`; Stillform — Studio partnership formed — `Joint winter series` — `Nov 26`; Fablework — Identity program launched — `$18,500 phase one` — `Nov 08`.
- Referral share: `41%`.
- Insight: `A year of careful positioning compounded: referral now leads the mix, and the studio can be more selective about new work.`
- Studio pulse: `Nine new partners joined the roster over the year.`
- Chart note: `A calm, compounding year with a decisive second-half lift.`

### Sparkline data

Each metric sparkline contains exactly ten bars. Use these arrays in revenue, margin, partners, leads order:

- 30D: `[28,36,31,48,43,58,52,71,66,92]`, `[42,45,43,51,49,57,55,63,68,74]`, `[30,30,38,38,46,46,54,62,70,78]`, `[22,31,27,42,38,51,47,63,58,76]`.
- 90D: `[24,32,29,41,38,52,48,63,59,84]`, `[40,44,42,48,51,54,58,62,66,71]`, `[25,31,37,37,44,50,56,62,69,81]`, `[20,28,25,39,35,48,44,57,66,88]`.
- 12M: `[22,28,26,38,43,48,45,59,64,72,81,96]`, `[38,41,44,43,49,52,55,58,61,65,69,76]`, `[18,24,29,34,39,44,49,55,61,68,76,88]`, `[16,23,29,34,31,43,49,55,63,70,79,94]`. For 12M, render only the first ten values because the component has ten bars.

## Revenue chart implementation

- Render a responsive inline SVG whose `viewBox` matches the measured chart stage. Use a `ResizeObserver`, with a window-resize fallback.
- Use five horizontal gridlines and a "nice" y-axis maximum. Label only five x positions: first, quarter, middle, three-quarter, and last. Use `$0` at the baseline and compact `$k` formatting above it.
- Draw smooth cubic paths for the current and previous series, a current-period area closed to the baseline, and a small outlined dot at every current data point.
- Use padding of left 48px, right 14px, top 18px, bottom 35px; below a 420px stage width use left 40px and right 10px.
- On initial load, morph from zero to the 30D values over 900ms, accompanied by a 900ms line draw and area fade.
- On a range change, resample the currently displayed arrays to the new point count and morph current and previous paths over 720ms. Selecting the already-active range is a no-op.
- Animate metric counters from their currently displayed values over 760ms, channel revenue/pipeline over 680ms, and sparkline bar heights with a 600ms CSS transition. Activity rows enter over 500ms with a 55ms stagger. Use cubic easing for JavaScript animation.
- Format USD with `Intl.NumberFormat("en-US")`, no cents; render margin with one decimal and the other metric values as integers.

## Dashboard and chart interactions

- Selecting `30D`, `90D`, or `12M` updates `aria-pressed`, the caption, total, interval count, chart title/description/note, all metrics and trends, sparklines, channel values, activity list/count, studio pulse, insight, and referral share.
- Announce a completed range change in the polite live region as `Showing <label>. Total revenue <USD>. <chartNote>`.
- Pointer movement over the plot selects the nearest point; ignore pointer-move events from touch. Pointer leave hides the tooltip unless the chart still has focus. Tapping or pressing on the plot selects and announces the nearest point, and non-mouse interaction focuses the chart without scrolling.
- Focusing the chart shows the latest point; blurring hides the tooltip.
- The chart stage is one keyboard stop with `role="group"`, label `Interactive revenue chart`, `aria-describedby="chart-help"`, and `aria-keyshortcuts="ArrowLeft ArrowRight Home End"`.
- `Left Arrow` and `Right Arrow` move one point and clamp at the endpoints; `Home` and `End` jump to the first/latest point; arrow keys prevent page scrolling. `Enter` or `Space` announces the current point. `Escape` hides the tooltip.
- The tooltip shows `Week of <label>` for weekly data or the month label directly, exact USD revenue, and a signed one-decimal percentage versus the previous period. Clamp it horizontally inside the stage and place it below the point when the point is near the top.
- Show a cobalt active guide and active dot for the selected point. Announce chart points as `<label>: <USD>, up/down <percent> percent from the previous period.`

## Responsive behavior

- **Above 940px:** four metric columns; two-column dashboard with revenue left/activity right and channels left/studio note right.
- **At 1180px and below:** 32px shell gutters, a 300px dashboard side rail, 24px panel padding, tighter channel column widths, and hidden `vs previous period` context.
- **At 940px and below:** hide the header data-through status, use two metric columns and a one-column dashboard, render activity in two columns, restore `vs previous period` context, and reduce the hero period card to 270px.
- **At 700px and below:** 22px shell gutters, hide the `studio index` division, stack the hero and full-width period card, set the chart height to 270px, hide pipeline and conversion table columns, use channel/revenue/trend widths of 56%/25%/19%, hide trend context again, and stack the footer.
- **At 480px and below:** 17px shell gutters, compact header/metric typography, 245px chart height, one-column activity, and tighter panels.
- No layout may cause page-level horizontal overflow at 1440, 768, or 390px.

## Accessibility and reduced motion

- Use semantic landmarks, a skip link, ordered headings, real section links, visible focus styles, a captioned data table with scoped headers, and a screen-reader-only Trend heading.
- Give the SVG chart a meaningful `title` and `desc`, and expose concise keyboard help. Keep the chart stage focusable and the tooltip associated with it.
- Provide at least 44px primary controls and navigation links. Set the chart stage to `touch-action: pan-y` so horizontal exploration does not block vertical scrolling.
- Do not communicate meaning through color alone: trend badges include arrows and signed values; current/previous series use solid versus dashed line styles.
- Under `prefers-reduced-motion: reduce`, disable smooth scrolling, reduce CSS animation/transition durations to 0.01ms with zero delay and one iteration, remove chart morphing, counters, activity entry animation, sparkline transitions, and line drawing, and apply all target values immediately. If the preference changes at runtime, cancel active animation frames and rerender without animation.
- Keep the atomic polite live region available in both motion modes.

## Technical constraints and limits

- Use plain HTML, CSS, and vanilla JavaScript with inline SVG. No dependencies, package manifest, build step, external assets, network requests, analytics, cookies, local storage, backend, authentication, persistence, or import flow.
- Keep stylesheet, script, and navigation paths relative. All names, client activity, marks, icons, chart artwork, copy, and figures must be original and fictional.
- Currency is fixed to USD. Data is deterministic demonstration data, not a live reporting service.

## Acceptance criteria

- [ ] The metadata matches the exact type, slug, title, description, category, style, source, license, entry, preview, stack, model, date, and Chinese copy above.
- [ ] The page is complete and readable at 1440×900, 768×1024, and 390×844 with no horizontal overflow or console errors.
- [ ] Initial rendered state shows 30D selected, `$48,260`, `64.8%`, `18`, `32`, four activities, and `across 5 weeks`; no stale `10 weeks` fallback remains visible.
- [ ] 90D and 12M produce the exact totals, trends, 13/12 chart points, channel figures, activities, notes, pulse copy, and referral shares specified above.
- [ ] Channel revenue values sum to the selected period's total, and all values use the required USD/integer/margin formatting.
- [ ] Range changes animate metrics, chart paths, channel values, activity, and sparklines from their current state; reduced motion applies final values immediately.
- [ ] Hover, touch, and keyboard chart exploration select the correct nearest point; the tooltip shows the exact value and signed comparison and stays inside the chart.
- [ ] Arrow keys clamp at endpoints, Home/End work, Enter/Space announce, Escape hides, and focus/blur behavior is correct.
- [ ] Range and point announcements use the atomic polite live region without moving focus unexpectedly.
- [ ] The responsive breakpoints produce the specified column changes, chart heights, hidden table columns, and compact mobile layouts.
- [ ] The page makes no network request and uses no cookies, local storage, analytics, backend, or third-party assets.
- [ ] `node --check script.js` exits successfully.
- [ ] The preview is a workflow-generated 1440×900 `preview.webp`, and no shared repository file is modified by the item implementation.
