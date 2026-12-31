# Patchbay — Signal Routing Design System

## Positioning

Patchbay is an original design language for interfaces that make signal paths visible. Warm rack surfaces, condensed display type, instrument values, patch-cable geometry, and a live/return/brass accent system create a console-like visual identity without turning the page into a dashboard template.

The system is a complete specimen: palette, typography, layout, shape, component states, routing interaction, URL state, and a named motion sequence all follow the same rules.

## Specimen structure

- **Hero and rack readout:** establishes the signal-routing metaphor and primary type voice.
- **Color tokens:** six copyable swatches with roles documented in `DESIGN.md`.
- **Typography scale:** display, heading, body, and instrument roles.
- **Patch topology:** native radio groups choose an input and output bus; Apply patch redraws the cable and announces the connection.
- **Console controls:** gain range, monitor switch, output meter, and button states.
- **Motion study:** one Plug → Pulse → Settle sequence with reduced-motion behavior.

## Controls

- Select an input channel and output bus, then choose **Apply patch**.
- Use **Interview**, **Live set**, or **Archive** to apply a complete route preset.
- Adjust **Input gain** to change the demonstration meter and numeric dB value.
- Toggle **Monitor return** to mute or restore the meter.
- Choose **Run signal sequence** to replay the motion study.
- Select any palette swatch to copy its hex value.

Routing state is stored in the `input`, `output`, `monitor`, and `gain` query parameters. The controls remain functional when history updates are unavailable, such as some direct `file://` openings.

## Accessibility

The specimen uses semantic landmarks, a skip link, one `h1`, visible focus rings, native radio groups, labelled range and checkbox inputs, and polite live regions for route and motion feedback. Status never relies on color alone. All motion is optional and disabled under `prefers-reduced-motion: reduce`.

## Run and verify

This is a dependency-free static item. From the repository root:

```sh
npm run build -- --slug styles/patchbay
npm run preview
npm run validate
npm run screenshot -- --slug styles/patchbay
```

Open the local preview URL printed by the preview server and visit `/styles/patchbay/`. The repository screenshot workflow creates `preview.webp` at `1440×900`; it is generated from the final page rather than hand-cropped.

## Files and token export

- `DESIGN.md` — original design principles, exact values, component rules, motion grammar, and acceptance checklist.
- `tokens.json` — DTCG-shaped color, font, spacing, radius, border, and motion tokens.
- `index.html` — semantic specimen and progressive-enhancement hooks.
- `styles.css` — responsive visual system, structural grid, and reduced-motion rules.
- `app.js` — routing, URL state, meter feedback, clipboard fallback, and motion controls.
- `fonts/` — self-hosted OFL `.woff2` subsets and their `OFL-*.txt` license texts.
- `CREDITS.md` — third-party typeface sources and licenses.
- `prompt.md` — standalone brief describing the final implementation and acceptance criteria.

The header download links export `DESIGN.md` and `tokens.json` directly from the item folder.

## Assets and fonts

No external icon packages, analytics, or network requests are used. Diagrams are inline SVG; other shapes are CSS. Typography uses self-hosted OFL-1.1 fonts bundled inside `fonts/` so letterforms, line breaks, and measurements render identically on Windows, macOS, and Linux:

| Role | Bundled family | Package source | Width / weights |
| --- | --- | --- | --- |
| Display | Archivo Variable (`Patchbay Display`) | `@fontsource-variable/archivo` (Omnibus-Type / Archivo Project Authors) | `font-stretch: 80%`, weights 700–800 |
| Body | Inter Variable (`Patchbay Body`) | `@fontsource-variable/inter` (Inter Project Authors) | weights 100–900 (400/600 used) |
| Instrument | IBM Plex Mono (`Patchbay Mono`) | `@fontsource/ibm-plex-mono` (IBM Corp.) | weights 400, 500, 600 (`latin` + `extra` symbol subsets) |

Each typeface is licensed under the SIL Open Font License 1.1; full license texts ship in `fonts/OFL-Archivo.txt`, `fonts/OFL-Inter.txt`, and `fonts/OFL-IBMPlexMono.txt` and sources are listed in `CREDITS.md`. All Patchbay branding and console copy are fictional and original.

## Limitations

- The routing diagram and meter are visual demonstrations; no audio is captured, routed, or transmitted.
- Clipboard copying depends on browser permission, with a local fallback and a visible hex value.
- Direct `file://` use may block URL history updates, but all controls still work.
- The item documents a design language rather than shipping a reusable component package.

## Build history

- **2026-12-31 — Initial implementation:** `DeepSeek Harness:Step 5`. Topic proposed by agent; selected by the maintainer at human review on 2026-12-31 (initially built under the requester’s explicit unattended batch authorization). No third-party prompt, reference layout, or asset source was used.
- **Prompt provenance:** written from the final implementation and acceptance criteria in `prompt.md`.
- **Preview provenance:** generated by `npm run screenshot` from the built demo at `1440×900` (uncommitted scaffold placeholder removed; committed and verified by CI `--check --verify-preview` and maintainer review).
- **2026-12-31 — Cross-platform font stabilization (pre-acceptance polish):** replaced OS-dependent system font stacks (Arial Narrow / Segoe UI / Consolas, which fell back to different Linux families in CI and caused a 17.59% preview block diff) with self-hosted OFL Archivo Variable (at `font-stretch: 80%`), Inter Variable, and IBM Plex Mono in `fonts/`, updating `DESIGN.md`, `tokens.json`, type labels, `README.md`, `prompt.md`, and `CREDITS.md`. Refinement model raw ID `hallucodex/kimi-k3.2-flash` (canonical `Kimi K3.2 Flash`); `meta.models` unchanged. Human visual acceptance completed by the maintainer on 2026-12-31.
- Pre-acceptance self-review and polish: verified with `npm run validate`, `npm test`, full build, `npm run screenshot -- --check --verify-preview`, `npm run check:gallery`, and Playwright browser checks for keyboard navigation, focus retention, `aria-pressed` semantics, text/focus contrast (AA), reduced-motion switching, and 1440/768/390 geometry. Refinement model raw ID: `hallucodex/kimi-k3.2-flash` (canonical display name `Kimi K3.2 Flash`); `meta.models` retains only the initial-build model per spec. `prompt.md` was subsequently regenerated from this accepted build after maintainer review on 2026-12-31.
- **2026-12-31 — Final acceptance and `prompt.md` calibration:** topic proposed by the agent, selected by the maintainer; accepted after review on 2026-12-31 (选题由 Agent 提案、维护者选定，brief 构建后按成品校准). Human visual review by the maintainer passed on 2026-12-31. `prompt.md` was regenerated from the final accepted implementation and acceptance criteria with `meta.json` metadata inlined verbatim and standalone text without repository-relative links. `meta.json`, `README.md`, and `prompt.md` provenance were aligned; demo markup, styles, and behavior are unchanged from the approved build, so the committed `preview.webp` remains fresh.
