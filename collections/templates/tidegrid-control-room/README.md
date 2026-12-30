# Tidegrid Control Room

A static tidal-energy dispatch console that pairs warm editorial paper with a dark cyanotype operations map. Six inline-SVG turbines report simulated telemetry, while a tide-window chart, station log, and unit inspector give the scene a credible shift workflow.

## Build

No build step or package installation is required. Open `index.html` directly, or serve this folder with any static HTTP server.

```sh
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Controls

- Select a turbine with a pointer, `Enter`/`Space`, or the arrow keys while the array map is focused.
- Use **Pause feed** to freeze the simulation and **Resume feed** to continue it. At 09:18 UTC the window closes, the phase changes to slack water, and **Replay feed** restarts the demonstration from 06:42 UTC.
- Filter the station log by **All**, **Alerts**, or **Shift**.
- Read the selected unit’s output, rated capacity, pitch, rotor speed, bearing temperature, and operator note in the inspector.

The simulation starts at 06:42 UTC and advances one simulated minute every four seconds until the generation window closes at 09:18 UTC. The live chart is drawn from recorded fleet-output samples using the same six-unit sum as the fleet metric. All values are local demonstration data; nothing is transmitted or persisted.

## Accessibility and motion

The interface uses a skip link, semantic landmarks, a roving-tabindex turbine map, visible focus styles, an action-labeled feed control, ARIA state for the filters, and a polite selection/status live region. The chart includes a text summary, and the log filters have 44×44 px minimum targets. When the system requests reduced motion, decorative animation is disabled and the simulation starts paused; **Resume feed** remains available for explicit opt-in.

## Files

- `index.html` — page structure, inline SVG artwork, and template copy.
- `styles.css` — paper/cyanotype visual system and responsive layouts.
- `script.js` — deterministic simulation, turbine selection, chart rendering, filtering, and keyboard controls.
- `meta.json` — catalog metadata.
- `prompt.md` — standalone implementation brief and acceptance criteria.
- `preview.webp` — generated 1440×900 preview.

## Local assets and privacy

All artwork is inline SVG or CSS. The item uses only system fonts and local files: no external fonts, images, scripts, analytics, tracking, storage, or network requests.

## Build history

- **2026-12-30** — The topic was proposed by the agent and selected by the maintainer through unattended batch authorization on 2026-12-30. Initial build: DeepSeek Harness, Step 5. The item uses an original brief, copy, inline artwork, and generated simulation data under the MIT license.
- **2026-12-30** — Maintainer acceptance and final review pass aligned the live curve with the six-unit fleet sum, corrected the 0–20 MW axis geometry, made the 09:18 UTC slack-water stop and Replay reset coherent, switched the feed control to action semantics, and expanded filter targets to 44px. `prompt.md` describes the accepted simulation and accessibility behavior.
