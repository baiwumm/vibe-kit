# Assets and Licenses

This entry ships entirely with local, MIT-compatible or OFL-licensed assets and makes no external network requests at runtime.

- **Fonts** — Space Grotesk (weight 600, latin subset), Inter (weights 400, 500, 600, latin subset) and IBM Plex Mono (weights 400, 500, latin subset), imported from the `@fontsource/space-grotesk`, `@fontsource/inter` and `@fontsource/ibm-plex-mono` npm packages. Fontsource distributes these typefaces under the SIL Open Font License 1.1; font files are bundled locally by Vite.
- **Icons and brand mark** — All SVG icons (copy, check, theme, sound, code brackets, close) and the fictional Orrin aperture mark are original inline SVG drawings created for this entry. No icon package or third-party logo asset is required, and the exported TSX inlines the same SVGs.
- **Audio** — Interface sounds are synthesized at runtime with the Web Audio API using short filtered noise bursts, pitch-ramped oscillators and sine envelopes. There are no audio files.
- **Imagery and data** — There are no raster illustrations, screenshots, external APIs or tracking scripts. `Orrin`, `@orrin/core` and `orrin.example` are fictional placeholders. The install URL is rendered only as text inside a command string and is never fetched; `.example` is an IANA-reserved domain.
