# Agent Instructions

Vibe Kit is a multi-type UI asset library: website templates (`templates`), UI components (`components`), motion effects (`motion`), and design styles (`styles`).

## Commands

| Task | Command |
| --- | --- |
| Scaffold or finish an item (`--scaffold-only` stops after scaffold; first run on a fresh slug stops cleanly until source/docs exist; rerun runs sync, build, preview, validate, tests, review, commit, PR) | `npm run add -- <type>/<slug>` |
| Run checks without interactive review, commit, or PR | `npm run add -- <type>/<slug> --no-pr` |
| Sync README showcase + `.github/dependabot.yml` from `meta.json` | `npm run sync` |
| Run script tests | `npm test` |
| Validate all items | `npm run validate` |
| Build gallery pages + all item demos | `npm run build` |
| Build one or more items only (bare `<slug>` also works when unique) | `npm run build -- --slug <type>/<slug> [--slug <type>/<slug>]` |
| Capture item preview(s) | `npm run screenshot -- --slug <type>/<slug>` |
| Capture every preview after a full build | `npm run screenshot -- --all` |
| Verify demo rendering at 1440/768/390 and preview freshness (no writes) | `npm run screenshot -- --slug <type>/<slug> --check --verify-preview` |
| Verify gallery pages and browser interactions (after build, no writes) | `npm run check:gallery` |
| Preview after build | `npm run preview` |

Use Node.js 20.19+ or 22.12+ and npm. The validator, tests, and build scripts use only Node's
standard library. The single root devDependency, `playwright-core`, is used only by the screenshot
script and drives an installed Chrome or Edge; run `npm install` once at the root before using it.
Items must never depend on root packages.

## Commits

- Follow `.agents/skills/ai-commit-trailer/SKILL.md` for commit attribution; its `references/agents.json` registry and `scripts/normalize.mjs` are the source of truth. Update the installed skill as a whole from upstream, never hand-edit its files locally.
- Use Conventional Commits in English with a repo scope where it fits (`templates`, `components`, `motion`, `styles`, `site`, `scripts`, `schema`, `docs`, `ci`, `deps`), e.g. `feat(components): add glass-command-bar`.
- AI-assisted commits must carry both trailers in the final trailer block, after the body and one blank line:
  - `Co-authored-by: <Product Name> <registry email>` uses the canonical product identity from `references/agents.json` (or `normalize.mjs resolve`). Never invent an email or put a model name in the name.
  - `Assisted-by: <host:model>` is disclosure only. The model part is a canonical display name — space-separated Title Case words made of letters, digits and dots (e.g. `DeepSeek V4.1 Flash`, `GLM 5.4`), never a host's raw model ID (no `sn-`/`loomy/` prefixes, no `-1214` date suffixes, no hyphens or slashes). Take the model from the user or UI; ask when unknown, never guess.
  Human-only commits carry no AI trailer, and no trailer is added when no AI participated.
- Before committing, resolve `GIT_DIR="$(git rev-parse --git-dir)"`, save the complete message as UTF-8 (no BOM) to `$GIT_DIR/COMMIT_TRAILER_MSG`, and run:
  `node .agents/skills/ai-commit-trailer/scripts/normalize.mjs check --require-assisted-by --message "$GIT_DIR/COMMIT_TRAILER_MSG"` and
  `node scripts/check-commit-models.mjs --message "$GIT_DIR/COMMIT_TRAILER_MSG"`.
  Exit 0 is the gate. Use `node .agents/skills/ai-commit-trailer/scripts/normalize.mjs fix --message "$GIT_DIR/COMMIT_TRAILER_MSG" --write` to normalize resolvable trailers, then commit with `git commit -F "$GIT_DIR/COMMIT_TRAILER_MSG"`.
- Local hooks: run `npm run setup:hooks` once after cloning to install `pre-commit` (`node scripts/validate.mjs`) and `commit-msg` (the `ai-commit-trailer` normalize/check with `--require-assisted-by`, then `scripts/check-commit-models.mjs` for canonical model names). Both hooks resolve paths from the repository root. Hooks are local conveniences; CI `Verify` enforces validation, commit trailers, canonical model names, builds, preview freshness, and gallery checks independently. Never rewrite pushed history; rewriting unpushed commits needs an explicit user request.

## Before adding an item

- Read `docs/template-spec.md`, `docs/licensing.md`, and `docs/workflow.md`.
- Use one branch and one PR per item: `<type>/<slug>` (e.g. `components/glass-command-bar`).
- Keep item-specific changes inside `collections/<type>/<slug>/`. All item types live under the single top-level `collections/` directory to keep the repository root clean.
- Do not edit `site/`, `scripts/`, `schema/`, or workflows unless the task requires a shared change.
- Adding a new delivery `type` beyond `templates`/`components`/`motion`/`styles` is a shared change: follow the full checklist in `docs/workflow.md` §6 (`ITEM_TYPES`, `CATEGORIES_BY_TYPE`/`CATEGORY_LABELS`, schema enums/allOf, per-type count labels in `scripts/lib/readme-index.mjs`, locale `typeLabels`/`messages.types`/`nav` and shell nav tokens, `build-site.mjs` filter/preview branches, `site/404.html` (nav links and `.mobile-type-nav`), the `type` dropdown in `.github/ISSUE_TEMPLATE/template-idea.yml`, docs, and test expectations (`mobile-type-nav` in `page.html` is auto-generated from `ITEM_TYPES` and `locale.typeLabels`).
- When a brief or prompt does not specify `type`/`category`, apply the classification rules in `docs/workflow.md` §1 and ask the requester if still ambiguous; never treat `npm run add` defaults as a classification decision.
- Coarse directives use topic-selection mode (`docs/agent-workflow.md` → “粗指令选题模式”). When the request names only a `type` (optionally a `category`, `style`, or one-line direction) and no concrete concept, do not pick a topic silently: read every `meta.json` under `collections/`, propose 3 topic cards (slug, `type`/`category`, `style`, one-line concept, nearest existing item and the difference, scope within the limits of `docs/agent-workflow.md` 阶段一), and stop before creating any file. The requester's pick confirms `type`/`slug`/`category`/`style`. Prefer empty categories, style labels that already exist in the `styleLabels` of `site/locales/*.mjs`, and dependencies already used by items; never browse for references. Put your recommended card first with a one-line reason. Ask for the pick through an interactive single-choice question when your host offers one (options: the 3 cards by slug plus "propose another batch", in the same order as the message, the recommended card marked as such; keep the full cards in the message and leave room for free text); otherwise, or when that tool call fails, fall back silently to the text cards and wait for a number. A request that already states a concrete concept is a brief, not a coarse directive.
- Choose alone only when the requester explicitly says "no confirmation" or the task is unattended: then only inside an empty category (or the least-filled one), with existing style labels and no new dependency, and record the chosen card plus "topic not confirmed" in the commit and PR body.
- An item built from an agent-proposed topic is not yet accepted. Run `npm run add -- <type>/<slug> --no-pr`, commit with trailers yourself (`feat(<type>): add <slug>`), and open a **draft PR** whose human-review boxes stay unchecked; never answer the interactive review prompts of `npm run add` on a person's behalf. After the maintainer accepts, rewrite `prompt.md` from the final build, record "topic proposed by the agent, selected by the maintainer" in the item README `Build history`, and mark the PR ready. Merging stays with the maintainer.

## Item checklist

- Required files for every item: `meta.json`, `README.md`, `prompt.md`, source, and a preview image.
- `styles` items additionally require a substantive original `DESIGN.md` and a DTCG-shaped `tokens.json` (token leaves use `{ "$value": ... }`, color groups set `"$type": "color"`, only standard `$type`/`$value`/`$description`/`$extensions`/`$deprecated` keys allowed); every color token value must also be declared in `DESIGN.md`. `category` is optional for `styles`. Never copy or paraphrase a third-party DESIGN.md.
- `meta.json` must follow `schema/template.schema.json` (`$schema` is `"../../../schema/template.schema.json"`); `meta.type` must equal the containing folder under `collections/`, and `meta.slug` must equal the folder name and be **globally unique across all types**. Run `npm run validate`.
- `category` is required for `templates`/`components`/`motion` and must belong to that type's category vocabulary in `scripts/lib/repo.mjs`. `style` (a lowercase kebab-case primary style slug) is required for non-styles items and defaults to `slug` for `styles` items when omitted; it drives cross-type style aggregation on `/styles/`.
- Optional `meta.models`: list only the models used for the **initial** build as `"host:model"` strings (same format as commit `Assisted-by` trailers, e.g. `["Doubao:Kimi K3.2 Flash"]`); later tweaks do not append to it. The `model` part is a canonical display name — space-separated Title Case words made of letters, digits and dots (e.g. `DeepSeek V4.1 Flash`, `GLM 5.4`): drop host prefixes (`sn-`, `loomy/`) and date suffixes (`-1214`), never copy a raw model ID; `npm run validate` rejects non-canonical names. Record the raw ID in the item README's Build history if provenance matters. Omit the field when human-only or unknown (never write `[]` or guesses). Cards show a short model name right-aligned on the links row, with an inline brand logo when that brand is registered and a text-only label otherwise. Brand logos in `scripts/lib/model-brands.mjs` are optional: an item with an unregistered model brand never needs to edit shared scripts, and changes to `model-brands.mjs` alone only rebuild gallery pages in CI (not demos). If you do add a logo, only register brands used by at least one item's `meta.models` and never pre-add unused ones (`test/model-brands.test.mjs` enforces valid SVG metadata and no unused logos).
- Optional `meta.i18n`: localized card copy — only `i18n.zh: { title, description }` is supported (both required inside `zh`, same length/trim rules as root `title`/`description`, no extra keys). Chinese pages render `i18n.zh` falling back to root fields, English pages always render root fields, `data-search` indexes both languages, and `catalog.json` passes `i18n` through. Adding or editing `i18n` changes gallery cards only, so demo previews do not need re-screenshotting.
- Static item: no `package.json`; `entry` exists in the item folder.
- Project item: `package.json` with a `build` script, `package-lock.json`, and output at `buildOutput` (default `dist`).
- Run `npm run validate` and `npm run build` before finishing.
- Generate the preview with `npm run build -- --slug <type>/<slug>` followed by `npm run screenshot -- --slug <type>/<slug>`; it must be 1440×900 (targets ≤1 MB, warns above 1 MB, validator rejects >2 MB). `screenshot` also updates `_site/previews/`, so no rebuild is needed before previewing the gallery. Do not crop it by hand.
- Demos are served at `https://vibe.baiwumm.com/<type>/<slug>/` (list pages at `/<type>/`; Chinese is the default at `/` and English lives under `/en/`). Local assets inside a demo must use relative paths (`base: './'` for Vite). Per project decision, legacy `/<slug>` URLs do not generate redirect pages.
- `validate` fails on secrets, local absolute paths, `.env` files, symlinks, unfilled scaffold TODO placeholders, non-canonical `meta.models` names, unreadable previews or previews whose dimensions are not 1440×900, previews over 2 MB, non-MIT items without a substantive `LICENSE` file, `styles` with missing/placeholder `DESIGN.md` or invalid `tokens.json` (or token colors missing from `DESIGN.md`), `buildOutput` on static items, external network requests in browser checks, or stale README showcase / `.github/dependabot.yml`. PR CI also verifies committed previews against fresh renders (`--check --verify-preview`) and runs gallery browser smoke checks (`check:gallery`); CI never overwrites committed previews.
- Run `npm run sync` so README showcase blocks and Dependabot project directories stay in sync (the `npm run add -- <type>/<slug>` pipeline does this too). Root READMEs intentionally have no per-item table — the live gallery is the catalog.
- `prompt.md` must describe the final accepted item, not an earlier draft. If UI or interactions are tuned after the initial prompt, regenerate `prompt.md` from the final implementation and acceptance criteria after acceptance, and record the revision in the item README. Do not leave repository-relative links like `../../docs/...` inside `prompt.md` (it is copied standalone); use full GitHub URLs or inline the rule.
- Prompt sources (self-written, no prompt, agent-proposed topic, another platform, third party) follow `docs/licensing.md` section 4. A third-party prompt that produced the first draft means `source.type: "inspired-by"` with a source URL; do not commit that prompt or a rewrite of it, and write `prompt.md` from the final implementation.
- Tailwind: use the canonical utility when an exact one exists — numeric spacing (`max-w-52.5`, `h-1.75`, `-rotate-4`, `z-70`) and slash opacity (`bg-white/6`). `npm run validate` rejects bracket arbitrary values that have a canonical form; keep brackets for colors, shadows, grid templates, type sizes and other values without an exact utility.
- Never commit `node_modules/`, `dist/`, `_site/`, `.env` files, or secrets.

## Code standards

- Generated code must follow the `vercel-react-best-practices` skill at `.agents/skills/vercel-react-best-practices/SKILL.md` whenever an item uses React or Next.js (components, hooks, state, data fetching, bundle or rendering work). Before writing, reviewing, or refactoring React code, read the skill's Quick Reference and then the matching `rules/<prefix>-*.md` file (or the compiled `REFERENCE.md`) for the full rule and its incorrect/correct examples.
- Apply rules in impact order: `async-` (eliminating waterfalls) and `bundle-` (bundle size) are CRITICAL; `server-` HIGH; `client-` MEDIUM-HIGH; `rerender-` and `rendering-` MEDIUM; `js-` LOW-MEDIUM; `advanced-` LOW. Skip Next.js-only rules (such as `server-*` and `next/dynamic`) in client-only Vite items; the `js-` rules also apply to plain JavaScript code.
- Update the skill as a whole from upstream (`.agents/skills/vercel-react-best-practices`), never hand-edit its files locally; `skills-lock.json` pins the installed commit and content hash.

## Source policy

- Build from an original brief written in your own words.
- Never copy paid template prompts, source, DESIGN.md specs, build kits, screenshots, or brand assets into this repo.
- Use generic references for inspiration; never reproduce a reference site's layout, copy, or assets.
- `source.type: "inspired-by"` requires a URL; `source.type: "adapted"` requires a permissive license, a URL, and `CREDITS.md`.
- No analytics, tracking, API keys, or personal data.
- No releases, tags, or edits to `LICENSE` or `CODE_OF_CONDUCT.md`. Do not edit `SECURITY.md` policy text; only a maintainer may update its repository URLs or security contact (such as after a repository rename).
- Do not disclose security issues in an issue or PR; follow `SECURITY.md`.

## External references

| Need | File |
| --- | --- |
| Spec | `docs/template-spec.md` |
| Workflow | `docs/workflow.md` |
| Licensing | `docs/licensing.md` |
| Agent brief, coarse-directive topic selection + review | `docs/agent-workflow.md` |
| Contribution rules | `CONTRIBUTING.md` |
| PR checklist | `.github/PULL_REQUEST_TEMPLATE.md` |
| Commit trailer skill | `.agents/skills/ai-commit-trailer/SKILL.md` |
| React/Next.js code standards skill | `.agents/skills/vercel-react-best-practices/SKILL.md` |
| Security reports | `SECURITY.md` |
| Build logic | `scripts/build-site.mjs` |
