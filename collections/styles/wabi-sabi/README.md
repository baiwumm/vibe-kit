# Wabi-Sabi — Quiet Material System

Wabi-Sabi is an original static design language for fictional slow hospitality
tools: tea rooms, guestbooks, reservation desks, and ritual planners. It turns
rice paper, ash, clay, moss, and sumi ink into a practical interface vocabulary
without imitating an existing product, brand, or third-party style guide.

## Positioning

The system favors literary typography, honest material texture, asymmetric
composition, and generous negative space over gloss, decoration, or visual
urgency. It is intended for calm, content-led experiences where a person needs
to read, choose, and linger. It is not optimized for dense dashboards or urgent
alert streams.

The demo is a style specimen rather than a product landing page. Its copy is
original, its material study is drawn with CSS and inline SVG, and all demo
state stays in the current browser tab.

## Specimen structure

- **Hero and manifesto** — an asymmetric editorial introduction beside an
  original clay vessel, ash stone, and moss sprig material study.
- **Palette** — five primary material colors and six supporting tones, each
  copyable as an exact hex value.
- **Typography** — the installed serif, humanist sans, and monospaced label
  stacks shown as a working scale from hero to detail.
- **Working materials** — spacing, organic radius, paper texture, shallow
  elevation, and patient motion values with live examples.
- **Component folio** — buttons, a labelled text field with local-only feedback,
  a quote, a tea-ritual card with a selection state, and a dismissible notice.

The specimen includes lightweight copy-to-clipboard feedback, a steam
pause/resume control, and reduced-motion handling. No data is persisted or sent.

## Run locally

The item has no build step and no package dependencies. From the repository
root, serve the folder with any static server, for example:

```sh
python -m http.server 8080 --directory collections/styles/wabi-sabi
```

Then open `http://localhost:8080/`. To exercise the repository build and gallery
integration, use:

```sh
npm run build -- --slug styles/wabi-sabi
```

The generated 1440×900 `preview.webp` is produced by the repository screenshot
pipeline from the final demo; it is not a hand-drawn substitute.

## Assets and fonts

All artwork is original CSS or inline SVG. Paper grain is made from layered
gradients, and motion is CSS keyframes controlled by a small vanilla JavaScript
file. The specimen loads no external images, fonts, scripts, APIs, or tracking.
Typography uses installed system stacks: Iowan Old Style, Palatino Linotype,
Book Antiqua, Palatino, Georgia; Avenir Next, Avenir, Segoe UI, Helvetica Neue,
Arial; and SFMono, Consolas, Liberation Mono.

## Tokens and documentation

[tokens.json](./tokens.json) is the portable DTCG-shaped token source.
[DESIGN.md](./DESIGN.md) records the original philosophy, exact color values,
typography, spacing, geometry, texture, elevation, motion, accessibility, and
usage rules. [prompt.md](./prompt.md) is the standalone brief reconstructed from
this final implementation.

## Limitations

System serif metrics vary across operating systems, so line breaks and glyph
widths are intentionally allowed to settle differently. The grain is a subtle
CSS approximation of paper fiber rather than a scanned material. The form and
ritual selection are demonstration states only: they do not create bookings,
save notes, or represent a working hospitality backend. The preview is generated
by the repository’s normal screenshot workflow.

## Build history

- **2026-12-30** — Initial original implementation by DeepSeek Harness Step 5.
  Topic proposed by the agent and selected by the maintainer via unattended
  batch authorization. The standalone `prompt.md` was written from the final
  implementation after local verification.
- **2026-12-30** — Maintainer acceptance and final review pass aligned every layout gap to the declared spacing scale, darkened `ash_deep` for normal-text contrast, verified white-on-clay at 4.61:1, added the 12px type specimen, and confirmed reduced-motion steam removal. `prompt.md` was refreshed from the accepted build.
