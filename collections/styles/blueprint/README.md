# Blueprint — Maritime Engineering Design System

## Positioning

Blueprint is an original visual language for fictional maritime engineering tools. It translates cyanotype prints and working drawings into a web design system: deep navy grounds, drafting cyan structure, paper-white reading surfaces, amber decision signals, fine grids, dimensions, and monospaced evidence.

It is intended for instrument panels, survey tools, maintenance consoles, technical documentation, and design-system specimens. It is a style reference rather than a complete maritime product, a real engineering standard, or a recreation of any existing brand.

## Specimen Structure

1. **Hero and manifesto** — the design premise, revision metadata, and an annotated tidal-gate elevation.
2. **Color** — four primary swatches, nine supporting values, and copyable hex tokens.
3. **Typography** — a system-grotesque display specimen and the complete type scale.
4. **Foundations** — the 12-column grid, 4-pixel spacing scale, line types, radius, elevation, and motion tokens.
5. **Components** — buttons, a validated station-code input, badges, a status card, and an annotated pump-station diagram.
6. **Exports** — local downloads for `tokens.json` and `DESIGN.md`.

The copy controls use the Clipboard API when available and a local fallback when it is not. The station-code form validates a fictional `MT-04`-style identifier entirely in the browser. A keyboard-accessible pause toggle stops the status pulse and all looping motion-track markers; system reduced-motion preferences are also respected. Navigation uses in-page anchors, and every interactive element has a visible keyboard focus state.

## Local Run

From the repository root:

```sh
npm run build -- --slug styles/blueprint
npm run preview
```

Open `http://127.0.0.1:4173/styles/blueprint/`. The item is static: there is no package manifest, framework, or compile step inside this directory. `index.html`, `styles.css`, and `script.js` use relative paths and also work when the folder is served directly.

The required 1440×900 preview is generated from the final demo with:

```sh
npm run screenshot -- --slug styles/blueprint
```

The repository screenshot tool creates `preview.webp` from the final demo; it is not hand-authored.

## Assets and Fonts

- All diagrams, registration marks, and icons are original inline SVG.
- No images, external fonts, remote scripts, analytics, or network requests are used.
- Headings and interface text use the visitor's system grotesque stack.
- Dimensions, labels, and token names use the visitor's system monospace stack.
- The implementation has no third-party dependencies.

## Limitations

- Maritime names, measurements, and status data are fictional and are not operational guidance.
- System font metrics vary by platform; the layout uses flexible type and grid spans to absorb those differences.
- Clipboard success depends on browser permissions and secure-context support. The local fallback covers common desktop cases, and failure is announced rather than hidden.
- The specimen is a single light-paper/dark-instrument composition, not a theme switcher.
- The status card and pump diagram demonstrate visual grammar; they are not connected to telemetry or a backend.

## Build History

- **Topic provenance:** agent-proposed topic selected by the maintainer via unattended batch authorization.
- **Prompt source:** original. No third-party prompt, design specification, screenshot, or asset was used. `prompt.md` was written from the final implementation and its acceptance criteria.
- **Initial build model:** `DeepSeek Harness:Step 5` (raw model identifier: `step-5`).
- **2026-12-30 — Maintainer acceptance and final review:** added an accessible motion pause control for all five infinite animations, verified reduced-motion behavior, and refreshed `prompt.md` from the accepted specimen.
- **Preview:** generated separately by the repository screenshot workflow after integration; no fabricated preview is included.
