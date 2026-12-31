# Milepost Ticket Intro — implementation brief

Build a complete static HTML/CSS/JavaScript motion item named **Milepost Ticket Intro** for a fictional intercity coach cooperative. The piece should feel like a precise Swiss registration system: warm paper, near-black ink, signal red, Helvetica-style system grotesques, hard edges, a strict grid, and an oversized geometric M.

## Required delivery

Create these files in the item folder:

- `meta.json`
- `README.md`
- `prompt.md`
- `index.html`
- `styles.css`
- `app.js`

The metadata must use `$schema` set to `../../../schema/template.schema.json`, type `motion`, slug `milepost-ticket-intro`, category `intro`, style `swiss`, creation date `2026-12-31`, stack `["html", "css", "javascript", "svg"]`, models `["DeepSeek Harness:Step 5"]`, original source, MIT license, entry `index.html`, and preview `preview.webp`. Include concise kebab-case tags and faithful Chinese title and description copy under `i18n.zh`.

The README must document the concept, controls, accessibility, local run and verification commands, files, asset provenance, limitations, and build history. Its build history must state that the topic was proposed by the agent, selected through the requester’s explicit unattended batch authorization, and still awaits human visual acceptance. This prompt must describe the final implementation and must not contain repository-relative links.

## Visual structure

Use a full-viewport motion-study composition with a compact top bar, a large registration stage, and a narrow cue sheet. The top bar contains an original inline-SVG M mark, the fictional studio name, study metadata, and a visible status chip.

The registration stage contains a subtle grid, fixed black gate rails, a centered paper coach ticket, and small coordinate labels. The ticket must include an original Milepost wordmark, coach class, North Quay to Central route, departure time, seat, platform, an oversized M monogram, five paper chads covering parts of the monogram, a decorative barcode, a serial number, and a red registration stamp.

The cue sheet contains a semantic progress element, timecode, current cue, four phase rows, a route record, Replay and Skip buttons, and a short explanatory note. Include a skip link and a visually hidden polite live region.

## Motion and interaction

Implement one shared `requestAnimationFrame` timeline of approximately 1.8 seconds:

1. Feed the ticket from off-stage through the fixed registration gate.
2. Move five paper chads away with transform and opacity to reveal the M monogram.
3. Scale the route line from North Quay to Central.
4. Scale and fade in the registration stamp.
5. Hold the registered ticket and mark the intro complete.

At the default 400ms preview moment, the ticket should already be fully inside the gate with several registration punches visible, rather than half-hidden off-stage.

Replay must cancel any active frame, reset every visual and cue, and start again. Skip must cancel the active frame and reveal the final registered ticket immediately. If the document becomes hidden, pause the timeline without losing progress and resume it when visible.

When `prefers-reduced-motion` is enabled, bypass the clock and render the final registered ticket immediately with the route locked, stamp visible, all cues complete, and Skip disabled. If the preference changes at runtime, cancel active motion and render the final state.

## Constraints

- Use only local `styles.css` and `app.js`; no external fonts, images, scripts, analytics, APIs, or network requests.
- Use relative asset paths suitable for a two-level subpath deployment.
- Keep all studio names, service details, and copy fictional and original.
- Use semantic HTML, native buttons, visible keyboard focus, and a polite live region for meaningful phase changes.
- Animate transform and opacity only; do not read layout in the animation loop.
- Avoid horizontal overflow at 1440, 768, and 390 pixels and keep the 320px minimum usable.
- Do not add a package, dependency, framework, build output, or generated preview by hand.

## Acceptance criteria

- The six required files exist and the metadata matches the contract above.
- On first load, one clock drives the ticket feed, chads, route line, stamp, progress, timecode, status, and cue sheet.
- The 400ms frame shows a fully entered ticket with visible registration progress.
- The intro reaches a static registered state and does not loop.
- Replay and Skip work without duplicate animation loops or stale cue states.
- Reduced-motion users see the final registered ticket immediately and receive the completion status.
- Keyboard users can reach and operate every control with a visible focus indicator.
- The layout remains usable and overflow-free at 1440×900, 768×1024, and 390×844.
- The page makes no external requests and reports no console errors.
- `node --check app.js` succeeds and the repository’s scoped build command succeeds.
