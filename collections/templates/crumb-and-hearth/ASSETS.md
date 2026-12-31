# Assets

Every visual and font in Crumb & Hearth is self-contained in the item bundle. There are no photographs, external images, third-party brand logos, tracking pixels, or CDN requests.

| Asset | Source | License |
| --- | --- | --- |
| Newsreader Variable (`Newsreader Variable`, headings, brand wordmark, question titles, pull quotes, long-form answers; normal + italic variable weights) | `@fontsource-variable/newsreader` 6.0.2 (Fontsource, self-hosted) | SIL Open Font License 1.1 (`OFL-1.1`) |
| Source Sans 3 Variable (`Source Sans 3 Variable`, navigation, controls, metadata, search, editor chrome, badges, helper text) | `@fontsource-variable/source-sans-3` 6.0.1 (Fontsource, self-hosted) | SIL Open Font License 1.1 (`OFL-1.1`) |
| Interface icons | `lucide-react` 1.96.0 (`Search`, `Menu`, `X`, `PenLine`, `ArrowUp`, `ArrowLeft`, `ArrowUpRight`, `ChevronDown`, `ChevronUp`, `Check`, `Compass`, `BookOpen`, `Users`, `Award`, `BadgeCheck`, `Plus`, `Bold`, `Italic`, `Link`, `List`, `ListOrdered`, `Quote`, `Code2`, `Eye`, `Info`, `RotateCcw`, `ArrowRight`) | ISC |
| Brand mark and favicon | Original inline SVG — two open book-like leaves and one vermilion dot — in `src/components/Artwork.tsx` (`BrandMark`) and `public/favicon.svg` | MIT (this repository) |
| Geometric contributor portraits | Original inline SVG in `src/components/Artwork.tsx` (`Portrait`, `HairShape`): eight fictional contributors plus the guest profile, rounded-square frames with varied skin tones, hair shapes, clothing, and sage/blush/ochre/blue/clay backgrounds | MIT (this repository) |
| Badge emblems | Original inline SVG in `src/components/Artwork.tsx` (`BadgeEmblem`): outlined square, overlapping squares, compass-star, concentric rings | MIT (this repository) |
| Topic plot-grid emblem | Original inline SVG in `src/components/Artwork.tsx` (`TopicEmblem`) | MIT (this repository) |
| Question field-note diagrams | Original deterministic inline SVG in `src/components/Artwork.tsx` (`FieldNoteDiagram`): rise curve, hydration bars, crust-heat drying curve, feed-ratio bars, loaf-shape retention, scoring angle, retardation timeline, crumb zones | MIT (this repository) |
| Preview image | Screenshot of the built Crumb & Hearth demo at 1440×900 (`preview.webp`) | MIT (this repository) |

## Notes on media and fonts

- Fontsource CSS files are imported in `src/main.tsx` and bundled by Vite into local `.woff2` files under `dist/assets/`. No font is fetched from a remote host.
- All portraits, emblems, diagrams, and the brand mark are drawn with geometric SVG shapes and flat CSS-variable colors. They do not resemble real people, brands, or existing community artwork.
- No raster images are used anywhere in the app; the only generated file is the 1440×900 preview screenshot of the built demo.
