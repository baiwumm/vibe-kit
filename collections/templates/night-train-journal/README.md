# 夜行慢车 · Night Train Journal

A single-issue Chinese travel blog. A passenger takes a tape recorder on an overnight trip to bring a sibling the sound of the winter sea. Five illustrated essays follow that promise from the platform at dusk to a lighthouse at sunrise. The route and timetable are fictional.

## Reading the issue

| Section | What to try |
| --- | --- |
| Cover | Open the editor’s note with **关于本刊**. **开始阅读** takes you to the first station and becomes **继续阅读** once a station is saved. |
| K517 timetable | Select a station name, lamp or time. Each stop is a link: e.g. `#jinghu` opens the bridge story. Tab between links, or move focus with Left, Right, Home and End and press Enter to read. |
| Illustrated spread | Read one essay at a time. The plate stays beside the text on wide screens and sits above it on phones. Use the links below the essay to change stops or return to the cover. |
| Reading ticket | **我的车票** shows the current stop, time and essay number. Resume from the ticket, or close either dialog with its close button or Escape. |

## Run it

Open `index.html` directly or serve this directory from any static host. Keep `art/`, `journal.css` and `journal.js` next to the entry page. No installation, API or build step is required for the standalone template. For consistent storage behavior use HTTP rather than `file:`.

To preview inside Vibe Kit, run these commands from the repository root and open `http://127.0.0.1:4173/templates/night-train-journal/`:

```sh
npm run build -- --slug templates/night-train-journal
npm run preview
```

## Publishing a different journey

1. In `index.html`, edit the issue heading, cover copy, ticket endpoints and editor’s note. In `.stops`, set each link’s station and 24-hour time. Keep its `href` paired with the corresponding article’s `id` and preserve the order.
2. Update each article’s chapter, title, paragraphs, plate, alternative text and caption. For a new issue, change the storage key in `journal.js` so old tickets do not carry over. The page links and ticket derive their data from the timetable.
3. The two cover compositions share one extended print. Keep the landscape in the lower 560 units of a 1440 × 1040 canvas and the moon and engine on the right. The phone view reveals the upper sky for the title and reading link. Adjust `.landscape` in `journal.css` to frame a different illustration. Replace `art/nameplate.webp` and its alt text or use live heading text. Set palette and system font preferences at the top of `journal.css`.

## Assets and credit

- Original layout, code, Chinese prose, inline SVG symbols and `art/emblem.svg`, created for this item with AI assistance and distributed under the repository’s MIT license.
- `art/winter-express.webp` is an original landscape with two framing treatments. `art/platform.webp`, `art/pinery.webp`, `art/river.webp`, `art/ridge.webp` and `art/harbour.webp` are the five original station plates, in reading order. The drawings and `art/pulp.webp` were generated locally from geometric shapes, layered color, seeded noise and grain with Pillow and NumPy. The exported artwork is included under MIT; those tools are not runtime dependencies.
- `art/nameplate.webp` is a textured raster rendering of four characters set in [Noto Serif SC](https://github.com/notofonts/noto-cjk/tree/main/Serif) (SIL Open Font License 1.1). No font files are included or fetched. Live text uses the reader’s installed serif, sans-serif and monospace fonts.
- `preview.webp` is the repository screenshot script’s first viewport of the built page.

## Known limits

This is a five-stop layout, not a booking service or a CMS. A different number of stops also needs a change to the grid in `.stops` and a small-screen check. The ticket stores only a station fragment under `night-train-journal:stop:v1` in this browser’s local storage, not the scroll position. When storage is unavailable the station still changes for the current page. There is no account, cross-device sync or audio recording. The dialogs and single-essay view require JavaScript; the articles themselves are in the HTML.

## Build history

- **2026-12-27 — Initial build:** topic proposed by the agent, selected by the maintainer. One illustrated cover frames the journey for wide and narrow screens; five original essays follow the timetable.
- **2026-12-27 — Maintainer acceptance:** After acceptance, `prompt.md` was rewritten against the finished issue and its acceptance criteria, including responsive framing, keyboard navigation, station links and ticket persistence. The demo, artwork and preview are unchanged.
