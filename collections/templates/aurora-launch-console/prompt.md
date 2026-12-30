# Build Aurora — Collaborative Climate Modeling Console

Build the finished static landing page described here for **Aurora**, a fictional collaborative climate-modeling SaaS for research teams. The concept is a cinematic launch console: an interactive product tour with a live-feeling polar model canvas, not a service-status board. Treat the copy, data, states, and behavior below as implementation requirements rather than loose inspiration.

## Required metadata and deliverables

| Field | Exact value |
| --- | --- |
| Type | `templates` |
| Slug | `aurora-launch-console` |
| Title | `Aurora — Collaborative Climate Modeling Console` |
| Description | `A cinematic launch console for Aurora, a fictional collaborative climate-modeling SaaS, with an interactive polar model canvas, three product chapters, and research-team pricing.` |
| Category | `saas` |
| Style | `aurora` |
| Source | `original` |
| License | MIT |
| Entry | `index.html` |
| Preview | `preview.webp` |
| Stack | `html`, `css`, `javascript`, `canvas` |
| Initial model | `DeepSeek Harness:Step 5` |
| Created | `2026-12-30` |

Include the Chinese catalog metadata exactly: title `Aurora 协作式气候建模控制台`; description `虚构协作式气候建模 SaaS 的电影感发布页：可交互极地模型画布、三个产品章节、研究团队定价与本地演示邀请表单。`

Deliver `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, and `prompt.md` in one static item folder, with no `package.json` or build step. The README must document the finished interactions, accessibility, responsive behavior, local serving, and demo limitations. `preview.webp` must be produced by the preview-capture workflow at 1440×900; do not fabricate or manually crop it.

## Visual system

- Use a dark polar-night palette: page `#05070f`, surfaces `#080c18`, `#0c1222`, and `#111a2d`, primary text `#f4f7ff`, muted text `#9aa7c5`, cyan `#74e7ff`, violet `#a78bfa`, mint `#7cf5cf`, coral `#ff9d7a`, and hairlines around `rgb(174 193 255 / 14%)`.
- Use the local sans stack `"Avenir Next", "Segoe UI", Helvetica, Arial, sans-serif` and the local monospace stack `"Cascadia Code", "SFMono-Regular", Consolas, "Liberation Mono", monospace`. Do not fetch fonts.
- Use a 1280px maximum content shell, generous section spacing, approximately 20px console radii, restrained translucent panels, soft aurora radial glows, and a subtle 88px background grid.
- Make the primary action a cyan-violet gradient using approximately `#8b7cf6 → #7c8df4 → #62d7ef`.
- Create all branding and artwork inline. The favicon must be an original data-URI SVG. Use no third-party images, fonts, icon libraries, map libraries, scripts, trackers, or network services.

## Page structure and content

1. **Fixed header.** Use an original circular aurora-line SVG mark and the lowercase `aurora.` wordmark. Desktop navigation links to `#console`, `#chapters`, and `#pricing`; include the status text `Sample ensemble online` and an `Open demo` link to `#console`. At the mobile breakpoint, replace desktop navigation with an accessible menu button and a numbered panel containing Console, Chapters, Pricing, and Request a seat.
2. **Hero.** Use a minimum `100svh` composition with the eyebrow `Collaborative climate intelligence`, the exact headline `See the climate` / `before it shifts.` with the second line gradient-filled, and the lede `Aurora gives research teams one shared workspace to assemble, run, and compare Earth-system models — from the first hypothesis to defensible insight.` Add `Enter the workspace` and `Explore the model` links, fictional initials-based team proof, and the three metrics `14× faster scenario loops`, `160+ coupled variables`, and `4 Earth systems`. Include a `Scroll to explore` link to the chapters.
3. **Hero model console.** Title it `Arctic amplification`, show `Model ready`, and place the interactive canvas beside the hero copy on desktop. Include `Interactive model canvas`, `Polar view / 78°N`, `42°W` and `18°E` coordinates, a Cooler-to-Warmer legend, the active scenario and year, and the play control. Below it show scenario, layer, projection, and metric controls plus the caption `One canvas. Every Earth system.` and `Try the controls`.
4. **Chapters.** Introduce the section with `Inside the workspace`, the heading `From first question` / `to shared certainty.`, and a concise introduction. Render three alternating chapters:
   - **Compose:** `Build a model that thinks in systems.` Explain coupled modules and list `Drag-and-drop model graph`, `Automatic unit and boundary checks`, and `Reproducible by default`. The illustrative model graph connects Atmosphere (64 variables), Ocean (48), Land ice (22), and Carbon cycle (26) around an `Earth system` / `model v4.2` hub; show `160 coupled variables`, `Saved just now`, and `All checks passed`.
   - **Run:** `Parallel by default. Comparable by design.` Explain ensembles and list `Twelve-run parallel ensembles`, `Live divergence and uncertainty views`, and `Versioned inputs and outputs`. The illustrative board is `Ensemble 08`, marked `Running`, with 12 parallel runs, a 4.2 h compute budget, 0.08 mean divergence, 12 numbered heat/status cells, 76% progress, `Auto-scaling compute`, and `Est. finish 18:40`.
   - **Interpret:** `Make every insight easy to defend.` Explain run-anchored discussion and list `Comments anchored to runs`, `Shared assumptions and uncertainty`, and `One-click evidence exports`. The illustrative insight view is pinned to run 07 and contains a September sea-ice extent chart for 1980–2100 in million km², solid and dashed series, a 1980/2040/2100 axis, Mina Sato's comment about the 2040 divergence and revised cloud module, `3 teammates in this insight`, and a non-functional `Export evidence` label.
   These chapter visuals are explanatory illustrations, not editors, run managers, or export tools.
5. **Pricing.** Use the eyebrow `Research seats` and heading `Start small.` / `Scale the question.` Include Monthly and Annual controls with an Annual `−20%` badge:
   - **Fieldwork:** `$0 forever`, note `No card. No clock.`, action `Explore the sample`, and features `2 active model graphs`, `5 GB sample datasets`, `Community notebooks`, `Public evidence exports`.
   - **Lab:** featured `Most popular` plan, `$49` per seat/month monthly or `$39` annual, note `billed monthly` or `per seat / mo, billed annually`, action `Choose Lab`, and features `Unlimited scenarios`, `12 parallel ensemble runs`, `Shared annotations and history`, `Versioned private datasets`, `Priority research support`.
   - **Observatory:** `Custom`, note `scoped to your research program`, action `Talk to the lab`, and features `Dedicated compute capacity`, `SSO and granular permissions`, `Private or on-prem deployment`, `Consortium workspaces`, `Dedicated research success`.
   Show `Demo pricing for a fictional product. No payment is collected.` Plan links must select that plan in the request form and scroll to it; the default plan is Lab.
6. **Request CTA.** Use `Bring your team` / `to the same model.` and supporting copy about a sample research seat. The form is `novalidate`, has a required email input, hidden selected plan, inline `role="alert"` error, and the note `Local demo only. Nothing is sent, stored, or shared.` Empty submission shows `Enter your research email to continue.`; an invalid address shows `Enter a complete email address, such as you@institute.example.` A valid local address replaces the fields with a focused `role="status"` confirmation headed `Sample request ready.`, echoes the selected plan and email, and states that no request was made and nothing was stored. `Try another email` resets the form, preserves the selected plan, and focuses the email field.
7. **Footer.** Include the brand and fictional-product disclosure, Product links (Model console, Chapters, Pricing), Explore links (Compose, Run, Interpret), Start links (Request a seat, Model notes, Back to top), and `© 2026 Aurora. A fictional product created for this template.`

## Interactive polar model

Use a Canvas 2D rendering with a deterministic seed of `4317`. Draw an original approximate azimuthal polar projection covering 34–90°N, five simplified land polygons, graticule rings at 45°, 60°, 75°, and 88°N, 12 radial spokes, an irregular ice cap with seven cracks, seven dashed wind streamlines, 46 heat cells, and three slowly drifting aurora ribbons. Scale for device pixel ratio up to 2 and redraw through a `ResizeObserver`, with a window-resize fallback.

Provide these scenarios:

| Scenario | Display label | End temperature anomaly | End sea-level rise | End carbon uptake | End ice radius factor | Severity |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `baseline` | Baseline | 1.72°C | 24 cm | 86% | 0.56 | 0 |
| `moderate` | +1.5°C pathway | 2.4°C | 38 cm | 69% | 0.38 | 0.22 |
| `high` | +2.5°C pathway | 3.9°C | 61 cm | 51% | 0.20 | 0.48 |

Provide layer buttons for Temperature, Ocean, and Carbon. Their note labels are `Temperature layer`, `Ocean heat layer`, and `Carbon flux layer`; switching layers changes the palette/data emphasis while preserving scenario and year.

The projection slider has `min="2026"`, `max="2100"`, `step="1"`, and initial value `2026`. Keep a normalized timeline state `t` in the range 0–1; the displayed year is `Math.round(2026 + t * 74)`, and manual slider input maps back with `t = (sliderValue - 2026) / 74`. Let `p = easeInOut(t)`. Calculate:

- Surface anomaly: `1.24 + (scenario.endTemp - 1.24) * p` °C, displayed with one decimal and a leading `+`. This means the initial JavaScript-rendered value is `+1.2°C`, even if the static HTML fallback says `+0.0`.
- Sea-level rise: `scenario.endSea * t ** 1.18` cm, rounded for display.
- Carbon uptake: `100 - (100 - scenario.endCarbon) * p` %, rounded for display.
- Ice radius: base radius multiplied by `0.62 + (scenario.iceEnd - 0.62) * p`.

Update the canvas, scenario label, year label, slider output, all three metrics, the layer note, the canvas accessible label, and the slider `aria-valuetext` together. The persistent note must read `Illustrative ensemble · <layer label> · Sample data, not a forecast`. Announce scenario, layer, and slider changes through a polite live region.

Normal playback advances `t` by `0.042 × deltaSeconds`, takes about 23.8 seconds to cross the full range, and pauses at 2100. Pressing play at 2100 restarts at 2026. Moving the slider manually stops playback. Pause canvas rendering when the canvas is off-screen or the document is hidden.

Hero counters animate from zero to `14×`, `160+`, and `4` over 1250ms with cubic easing when at least 40% visible; reduced-motion users receive the final values immediately.

## Responsive behavior

- **Above 900px:** two-column hero, alternating chapter rows, three-column pricing, desktop header navigation.
- **At 1120px and below:** tighten the shell and hide the header ensemble-status label.
- **At 900px and below:** use 48px shell gutters and a 72px header; hide desktop navigation and the header CTA, show the mobile menu, stack hero/chapter/headings/request layouts, and make pricing one column.
- **At 640px and below:** use 40px shell gutters, increase hero top padding, compact the console controls, give the canvas a 4:3 ratio with a 250px minimum, reduce section spacing, tighten the model/ensemble visuals, retain a four-column ensemble grid while hiding cell status labels, and stack the request card.
- **At 380px and below:** stack hero actions and use a two-column footer.
- No layout may cause page-level horizontal overflow at 1440, 768, or 390px.

## Accessibility and motion

- Use semantic landmarks, a skip link, real anchors, visible focus styles, labeled control groups, `aria-pressed` toggle states, and descriptive inline SVG/canvas alternatives.
- Give the canvas `role="img"`, useful fallback text, and an accessible label that reflects the current scenario, layer, and year.
- Make the mobile menu expose `aria-expanded`, `aria-controls`, and an accurate open/close label. Escape closes it and returns focus to the toggle; choosing a link closes it; crossing to at least 901px closes it.
- Add a scrolled header state after 18px of scrolling.
- Reveal sections with an 800ms fade/24px rise only after JavaScript adds a motion-ready class. Observe at 0.08 visibility with a 48px bottom margin; default to visible content if observers are unavailable.
- Under `prefers-reduced-motion: reduce`, disable smooth scrolling, automatic aurora motion, transitions, hover transforms, and reveal hiding. Replace normal playback with a clearly labeled discrete-step control without `aria-pressed`; each activation advances `t` by `0.12` (about nine displayed years) or restarts at 2026 from 2100. Announce that automatic motion is disabled.

## Technical constraints

- Use plain HTML, CSS, and vanilla JavaScript with a Canvas 2D context. No dependencies, package manifest, external assets, external fonts, analytics, cookies, local storage, API keys, or network requests.
- Keep stylesheet, script, and internal navigation paths relative. All names, brands, icons, land shapes, SVG product visuals, copy, and climate data must be original and fictional.
- Clearly label climate values as illustrative sample data, not scientific forecasts. The request form is client-only and must never transmit or persist its input.

## Acceptance criteria

- [ ] The metadata matches the exact type, slug, title, description, category, style, source, license, entry, preview, stack, model, date, and Chinese copy above.
- [ ] The page is complete and readable at 1440×900, 768×1024, and 390×844 with no horizontal overflow or console errors.
- [ ] The hero counters reach the required values and respect reduced motion.
- [ ] All three scenarios, all three layers, the full 2026–2100 slider, and playback update the canvas, labels, accessible state, and metrics consistently.
- [ ] At 2100, normal playback pauses and the next play restarts at 2026; manual scrubbing pauses playback.
- [ ] Reduced-motion playback advances in discrete steps and never runs an automatic animation loop.
- [ ] Pricing changes Lab from `$49` monthly to `$39` annual and updates the billing note; every plan link preselects the correct form plan.
- [ ] Empty and malformed emails show the exact inline errors; a valid email shows the honest local confirmation and reset works without network activity.
- [ ] The mobile menu, Escape focus return, header scroll state, anchor navigation, focus indicators, and live announcements work by keyboard and pointer.
- [ ] Chapter diagrams remain explanatory illustrations; no fake editor, run, comment, payment, or export action is presented as functional.
- [ ] `node --check script.js` exits successfully.
- [ ] The preview is a workflow-generated 1440×900 `preview.webp`, and no shared repository file is modified by the item implementation.
