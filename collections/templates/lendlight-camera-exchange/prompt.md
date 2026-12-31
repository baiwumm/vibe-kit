# Lendlight — Camera Lending Library

## Goal

Build an original, static ecommerce template for **Lendlight**, a fictional camera-lending library serving independent filmmakers. The page should make renting a camera kit feel clear, tactile, and editorial rather than transactional or technical.

## Audience and tone

The audience is a small film crew or solo filmmaker choosing a kit for a short shoot. Use concise, confident English copy. Every brand, kit, mount, price, person, and studio detail must be fictional. Do not use real camera manufacturers, trademarks, or product names.

## Visual direction

- Warm off-white paper background with soft radial depth and crisp paper tones.
- Near-black system grotesque typography with tight editorial headlines and precise small labels.
- A restrained 12-column feeling achieved with CSS Grid, thin rules, and generous spacing.
- One signal-orange accent for selection, compatibility, and primary actions.
- Original inline SVG camera and lens illustrations with layered gradients, geometric highlights, and soft material shadows.
- Minimal corners, crisp controls, visible keyboard focus, and restrained hover motion.

## Required sections

1. **Compact masthead and hero**
   - Lendlight wordmark and small original aperture mark.
   - Navigation to the catalogue and how-it-works band.
   - A reservation trigger.
   - Headline: “Make the frame. Not the purchase.”
   - Short lending promise and two calls to action.
   - A large illustrated field-kit panel with technical captions.

2. **Filterable gear catalogue**
   - Five fictional kits spanning cinema, documentary, and lightweight use.
   - Filter controls for all kits and the three categories.
   - Each card includes an original SVG illustration, name, use case, included items, daily price, and a choose-kit action.
   - The selected kit is visually distinct.
   - Filtering updates a polite live status and preserves valid keyboard focus.

3. **Compatibility configurator**
   - Four fictional body mounts: Alder/A, Vela/V, Rook/R, and Pico/P.
   - Five fictional lenses across those mounts.
   - A radio-card body chooser and labeled lens select.
   - A visible body/lens mount comparison.
   - A compatible state showing the combined daily rate and price breakdown.
   - An incompatible state explaining the mismatch, suppressing the rate, and disabling the reservation action.
   - Choosing a catalogue kit selects its matching body and lens.
   - Manually changing body or lens updates the selected kit, price, and reservation.

4. **Reservation drawer**
   - Native `<dialog>` opened modally from the masthead or configurator.
   - Accessible name and description, close button, focus containment, Escape dismissal, backdrop dismissal, and focus return to the opener.
   - Selected kit or custom-build name, body, lens, daily rate, 1–7 day stepper, line items, subtotal, and total.
   - A local-only confirmation state with a fictional reference code.
   - No form submission, network request, payment, or personal-data collection.
   - The confirmation explains that nothing left the browser.

5. **How it works and footer**
   - Three concise steps: choose gear, confirm compatibility, collect and shoot.
   - Fictional pickup-studio details.
   - Clear demo-only disclosure.

## Technical constraints

- Deliver `index.html`, `styles.css`, and `script.js` with no dependencies or package manifest.
- Use semantic HTML, a single `<h1>`, logical heading order, labels, fieldsets, legends, buttons, and visible focus states.
- Use only relative local asset URLs.
- Do not load external fonts, images, scripts, styles, analytics, trackers, or APIs.
- Do not use `localStorage`, cookies, or any persistence layer. State may remain in memory for the current tab.
- Keep JavaScript defensive and readable. Build lookup maps for repeated gear and mount lookups, use `textContent` for dynamic copy, and avoid interleaving layout reads with style writes.
- Use CSS classes and data attributes for state instead of repeated inline style mutation.
- Prevent horizontal overflow at 1440 px, 768 px, and 390 px.
- Respect `prefers-reduced-motion` by disabling non-essential transitions and animations.
- Keep the drawer usable at 390 px with full-width layout and no off-screen controls.

## Acceptance criteria

- The page renders without console errors, failed resources, or external requests.
- All five kits are present and category filtering works with accurate counts.
- Every choose-kit action updates the body, lens, compatibility state, daily rate, and reservation summary.
- At least one deliberate mount mismatch shows a clear incompatible state and disables reservation.
- Compatible configurations calculate `body price + lens price`; the drawer subtotal calculates `daily rate × rental days`.
- The reservation dialog opens and closes with its button, Escape, and backdrop clicks.
- Keyboard focus remains inside the open modal and returns to the triggering control after close.
- Confirmation is clearly local-only and generates a fictional reference without sending data.
- Layouts at 1440 px, 768 px, and 390 px have no horizontal scrolling or clipped controls.
- Focus indicators are visible, text remains legible, and reduced-motion mode removes non-essential movement.
- The implementation contains no real brands, third-party assets, placeholders, or unfinished sections.
