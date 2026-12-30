# Aurora — Polar Material System

## 1. Concept

Aurora is an original visual language for fictional scientific interfaces: instruments that feel alive without becoming theatrical. It borrows its atmosphere from polar night—deep blue-black space, ice-cool typography, slow curtains of cyan and green, and occasional violet or rose signals. The specimen presents the language through **Boreal Array**, an invented observatory console, so every decision is shown in context rather than as an isolated swatch.

This is a complete material system, not a shader background. Its aurora is made from layered CSS gradients, blur, opacity, and transform. The same tokens govern the page ground, glass instruments, spectral signals, typography, controls, motion, and responsive layout. There are no external images, fonts, scripts, or network requests.

The intended teams are builders of expressive data tools: research dashboards, climate monitors, signal analyzers, and other products where density and calm must coexist. Aurora should feel precise, atmospheric, and quietly optimistic.

## 2. Design principles

1. **Darkness is habitat, not decoration.** The page ground is a deep polar night. Light is reserved for text, edges, and meaningful signals so large fields of data remain comfortable to inspect.
2. **Spectrum is hierarchy.** Cyan describes interaction, green describes nominal activity, violet describes experimentation, and rose is rare. Color is never the only carrier of state; labels and shapes repeat the meaning.
3. **Glass reveals context.** Translucent surfaces sit over the aurora rather than hiding it. Frost and veil variants create depth without heavy drop shadows or opaque cards.
4. **Motion behaves like weather.** Curtains drift slowly, signals breathe, and reveals settle. Motion is ambient, never required to understand content, and can be paused globally.
5. **Instruments remain honest.** The specimen labels its telemetry as simulated. Controls expose their state, focus, and keyboard behavior. The design does not pretend to be a live scientific product.

## 3. Color system

All color leaves in `tokens.json` use the exact values below. CSS custom properties mirror these names. Alpha variants are produced with `color-mix()` and the material opacity tokens rather than undeclared solid colors.

| Token | Value | Role |
| --- | --- | --- |
| `color.polar.night_950` | `#061217` | Deepest page ground and aurora shadow. |
| `color.polar.night_900` | `#0A1A21` | Primary surface for headers, panels, and fields. |
| `color.polar.night_800` | `#102A33` | Raised instrument surface and selected navigation. |
| `color.polar.night_700` | `#1B3B45` | Strong borders, tracks, and dimensional edges. |
| `color.polar.slate_500` | `#6D929C` | Secondary annotations and quiet supporting copy. |
| `color.polar.ice_50` | `#F2FBF8` | Highest-contrast text and focus rings. |
| `color.polar.ice_100` | `#DDF4EE` | Primary reading text on polar-night surfaces. |
| `color.polar.ice_200` | `#B8DFDC` | Supporting copy, chart lines, and glass highlights. |
| `color.spectral.cyan_300` | `#8AE9E1` | Cool signal text, chart accents, and clear-glass light. |
| `color.spectral.cyan_400` | `#4EDBD1` | Primary interactive accent and aurora curtain. |
| `color.spectral.green_300` | `#ADF2C3` | Nominal status and soft spectral highlight. |
| `color.spectral.green_400` | `#68DEA1` | Primary action fill and active signal. |
| `color.spectral.violet_300` | `#BEB2FF` | Experimental signal and display accent. |
| `color.spectral.violet_400` | `#9986F5` | Secondary aurora curtain and selected spectrum. |
| `color.spectral.rose_300` | `#F3B5D0` | Rare advisory accent for exceptions and emphasis. |

### Contrast and usage

- Body copy uses `ice_100` on `night_950` or `night_900`; primary display copy may use `ice_50`.
- Quiet annotations use `slate_500` only on the darkest grounds and never below the micro type size.
- `green_400` is a fill paired with `night_950` ink. Spectral 300-level colors are preferred for small text on dark surfaces.
- Focus uses a 2px `ice_50` ring with a 4px offset. Focus is never communicated by color alone.
- The aurora is decorative and sits behind content. It is never used as a text background.

## 4. Typography

Aurora pairs an editorial serif with a system grotesque and a monospaced instrument voice. The serif gives the system a human, exploratory character; the grotesque keeps controls direct; the mono labels make the specimen feel measured and inspectable. All stacks are local system stacks, so rendering remains stable offline.

| Token | Value | Use |
| --- | --- | --- |
| `font.display` | `'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif` | Hero and section statements. |
| `font.sans` | `'Avenir Next', Avenir, 'Segoe UI', Helvetica, Arial, sans-serif` | Body copy, navigation, controls. |
| `font.mono` | `'SFMono-Regular', Consolas, 'Liberation Mono', monospace` | Labels, token names, telemetry. |
| `type.display_xl` | `clamp(3.75rem, 7.2vw, 7.5rem)` | Hero statement. |
| `type.display_l` | `clamp(2.75rem, 5.6vw, 5.25rem)` | Closing statement. |
| `type.heading_l` | `clamp(2rem, 3.8vw, 3.5rem)` | Section titles. |
| `type.heading_m` | `1.5rem` | Card and panel headings. |
| `type.body_l` | `1.125rem` | Hero lede and introductory copy. |
| `type.body` | `1rem` | Default reading size. |
| `type.label` | `0.75rem` | Control labels and overlines. |
| `type.micro` | `0.6875rem` | Token annotations and dense metadata. |
| `type.leading_display` | `0.94` | Display line height. |
| `type.leading_heading` | `1.08` | Heading line height. |
| `type.leading_body` | `1.65` | Body line height. |
| `type.weight_regular` | `400` | Display and long-form copy. |
| `type.weight_medium` | `500` | Interface labels and controls. |
| `type.weight_bold` | `700` | Short emphatic labels only. |

Display type uses tight tracking and a maximum measure. Italic spectral text is reserved for one phrase per major statement, preventing the accent from becoming noise.

## 5. Spacing, grid, and shape

The spacing scale is based on 4px. Sections use 96px desktop spacing, 64px tablet spacing, and 48px mobile spacing. Controls use 12px or 16px internal spacing and maintain a minimum 44px interactive height.

| Token | Value |
| --- | --- |
| `spacing.base` | `4px` |
| `spacing.1` | `4px` |
| `spacing.2` | `8px` |
| `spacing.3` | `12px` |
| `spacing.4` | `16px` |
| `spacing.6` | `24px` |
| `spacing.8` | `32px` |
| `spacing.12` | `48px` |
| `spacing.16` | `64px` |
| `spacing.24` | `96px` |
| `spacing.32` | `128px` |

The desktop grid has 12 columns with 24px gutters and 48px margins inside a 1320px maximum container. Tablet uses 16px gutters and 24px margins. Mobile uses 12px gutters and 20px margins. The layout collapses at 1080px, 768px, and 390px; dense tables scroll inside their own region rather than widening the page.

Shapes are soft but architectural: controls use 12px radii, cards use 24px, large material stages use 32px, and status chips use a 999px pill. Borders are 1px by default, 2px for emphasis, and 1px dashed for specimen annotations.

| Token | Value |
| --- | --- |
| `radius.control` | `12px` |
| `radius.card` | `24px` |
| `radius.stage` | `32px` |
| `radius.pill` | `999px` |
| `border.hairline` | `1px` |
| `border.heavy` | `2px` |
| `border.dashed` | `1px dashed` |

Elevation is reserved for floating glass and interactive lift:

| Token | Value |
| --- | --- |
| `elevation.rest` | `0 1px 0 rgba(184, 223, 220, 0.12)` |
| `elevation.raised` | `0 18px 50px rgba(0, 0, 0, 0.28)` |
| `elevation.float` | `0 32px 90px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(242, 251, 248, 0.16)` |

## 6. Material recipes

Three translucent recipes create depth over the same animated aurora:

1. **Clear glass** — 8% ice fill, 12px blur, 18% hairline border, and a 32% inner top highlight. Used for the hero console and floating annotations.
2. **Frosted glass** — 14% ice fill and 24px blur. Used for control surfaces where legibility matters more than transparency.
3. **Spectral veil** — 22% ice fill mixed with cyan, green, and violet gradients. Used for material specimens and the closing export panel.

The material tokens are `glass_opacity: 0.08`, `frost_opacity: 0.14`, `veil_opacity: 0.22`, `blur_soft: 12px`, `blur_deep: 24px`, `hairline_opacity: 0.18`, and `highlight_opacity: 0.32`. Each recipe also includes an inset highlight and a restrained outer shadow. Backdrop blur is an enhancement; the opaque night ground remains readable when a browser does not support it.

## 7. Motion

Aurora motion is slow, sparse, and interruptible. The hero curtain drifts for 18 seconds, status lights breathe for 8 seconds, interface transitions take 260ms, and small state changes take 160ms. Reveals take 620ms with `cubic-bezier(0.22, 1, 0.36, 1)`.

| Token | Value |
| --- | --- |
| `motion.duration_fast` | `160ms` |
| `motion.duration_base` | `260ms` |
| `motion.duration_reveal` | `620ms` |
| `motion.duration_drift` | `18000ms` |
| `motion.duration_breathe` | `8000ms` |
| `motion.easing` | `cubic-bezier(0.22, 1, 0.36, 1)` |

The page starts paused when the operating system requests reduced motion. A visible motion toggle can explicitly start or pause ambient animation. Pausing stops aurora and breathing loops, removes reveal transitions, and leaves all content visible. No information depends on animation completing.

## 8. Components and states

- **Buttons:** primary fill, secondary glass, quiet text, hover lift, visible focus ring, pressed transform, and a disabled treatment with reduced opacity.
- **Tabs:** a roving tabindex, Left/Right/Home/End keyboard support, `aria-selected`, and one visible panel at a time.
- **Switch:** a real button with `role="switch"`, `aria-checked`, a visible label, and a 44px target.
- **Range:** a labeled sensitivity control with a live numeric output and a spectral track.
- **Status:** nominal, drifting, and paused states combine color, text, and shape.
- **Telemetry table:** a caption, scoped headers, readable alignment, and contained horizontal scrolling on narrow screens.
- **Chart:** an accessible image role with a concise summary; the visual is decorative support for the surrounding data.
- **Copy controls:** swatches and token exports announce success through a polite live region and include a clipboard fallback.

## 9. Accessibility

Aurora is designed for keyboard-first use. A skip link precedes the header; landmarks and section headings are explicit; focus remains visible; interactive targets are at least 44px; and the tab pattern follows ARIA guidance. The motion toggle is reachable and announces its state. Copy actions use a polite status region rather than an intrusive toast.

The palette is intended for dark surfaces only. Body and control text use high-contrast ice tones; spectral colors supplement labels instead of replacing them. The layout has been structured for 1440px, 768px, and 390px widths without page-level horizontal overflow. At narrow widths, the hero, specimen grids, material cards, and component lab stack; the telemetry table scrolls within its frame.

## 10. Content, assets, and licensing

Boreal Array, Station N-07, the telemetry values, and all specimen copy are fictional and original. The design uses no third-party prompts, brand assets, screensshots, fonts, or source. CSS gradients and inline SVG provide all visuals. The item is MIT licensed and may be adapted as a starting point for new scientific interfaces.

## 11. Implementation map

`tokens.json` is the normative token source. `styles.css` mirrors those values as custom properties and composes them into the specimen. `index.html` exposes the system in a realistic instrument context, while `script.js` supplies only progressive enhancements: motion preference, clipboard actions, tabs, switch state, range output, and scan feedback. With JavaScript disabled, the page remains readable and all static specimens remain visible.
