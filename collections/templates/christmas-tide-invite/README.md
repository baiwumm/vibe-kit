# Christmas Tide — Invitation Surf Game

A polar-night seaside cycling mini-game with a pixel pelican, aurora waves and Bug-smashing dashes that unlocks an unboxing invitation modal.

Built as a static, self-contained HTML/CSS/JavaScript template for holiday marketing pages, desktop-app referral campaigns, community events, or year-end interactive greeting cards. The default content describes a fictional desktop coding tool (**Lumen Code**) with fictional links, an original poster and an editable campaign config block.

## What it is for

Use it when you want a reward or invitation landing page that earns the click instead of showing a static coupon. Visitors ride a pixel pelican along code-shaped waves (`~`, `≈`), collect starlight and ornaments, smash `BUG` icebergs with a dash, and light up a Christmas tree island from 0% to 100%. They never have to beat the game to claim the reward: the invitation opens from the hero, the ticket seal, the persistent top-right button, the win dialog, or the game-over dialog.

Everything campaign-specific lives in a single `INVITE_DEFAULTS` object at the top of the `<script>` in `index.html` (also overridable via `window.INVITE_CONFIG` before the script runs):

| Key | Default | Purpose |
| --- | --- | --- |
| `brandName` / `brandEn` | `Lumen Code` / `LUMEN CODE` | Product name in nav, ticket, modal, CTA and document title |
| `inviterHandle` | `@nordlys` | Sender handle in modal header and win dialog |
| `inviteCode` | `NORDBYS` | Code shown on ticket/modal and copied by the copy button |
| `inviteUrl` | `https://example.com/download?invite=NORDBYS` | Destination for poster image, primary download CTA and lightbox button (opens in a new tab with `noopener noreferrer`) |
| `rewardAmount` / `rewardShort` / `rewardUnit` | `50,000,000` / `50M` / `Credits` | Reward figures across hero, ticket, top button and modal |
| `posterSrc` / `posterDownloadName` | `assets/invitation.webp` / `lumen-code-invitation.webp` | Poster shown in the dialog/lightbox and downloaded by "Save poster" |
| `deadlineISO` / `deadlineLabel` | `2027-12-31T23:59:59+08:00` / `2027年12月31日 23:59（北京时间）` | Countdown target (ISO-8601) and human-readable validity line |
| `heroLine1` / `heroLine2` / `heroDesc` / `inviteLead` / `ctaTitle` / `step1Body` … | Chinese campaign copy | Copy overrides; HTML snippets support `<strong>` and `<code>` |

To point it at a real campaign, change `brandName`, `inviteCode`, `inviteUrl`, `inviterHandle` and `deadlineISO`/`deadlineLabel` in `INVITE_DEFAULTS`, and drop your own 800 × 1136 (or same-aspect) poster into `assets/` and update `posterSrc`. Keep step copy accurate to the real campaign's rules.

## Page structure

| Section | Contents | Interactions |
| --- | --- | --- |
| Canvas polar-night world | Seeded starfield, vertical-fold aurora curtains, moon, floating lanterns, snowy mountain ridge and pine forest, rotating lighthouse beam on a reef cottage island, Christmas tree island that lights bulbs with energy, code-glyph sea waves | Left click / tap on canvas jumps; right click dashes; camera shake and parallax during play |
| Top navigation bar | Brand lockup, sound toggle (`M`), how-to-play dialog (`?` / `P` / `Esc`), persistent gold invitation trigger with `50M` badge and slow sheen | Sound preference remembered in `localStorage` (falls back to memory if storage is blocked); invitation trigger always opens the modal without resetting play |
| Hero stage (`menu` state) | Eyebrow pill, mono terminal line `const tide = ["~", "≈"]; ride(tide);`, serif display headline, 3 mechanic chips (jump/double-wing, Debug dash, tree reward), primary "Start" and secondary "Open invitation" buttons | Space / Enter starts from menu; in-menu attract animation shows the pelican cruising and hopping every ~3.6s |
| 3D invitation ticket | Postage stamp, North Pole postmark, `50,000,000` reward, `NORDBYS` code strip, glowing `码` wax seal, mouse-tracking specular highlight | Click or Enter/Space on ticket opens the unboxing modal |
| Gameplay HUD (`playing` state) | Hearts, score, personal best, combo badge (`×1`–`×5`), energy/tree-bulb meter, dash cooldown bar plus large bottom-right mobile dash button, milestone banner | `Space`/`↑`/`W` jump and double-jump with backflip landing bonus; `Shift`/`X`/`J`/`K` or right mouse dash; collect stars/ornaments (ornaments heal + pull nearby stars via magnet), gifts grant magnet; dash shatters `BUG` icebergs and red warning mines safely for energy and bonus points |
| Milestones & outcomes | 25% snowfall, 50% aurora fireworks, 75% gift rain, 100% slow-motion + fireworks + win gift-box dialog; game-over dialog after 3 hits | Free one-time full-heal revive on first game over; win dialog offers opening the invitation (switches to endless play after closing) or continuing endless mode |
| Invitation dialog (`inviteModal`) | Velvet-gold red ribbon + bow unwrap animation, full unobstructed poster (clickable, plus small top-right `↗` badge), inviter tag, live countdown, reward card, invite-code row with copy button, big download CTA, copy-link action, 3-step redemption guide, platform/deadline meta, save-poster & view-HD buttons | Copy code and copy link use Clipboard API with hidden-textarea `execCommand` fallback and toast feedback; poster/lightbox open in new tab or lightbox; closes via `×`, backdrop click or `Esc` |
| Lightbox (`posterLightbox`) | Large poster view with close button and "Go download" button | `Esc`, backdrop click or `×` closes; stacked `Esc` closes lightbox before invitation dialog |

### Controls summary

- **Desktop**: `Space` / `↑` / `W` (or left click) to jump and double-jump; `Shift` (or right click, `X`, `J`, `K`) to dash; `P` / `?` button to pause/help; `M` to mute/unmute; `Esc` to close topmost dialog or pause.
- **Touch / narrow screens**: tap to jump, tap again for winged double-jump/backflip, tap the large bottom-right dash button (labeled with cooldown seconds) to smash obstacles.

## Run it

No build step and no dependencies.

- Open `index.html` directly in a browser, or serve this directory statically (for example `npx serve .` or any static HTTP server on `127.0.0.1`).
- To integrate into a site, copy `index.html` and `assets/` together and preserve relative paths.

## Assets and credit

All visual and audio assets are original to this template and MIT-licensed with the repository:

- **Pixel pelican, bicycle, obstacles, collectibles, islands, aurora and fireworks**: drawn from scratch in Canvas 2D pixel/vector primitives in `index.html`. No third-party sprite sheets, logos or trademarks.
- **Invitation poster**: `assets/invitation.svg` is an original vector illustration created for this template (porcelain-lavender stationery card, pixel pelican rider, aurora sea, Christmas tree island, stamp and postmark). `assets/invitation.webp` (800 × 1136) is rendered from that SVG. Edit `assets/invitation.svg` and re-export to change poster text and artwork together with `INVITE_DEFAULTS`.
- **Icons**: inline SVG paths and small CSS shapes (gift, sound, help, copy, search, download, close). No icon font or external library.
- **Fonts**: system font stacks only (`PingFang SC` / `Microsoft YaHei` / `Noto Sans CJK SC` for sans, `Songti SC` / `STSong` / `SimSun` / `Georgia` for serif, `ui-monospace` / `Cascadia Code` / `Consolas` for mono). Zero external font requests.
- **Music & sound effects**: synthesized live with the Web Audio API (`OscillatorNode` and filtered noise buffers). The music-box loop arranges "Jingle Bells" (public-domain melody by James Pierpont, 1857); all synth code is original.
- **External links**: the demo's default CTA points to `https://example.com/download?invite=NORDBYS` (IANA reserved domain) so the template does not promote any real brand or referral account out of the box.

## Accessibility, reduced motion and sandbox behavior

- **Keyboard**: dialogs move focus to their close/primary control on open, trap `Tab`/`Shift+Tab` inside the active dialog, and restore focus to the triggering element on close. Visible focus outlines are styled. `Esc` unwinds lightbox → invitation → help in order.
- **`prefers-reduced-motion`**: CSS animations and transitions are effectively disabled and the ribbon overlay is hidden; on the menu screen the scene freezes at a fixed, fully composed frame (seeded star/snow positions, fixed wave phase, no camera drift or blinking) so the 1440×900 preview is deterministic. Once the user explicitly starts playing, physics run normally with reduced screen shake and no unwrap flash.
- **Sandboxed gallery iframe** (`sandbox="allow-scripts"`): all `localStorage` reads/writes and `AudioContext` creation/`resume()` are guarded so denied storage or autoplay policies never throw uncaught errors. When clipboard permission is denied in a sandboxed preview, a toast shows the invite code manually or directs the visitor to the download button.

## Known limits

- **Simulation, not checkout**: this is a front-end mini-game landing page. There is no backend verification of whether a visitor actually downloaded the app, signed up or made a first model call; reward fulfillment happens on the external destination page you configure. Make sure `step1Body`–`step3Body` match your campaign's real redemption rules.
- **Poster text is baked into the image**: editing `INVITE_DEFAULTS` updates all live DOM copy and links automatically, but text inside `assets/invitation.webp` (brand, code, reward, deadline) only changes when you edit `assets/invitation.svg` and re-export `invitation.webp`, or supply your own `posterSrc`.
- **Jingle Bells loop & audio start**: browsers block autoplay until a user gesture; music starts on starting a run (or unmuting). In the gallery card's non-interactive cover state, no audio plays.
- **Fictional default brand**: the shipped demo intentionally uses the fictional brand "Lumen Code", the fictional code `NORDBYS`, and an `example.com` link rather than a real product campaign. Replace them via `INVITE_DEFAULTS` for production use.

## Build history

- **Origin brief**: built iteratively with an AI agent in a Doubao desktop session from a maintainer's short natural-language feature request (a Christmas-themed game that guides visitors into an invitation poster modal linking to a StepCode referral download URL, with autonomous visual polish). There was no formal reusable prompt file for the initial build. Initial build models: exact model identifier was not exposed by the session UI, so `meta.models` is intentionally omitted per repository rules rather than guessed.
- **Gameplay acceptance**: the maintainer reviewed the campaign version's gameplay and visuals in session and approved them ("实现得非常不错") after multi-round automated tuning (seeded particle fields, pixel-anchored multi-circle collision, curated spawn rhythm patterns, milestone pacing around ~28–31s median clear, one free full-heal revive, mobile HUD layout and config).
- **Adaptation for vibe-kit (2026-12-28)**: to comply with this repository's MIT licensing and brand-content rules, removed the external webfont stylesheet (replaced with system font stacks) and removed the real campaign brand, personal invite code, personal handle and platform-generated PNG poster from the template. Added a fictional default brand (`Lumen Code`), fictional code (`NORDBYS`), `example.com` invite URL, an original hand-drawn SVG poster (`assets/invitation.svg` rendered to `assets/invitation.webp`), and a centralized `INVITE_DEFAULTS` configuration block driving all campaign strings, links and poster references. Also added focus trapping/restoration, Tab/Escape dialog handling, reduced-motion static menu determinism, seeded background scenery and sandbox-safe storage/audio/clipboard guards. Gameplay physics and difficulty tuning were preserved.
- **Prompt reconstruction**: `prompt.md` was written after the build to reproduce this final vibe-kit version ("无原始提示词，构建后补写").
