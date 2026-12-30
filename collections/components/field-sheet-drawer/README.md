# Field Sheet Drawer

A tactile survey-note drawer built with a native `<dialog>`. The component opens as a right-hand paper drawer on larger screens, becomes a bottom sheet on small screens, and supports pointer drag dismissal without sacrificing Esc, backdrop click, focus return, or reduced-motion behavior.

## What it demonstrates

- Native modal semantics with a labelled heading, description, close control, and predictable focus restoration.
- Responsive layout: right drawer at desktop widths, edge-to-edge bottom sheet at mobile widths.
- Drag-to-dismiss on the handle with a distance/velocity threshold; reduced-motion users get a static, instant-close experience.
- Local-only draft caching with debounced autosave, visible save status, and graceful storage-failure handling.
- Original paper, binder-clip, red-pencil, and estuary-map art made entirely from CSS and inline SVG.
- Keyboard-accessible form controls, visible focus states, and no network requests or third-party assets.

## Files

- `index.html` — survey stage, modal markup, form, and inline SVG map.
- `styles.css` — tactile design system, responsive drawer/bottom-sheet layout, and reduced-motion rules.
- `script.js` — modal behavior, drag gesture, draft cache, and save status.
- `preview.webp` — generated 1440×900 demo preview.

## Local run / build

From the repository root:

```bash
npm install
npm run build -- --slug components/field-sheet-drawer
npm run screenshot -- --slug components/field-sheet-drawer
npm run preview
```

The item is static, so the demo itself has no package install or bundling step.

## Assets / fonts / icons source

All map art, paper textures, binder-clip details, and icons are original inline SVG or CSS. Typography uses locally available system serif, sans-serif, and monospace stacks; no external fonts, images, scripts, or brand assets are loaded.

## Known limitations

- Drafts are stored only in the current browser and origin; there is no account, sync, or backend.
- Drag dismissal is pointer-based; Esc, the close button, and backdrop click provide keyboard and non-gesture alternatives.
- System-font metrics can vary slightly across operating systems.

## Build history

- 2026-12-30: Initial build. Topic proposed by the agent, selected by the maintainer through an unattended batch authorization for the four repository content types. Built with `DeepSeek Harness:Step 5`; no external assets or network requests.
- 2026-12-30: Maintainer acceptance and final review pass raised stage text contrast to 5.02:1, flushed pending drafts on close, made save success and failure states explicit, and brought compact controls to 44px targets. `prompt.md` was refreshed from the accepted build.
