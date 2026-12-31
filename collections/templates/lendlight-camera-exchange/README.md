# Lendlight — Camera Lending Library

## Positioning

Lendlight is a fictional camera-lending library for independent filmmakers who need reliable glass for a weekend shoot without buying a kit. The template treats gear rental like a small editorial catalogue: warm paper, precise rules, generous typography, original camera illustrations, and one signal-orange accent.

It is intended as a complete static storefront concept for a small rental service, a portfolio-ready ecommerce demo, or a starting point for a local-only booking experience.

## Structure and interactions

- **Masthead and hero:** a compact brand bar, lending promise, primary calls to action, and a code-drawn field-camera illustration.
- **Gear catalogue:** five fictional kits with category filters for all, cinema, documentary, and lightweight work. Choosing a kit updates the configurator, daily rate, and reservation summary.
- **Compatibility configurator:** four fictional body mounts and five lenses. Matching mounts produce a combined daily rate and enable reservation; mismatches show a clear unavailable state.
- **Reservation drawer:** a native modal `<dialog>` with a 1–7 day stepper, line-item subtotal, local-only confirmation, Escape/backdrop dismissal, and explicit focus return.
- **How it works and footer:** a concise three-step lending flow plus fictional studio details and a demo disclosure.

The drawer uses a native modal `<dialog>` with an explicit Tab/Shift+Tab wrap guard for consistent keyboard containment. The close button, Escape key, and backdrop pointer interaction all close it, and focus returns to the element that opened it.

## Local run

No package installation or build step is required. From this folder, run:

```sh
python -m http.server 8080
```

Then open `http://localhost:8080/`. The page can also be opened directly in a modern browser because all assets are local and no module requests are used.

For repository integration, the item is a static template with `index.html` as its entry. The repository build copies the HTML, CSS, and JavaScript into the generated demo path using relative asset URLs.

## Assets and fonts

- All camera, lens, and brand-mark illustrations are original inline SVG drawn for this item.
- Material depth comes from SVG gradients, geometric highlights, and soft CSS shadows; no raster images are used in the demo.
- Typography uses the visitor's system grotesque stack. No external fonts, icon sets, scripts, analytics, or network requests are included.
- All product names, kit descriptions, mounts, prices, and studio details are fictional.

## Limitations

- Reservations exist only in memory for the current tab. Reloading clears the selection and confirmation.
- There is no availability calendar, account system, payment processing, identity verification, or backend.
- Compatibility is intentionally limited to the four fictional mounts defined in `script.js`; it is not a model of real camera systems.
- The interface is an English-language product demo. Chinese localization is provided only in `meta.json` for the repository gallery card.

## License

Original implementation released under MIT. See the repository root license for the full text.

## Build history

- 2026-12-30: Original Lendlight implementation created with HTML, CSS, JavaScript, and inline SVG. Topic proposed by the agent and selected by the maintainer via unattended batch authorization. The brief was written from the selected concept, and `prompt.md` was calibrated against the finished implementation.
- 2026-12-30: Maintainer accepted the final build; the standalone prompt and generated preview were rechecked against the delivered template.
