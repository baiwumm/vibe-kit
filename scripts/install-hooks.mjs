#!/usr/bin/env node

// Installs the repository's pre-commit and commit-msg hooks into Git's hooks directory.
// Usage: npm run setup:hooks [-- --dir <hooks-dir>] [--force]
// - Default target comes from `git rev-parse --git-path hooks` (respects worktrees
//   and core.hooksPath).
// - Writes with LF line endings so the POSIX sh hook runs cleanly on all platforms.
// - Never silently overwrites a hook this installer did not create.

import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
// Stable marker kept across the repository rename so previously installed hooks
// remain recognized as managed rather than foreign.
const PRE_COMMIT_MARKER = 'agent-site-templates pre-commit';
const COMMIT_MSG_MARKER = 'agent-site-templates commit-msg';
// The ai-commit-trailer skill installed its own commit-msg hook before the repo
// owned a combined hook; recognize it so setup:hooks can replace it.
const SKILL_COMMIT_MSG_MARKER = '# ai-commit-trailer commit-msg hook';

function parseArgs(argv) {
  const options = { dir: null, force: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dir' && argv[i + 1]) {
      options.dir = argv[i + 1];
      i += 1;
    } else if (arg.startsWith('--dir=')) {
      options.dir = arg.slice('--dir='.length);
    } else if (arg === '--force') {
      options.force = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: npm run setup:hooks [-- --dir <hooks-dir>] [--force]');
      console.log('  Default mode installs pre-commit (validate.mjs) and commit-msg (ai-commit-trailer check + canonical model names).');
      console.log('  --dir installs both hooks into the specified directory (useful for tests/custom hook dirs).');
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }
  return options;
}

function installHook({ hooksDir, name, marker, acceptedMarkers = [marker], force = false }) {
  const sourcePath = path.join(ROOT, 'scripts', 'git-hooks', name);
  const content = readFileSync(sourcePath, 'utf8').replace(/\r\n/g, '\n');
  if (!content.includes(marker)) {
    throw new Error(`scripts/git-hooks/${name} is missing its managed marker`);
  }

  mkdirSync(hooksDir, { recursive: true });
  const target = path.join(hooksDir, name);

  if (existsSync(target)) {
    const existing = readFileSync(target, 'utf8');
    if (!acceptedMarkers.some((accepted) => existing.includes(accepted)) && !force) {
      throw new Error(
        `Refusing to overwrite existing ${name} hook at ${target} (pass --force to replace it)`,
      );
    }
  }

  writeFileSync(target, content, { encoding: 'utf8' });
  try {
    chmodSync(target, 0o755);
  } catch {
    // Windows filesystems without POSIX modes still work via Git's sh.
  }
  return target;
}

export function installPreCommitHook({ hooksDir, force = false }) {
  return installHook({ hooksDir, name: 'pre-commit', marker: PRE_COMMIT_MARKER, force });
}

export function installCommitMsgHook({ hooksDir, force = false }) {
  return installHook({
    hooksDir,
    name: 'commit-msg',
    marker: COMMIT_MSG_MARKER,
    acceptedMarkers: [COMMIT_MSG_MARKER, SKILL_COMMIT_MSG_MARKER],
    force,
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const options = parseArgs(process.argv.slice(2));
  const hooksDir =
    options.dir ??
    path.resolve(
      ROOT,
      execFileSync('git', ['rev-parse', '--git-path', 'hooks'], { cwd: ROOT, encoding: 'utf8' }).trim(),
    );

  try {
    const preCommit = installPreCommitHook({ hooksDir, force: options.force });
    console.log(`Installed pre-commit validation hook → ${preCommit}`);
    const commitMsg = installCommitMsgHook({ hooksDir, force: options.force });
    console.log(`Installed commit-msg trailer + model name hook → ${commitMsg}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
