# Build Prompt — Blueprint Maritime Engineering Design System

Create one original static Vibe Kit style item named **Blueprint** for a fictional maritime engineering audience. The result is a design-language specimen, not a product landing page and not an operational engineering tool.

## Deliverables

Create `meta.json`, `README.md`, `prompt.md`, `DESIGN.md`, `tokens.json`, `index.html`, `styles.css`, and `script.js` inside the item directory. Use only HTML, CSS, vanilla JavaScript, design tokens, and original inline SVG. Do not add a package manifest, external asset, downloaded font, remote script, analytics call, or network request.

`meta.json` must identify a `styles` item with slug and style `blueprint`, an English title and description, faithful Chinese `i18n.zh` copy, the date `2026-12-30`, the stack `html`, `css`, `javascript`, the model `DeepSeek Harness:Step 5`, original source, MIT license, `index.html` entry, and `preview.webp` preview target. Use the schema path `../../../schema/template.schema.json`. Do not fabricate the preview; the repository screenshot workflow generates it.

## Visual Direction

Build a technical-drawing language from cyanotype navy, drafting cyan, paper white, and signal amber. Use a deepest navy `#031C28`, primary navy `#0B3B4D`, raised navy `#11495D`, drafting cyan `#7DE0E8`, cyan wash `#D9F2F3`, paper `#F4F7F5`, white `#FFFFFF`, ink `#062733`, slate `#526D78`, rule gray `#CAD8DB`, amber `#F5B942`, amber wash `#FFF0C8`, and coral `#F07B68`.

Pair a system grotesque with a system monospace. Use tight display headings, restrained uppercase annotations, a 4-pixel spacing base, a 12-column grid, hairline rules, square corners with an optional 2-pixel instrument radius, and hard offset elevation rather than blurred shadows. Motion is limited to short state feedback and a single drawing reveal.

## Specimen Structure

1. A hero/manifesto with an original annotated tidal-gate elevation, revision metadata, system summary, and links into the specimen.
2. A color section with four primary swatches, supporting token values, and lightweight copy-token controls.
3. A typography section showing the grotesque/monospace relationship and the full type scale.
4. A foundations section covering grid, spacing, line types, radius, elevation, and motion.
5. Component samples for primary/secondary/quiet/disabled buttons, a labeled and validated station-code input, badges, a maritime status card, and a larger annotated pump-station diagram.
6. A concise footer with local `DESIGN.md` and `tokens.json` downloads.

All content, diagrams, measurements, labels, and product names must be fictional and original. Keep the visual system coherent and disciplined; do not copy an existing design system, brand, template, or third-party specification.

## Documentation and Tokens

Write a substantive original `DESIGN.md` of at least 200 characters covering philosophy, every exact color value, typography, spacing, the 12-column grid, borders, radius, elevation, motion, accessibility, and usage guidance. Every color value in `tokens.json` must appear verbatim in `DESIGN.md`.

Write `tokens.json` as a DTCG-shaped JSON object. Every leaf must be an object with a `$value`; the color group must declare `"$type": "color"`; only standard `$type`, `$value`, `$description`, `$extensions`, and `$deprecated` keys are allowed. Include color, font, type, spacing, grid, border, radius, elevation, motion, and breakpoint groups.

`README.md` must explain positioning, specimen structure, local run commands, assets/fonts, interactions, limitations, and Build history. Record that the agent-proposed topic was selected by the maintainer via unattended batch authorization, that no third-party prompt was used, and that the final prompt was written from the completed implementation. `prompt.md` must remain standalone and contain no repository-relative links.

## Interaction and Accessibility

- Copy buttons copy the exact token shown, announce success politely, and degrade clearly when clipboard access is unavailable.
- The station-code form accepts a two-letter prefix, hyphen, and two digits such as `MT-04`; it exposes helper text, an invalid state, and a live result without sending data anywhere.
- Provide a skip link, semantic landmarks, one `h1`, ordered headings, descriptive SVG titles, persistent form labels, and a minimum 44-pixel touch target for compact controls.
- Use visible focus: amber on dark surfaces and ink on light surfaces, with a clear offset.
- Provide a visible, keyboard-accessible `Pause motion` toggle with correct `aria-pressed` state and a polite status message. It must pause the status pulse and every looping motion-track marker; reduced-motion preferences must also stop the animations.
- Respect `prefers-reduced-motion: reduce` by disabling entrance, drawing, smooth-scroll, and non-essential transition behavior.

## Acceptance Criteria

- The page is a substantive, polished style specimen at 1440, 768, and 390 pixels with no horizontal overflow.
- The hero, palette, type scale, all foundation token families, and all requested component samples are present.
- The visual language remains coherent across dark instrument grounds and light drawing sheets.
- No external asset, font, script, request, secret, personal data, or third-party design content appears.
- `node --check script.js` succeeds, `meta.json` and `tokens.json` parse as JSON, and the repository token/documentation consistency rules pass.
- `npm run build -- --slug styles/blueprint` succeeds without requiring a preview during the local partial build.
- The final README and prompt accurately describe the delivered files and interactions, and no placeholder or unfinished section remains.
