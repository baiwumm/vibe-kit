import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import { ITEM_TYPES } from './constants.mjs';

// Dependabot supports multiple `directories` and `group-by: dependency-name`, so all
// project item folders share one npm update block. `npm run sync` regenerates the directory
// list from the item scan and `npm run validate` fails when it drifts.

const PREAMBLE = `version: 2

updates:
  # Root tooling (playwright-core for screenshots) and GitHub Actions are fixed entries below.
  # Project item directories (folders with a package.json under collections/<type>/<slug>/)
  # are generated into one npm update block by \`npm run sync\`; do not edit it by hand.

  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
      day: monday
      time: "09:00"
      timezone: Asia/Shanghai
    open-pull-requests-limit: 3
    commit-message:
      prefix: "chore(deps)"
    groups:
      root-minor-patch:
        applies-to: version-updates
        update-types:
          - minor
          - patch

  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
      day: monday
      time: "09:00"
      timezone: Asia/Shanghai
    open-pull-requests-limit: 3
    commit-message:
      prefix: "ci(deps)"
    groups:
      actions-minor-patch:
        applies-to: version-updates
        update-types:
          - minor
          - patch
`;

function projectsBlock(projects) {
  if (projects.length === 0) return '';

  const directories = projects
    .map((item) => `      - /collections/${item.type}/${item.slug}`)
    .join('\n');

  return `
  # Project items share one npm entry so Dependabot opens one PR per dependency across all
  # project folders instead of one PR per item directory.
  - package-ecosystem: npm
    directories:
${directories}
    schedule:
      interval: monthly
      time: "09:00"
      timezone: Asia/Shanghai
    open-pull-requests-limit: 5
    commit-message:
      prefix: "chore(deps)"
    groups:
      item-dependencies:
        applies-to: version-updates
        group-by: dependency-name
`;
}

function sortItems(items) {
  const typeRank = new Map(ITEM_TYPES.map((type, index) => [type, index]));
  return [...items].sort(
    (a, b) =>
      (typeRank.get(a.type) ?? 99) - (typeRank.get(b.type) ?? 99) ||
      a.slug.localeCompare(b.slug, 'en'),
  );
}

export function renderDependabot(items) {
  const projects = sortItems(items.filter((item) => item.hasPackageJson !== false));
  return `${PREAMBLE}${projectsBlock(projects)}`;
}

export function syncDependabot({ repoRoot, items }) {
  const filePath = path.join(repoRoot, '.github', 'dependabot.yml');
  const next = renderDependabot(items);
  let current = null;
  try {
    current = readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
  } catch {
    current = null;
  }
  if (current === next) return false;
  writeFileSync(filePath, next, 'utf8');
  return true;
}

export function isDependabotStale(content, items) {
  if (content === null) return true;
  return content.replace(/\r\n/g, '\n') !== renderDependabot(items);
}
