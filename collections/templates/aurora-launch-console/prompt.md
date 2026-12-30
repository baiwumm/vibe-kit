# Build Aurora Launch Console

Build an original, premium static landing page for **Aurora**, a fictional collaborative climate-modeling SaaS used by research teams. The concept is a cinematic launch console: an interactive product tour with a live-feeling climate-model canvas, not a status board. Use dark polar-night styling with cyan, violet, and pale-green aurora accents, strong editorial typography, restrained glass panels, and generous spacing.

## Required scope

1. A navigation header and hero with the headline “See the climate before it shifts.” Include a concise product description, primary and secondary calls to action, fictional team proof, and three compact research metrics with count-up animation.
2. An interactive model console in the hero. Use Canvas 2D for an original polar projection with animated aurora ribbons, sea ice, heat or carbon cells, ocean streamlines, simplified land silhouettes, and a graticule. Do not use external images or map libraries.
3. Three model controls:
   - Scenario: Baseline, +1.5°C pathway, +2.5°C pathway.
   - Layer: Temperature, Ocean, Carbon.
   - Projection: a 2026–2100 slider plus play/pause.
   Update the scenario label, canvas, accessible description, and metrics for surface anomaly, sea-level rise, and carbon uptake.
4. Three feature chapters titled Compose, Run, and Interpret. Use distinct original product visuals: a connected Earth-system graph, a parallel ensemble grid, and an insight chart with a researcher comment. Explain the value in concise, credible copy.
5. Pricing for Fieldwork, Lab, and Observatory. Lab is the featured plan. Include a monthly/annual toggle that changes Lab from $49 to $39 per seat/month and updates the billing note. Make clear that the pricing is for a fictional demo.
6. A final request CTA with a research-email form. Selecting a pricing plan should populate the form. Validate locally, show an honest confirmation state, and offer a reset. Do not send, store, or share data.
7. A footer with working in-page navigation and a fictional-product disclosure.

## Technical constraints

- Use static HTML, CSS, and vanilla JavaScript only.
- No dependencies, package files, external assets, external fonts, analytics, API keys, or network requests.
- Keep all assets inline or relative. Use an original data-URI SVG favicon if desired.
- Use semantic HTML, visible focus styles, a skip link, real anchor targets, labeled controls, `aria-pressed` for toggles, and a polite live region for model changes.
- Provide descriptive canvas fallback text and update its accessible label when the scenario, layer, or year changes.
- Support `prefers-reduced-motion`: disable automatic canvas motion and smooth scrolling, show all scroll-reveal content immediately, and replace the play toggle with a clearly labeled discrete-step action that advances the projection or restarts it at 2100.
- Pause canvas rendering when the page is hidden or the canvas is off-screen.
- Responsive layouts must work at 1440, 768, and 390 without horizontal overflow.
- All copy, brands, icons, visuals, and sample climate data must be original and fictional. Clearly state that the values are illustrative and not forecasts.

## Deliverables

Create `index.html`, `styles.css`, `script.js`, `meta.json`, `README.md`, and `prompt.md` in the item folder. The metadata must identify the item as an original MIT template named `aurora-launch-console`, category `saas`, style `aurora`, entry `index.html`, preview `preview.webp`, and initial model `DeepSeek Harness:Step 5`. The README should document interactions, responsive behavior, accessibility, local running, and demo limitations. The root workflow generates `preview.webp`; do not fabricate or manually crop it.

## Acceptance criteria

- The page is visually complete and readable at 1440, 768, and 390.
- Every visible control works with pointer and keyboard.
- Scenario, layer, timeline, and playback visibly affect the canvas and/or metrics.
- Hero metric counters animate to their final values and respect reduced-motion preferences.
- Pricing and plan-selection interactions update their relevant UI.
- The form validates locally and never makes a network request.
- Reduced-motion mode leaves all content visible and avoids automatic animation.
- JavaScript passes `node --check`.
- No shared repository files are modified by the item implementation.
