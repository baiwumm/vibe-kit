# Prompt: Monogram Growth Dashboard

Build an original, dependency-free static dashboard for **Monogram**, a fictional independent design studio. The page is aimed at founders who want a calm, legible view of studio growth rather than a dense operations console.

## Goals

- Present revenue health, acquisition channels, and recent client activity at a glance.
- Make metric exploration feel clear and tactile without turning the page into a task manager.
- Keep every asset local and every interaction usable without a backend.

## Visual direction

- Use a warm off-white background, charcoal text, hairline borders, and one cobalt accent.
- Pair an editorial serif display face from the system font stack with crisp sans-serif body copy and monospaced data labels.
- Favor generous spacing, restrained rounding, tabular numerals, and quiet hierarchy over shadows, gradients, or decorative clutter.
- Use only inline SVG for the brand mark, icons, sparklines, and revenue visualization. Do not load external fonts, images, scripts, or styles.

## Page structure

1. **Header:** original Monogram wordmark, section navigation, and a fixed fictional data-through date.
2. **Hero:** editorial headline, short studio-focused introduction, and a three-option reporting-period control.
3. **Metric overview:** total revenue, profit margin, active partners, and qualified leads, each with a signed comparison and small animated sparkline.
4. **Revenue panel:** a large SVG line and area chart comparing the selected period with the previous period. Include a compact total, legend, contextual note, and exploration hint.
5. **Activity rail:** four recent fictional client events with brand, action, commercial detail, and relative time or date.
6. **Channel table:** referral, editorial, partner, and outbound acquisition with revenue, pipeline, conversion, and trend.
7. **Studio note:** a dark editorial panel with a short insight and the share of revenue from referral work.
8. **Footer:** clearly label the data as fictional and the demo as local-first with no tracking.

## Data and interactions

- Provide three complete local datasets: **30 days** (November 2026), **90 days** (October–December 2026), and **12 months** (January–December 2026).
- Keep chart totals, metric totals, channel totals, labels, activity, and insight copy internally consistent.
- Animate counters from their current values when the reporting period changes.
- Morph the SVG revenue and comparison paths smoothly between datasets; resample intermediate arrays when point counts differ.
- Let pointer movement inspect the nearest chart point, and let touch tap inspect a point.
- Make the chart a single keyboard stop: `Left Arrow` and `Right Arrow` move between points, `Home` and `End` jump to the endpoints, `Enter` or `Space` announces the active point, and `Escape` hides the tooltip.
- Show a tooltip with the interval label, exact revenue, and percentage change from the previous period.
- Update channel values, activity, studio pulse, and insight copy with the selected period.
- Announce reporting-period changes through a polite live region.

## Responsive and accessible behavior

- Support 1440, 768, and 390 pixel layouts without page-level horizontal overflow.
- Stack major panels on narrow screens, reduce metrics to a two-column grid, and simplify the channel table by hiding secondary columns on small screens.
- Preserve semantic headings, landmarks, table headers, focus order, and a skip link.
- Provide visible focus states and at least 44 pixel primary controls.
- Honor `prefers-reduced-motion: reduce` by removing chart morphs, counters, entry animations, and smooth scrolling.
- Ensure information is not communicated by colour alone.

## Technical constraints

- Deliver `index.html`, `styles.css`, and `script.js` as plain HTML, CSS, and JavaScript.
- Use no dependencies, package manifest, build step, external assets, network requests, analytics, cookies, or local storage.
- Use deterministic fictional data and original copy only.
- Keep all paths relative so the folder can be served as a static item.

## Acceptance criteria

- The page renders cleanly at 1440×900, 768×1024, and 390×844.
- All three period controls update the full dashboard and preserve accurate totals.
- The chart works with hover, touch, and keyboard, and its tooltip remains inside the chart area.
- Reduced-motion users receive immediate data changes without animation.
- No external request is made and no shared repository file needs modification.
- `node --check script.js` exits successfully.
