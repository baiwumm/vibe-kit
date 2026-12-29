#!/usr/bin/env node

// Validates the model part of every Assisted-by: host:model trailer in one
// commit message or a commit range against the canonical display-name rule
// enforced for meta.models.

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { MODEL_NAME_EXAMPLE, assistedByModelIssues } from './lib/model-names.mjs';

function usage() {
  console.error('Usage: node scripts/check-commit-models.mjs --message <file|-> | --range <rev-range>');
}

function parseArgs(argv) {
  const options = { message: null, range: null };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--message' && argv[index + 1]) {
      options.message = argv[index + 1];
      index += 1;
    } else if (arg.startsWith('--message=')) {
      options.message = arg.slice('--message='.length);
    } else if (arg === '--range' && argv[index + 1]) {
      options.range = argv[index + 1];
      index += 1;
    } else if (arg.startsWith('--range=')) {
      options.range = arg.slice('--range='.length);
    } else if (arg === '--help' || arg === '-h') {
      usage();
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${arg}`);
      usage();
      process.exit(2);
    }
  }
  if ((options.message === null) === (options.range === null)) {
    usage();
    process.exit(2);
  }
  return options;
}

function readMessage(file) {
  return file === '-' ? readFileSync(0, 'utf8') : readFileSync(file, 'utf8');
}

function commitsInRange(range) {
  const output = execFileSync('git', ['log', '--format=%H%x00%B%x00', range], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  const parts = output.split('\0');
  const commits = [];
  for (let index = 0; index + 1 < parts.length; index += 2) {
    const sha = parts[index].trim();
    if (!sha) continue;
    commits.push({ sha, message: parts[index + 1] });
  }
  return commits;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const targets = [];

  if (options.message !== null) {
    let message;
    try {
      message = readMessage(options.message);
    } catch (error) {
      console.error(`Could not read commit message ${options.message}: ${error.message}`);
      process.exit(2);
    }
    targets.push({ label: options.message === '-' ? 'stdin' : path.basename(options.message), message });
  } else {
    let commits;
    try {
      commits = commitsInRange(options.range);
    } catch (error) {
      console.error(`Could not read commits in range "${options.range}": ${String(error.stderr || error.message).trim()}`);
      process.exit(2);
    }
    for (const commit of commits) targets.push({ label: commit.sha.slice(0, 12), message: commit.message });
  }

  let failed = false;
  for (const target of targets) {
    const issues = assistedByModelIssues(target.message);
    if (issues.length === 0) continue;
    failed = true;
    for (const issue of issues) console.error(`${target.label}: ${issue}`);
  }

  if (failed) {
    console.error(
      `\nAssisted-by model names must be canonical display names (e.g. ${MODEL_NAME_EXAMPLE}); see docs/template-spec.md → models.`,
    );
    process.exit(1);
  }

  console.log(`commit model names OK (${targets.length} message${targets.length === 1 ? '' : 's'})`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
