// Canonical display-name rules for the model part of meta.models entries and
// commit Assisted-by trailers. The model part is a human-readable product name,
// not a host's raw model ID: space-separated Title Case words made of letters,
// digits and dots (e.g. "DeepSeek V4.1 Flash", "GLM 5.4", "GPT 6.3 Astra").
// Host-specific prefixes ("sn-", "loomy/") and date suffixes ("-1214") are not
// part of a canonical name.

export const MODEL_NAME_SOURCE = '[A-Z0-9][A-Za-z0-9.]*(?: [A-Z0-9][A-Za-z0-9.]*)*';
export const MODEL_NAME_PATTERN = new RegExp(`^${MODEL_NAME_SOURCE}$`);
export const MODEL_ENTRY_SOURCE = `^[^:\\s][^:]*:${MODEL_NAME_SOURCE}$`;
export const MODEL_ENTRY_PATTERN = new RegExp(MODEL_ENTRY_SOURCE);

export const MODEL_NAME_EXAMPLE = 'DeepSeek V4.1 Flash';

const TRAILER_LINE = /^([A-Za-z][A-Za-z0-9-]*):[ \t]*(.*)$/;
const CONTINUATION_LINE = /^[ \t]+\S/;

// Split an entry on the first colon so models containing ":" later on stay intact.
export function splitModelEntry(entry) {
  const text = String(entry ?? '');
  const index = text.indexOf(':');
  if (index < 0) return { host: '', model: text.trim() };
  return { host: text.slice(0, index), model: text.slice(index + 1).trim() };
}

export function isCanonicalModelName(model) {
  return typeof model === 'string' && MODEL_NAME_PATTERN.test(model);
}

export function canonicalModelNameError(model) {
  if (isCanonicalModelName(model)) return null;
  return `model name "${model}" must be a canonical display name (space-separated Title Case words, letters/digits/dots only, no prefixes or date suffixes), e.g. "${MODEL_NAME_EXAMPLE}"`;
}

export function isValidModelEntry(entry) {
  if (typeof entry !== 'string' || entry.length < 3 || entry.length > 100) return false;
  if (!MODEL_ENTRY_PATTERN.test(entry)) return false;
  return !entry.slice(0, entry.indexOf(':')).endsWith(' ');
}

// Final trailer-block entries, mirroring the ai-commit-trailer parser: a block
// is only a trailer block when it is the last paragraph, does not reach the
// subject line, and every line is a trailer or a continuation line.
function trailerEntries(message) {
  const lines = String(message ?? '').replace(/\r\n/g, '\n').split('\n');
  let end = lines.length - 1;
  while (end >= 0 && lines[end].trim() === '') end -= 1;
  if (end < 0) return [];

  let start = end;
  while (start > 0 && lines[start - 1].trim() !== '') start -= 1;

  const block = lines.slice(start, end + 1);
  const isTrailerBlock =
    start > 0 &&
    block.some((line) => TRAILER_LINE.test(line)) &&
    block.every((line) => TRAILER_LINE.test(line) || CONTINUATION_LINE.test(line));
  if (!isTrailerBlock) return [];

  const entries = [];
  for (let i = start; i <= end; i += 1) {
    const match = lines[i].match(TRAILER_LINE);
    if (!match) continue;
    entries.push({ key: match[1].toLowerCase(), value: match[2].trim(), line: i + 1 });
  }
  return entries;
}

// One issue string per Assisted-by trailer whose model part is not canonical
// (or whose value is not host:model at all). Missing disclosure stays the
// ai-commit-trailer check's job.
export function assistedByModelIssues(message) {
  const issues = [];
  for (const entry of trailerEntries(message)) {
    if (entry.key !== 'assisted-by') continue;
    const separator = entry.value.indexOf(':');
    const host = separator > 0 ? entry.value.slice(0, separator).trim() : '';
    const model = separator > 0 ? entry.value.slice(separator + 1).trim() : '';
    if (!host || !model) {
      issues.push(`line ${entry.line}: "Assisted-by: ${entry.value}" must be in host:model format`);
      continue;
    }
    const error = canonicalModelNameError(model);
    if (error) issues.push(`line ${entry.line}: "Assisted-by: ${entry.value}" ${error}`);
  }
  return issues;
}
