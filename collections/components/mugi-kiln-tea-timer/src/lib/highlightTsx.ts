export type TsxTokenKind =
  | 'plain'
  | 'comment'
  | 'string'
  | 'keyword'
  | 'number'
  | 'tag'
  | 'punctuation';

export interface TsxToken {
  text: string;
  kind: TsxTokenKind;
}

const TSX_KEYWORDS = new Set([
  'as',
  'break',
  'case',
  'catch',
  'const',
  'continue',
  'default',
  'else',
  'export',
  'extends',
  'false',
  'finally',
  'for',
  'from',
  'function',
  'if',
  'implements',
  'import',
  'in',
  'interface',
  'keyof',
  'let',
  'new',
  'null',
  'of',
  'readonly',
  'return',
  'satisfies',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'type',
  'typeof',
  'undefined',
  'var',
  'void',
  'while',
]);

/**
 * Small deterministic TSX lexer for the code drawer. It never uses
 * innerHTML: every token becomes a plain React span.
 */
export function highlightTsx(source: string): TsxToken[][] {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  let insideBlockComment = false;
  let insideTemplate = false;

  return lines.map((line) => {
    const tokens: TsxToken[] = [];
    let plainBuffer = '';

    const push = (text: string, kind: TsxTokenKind) => {
      if (!text) return;
      const previous = tokens[tokens.length - 1];
      if (previous && previous.kind === kind) {
        previous.text += text;
      } else {
        tokens.push({ text, kind });
      }
    };

    const flushPlain = () => {
      if (plainBuffer) {
        push(plainBuffer, 'plain');
        plainBuffer = '';
      }
    };

    let index = 0;

    while (index < line.length) {
      if (insideBlockComment) {
        const end = line.indexOf('*/', index);
        if (end === -1) {
          flushPlain();
          push(line.slice(index), 'comment');
          index = line.length;
          break;
        }
        flushPlain();
        push(line.slice(index, end + 2), 'comment');
        index = end + 2;
        insideBlockComment = false;
        continue;
      }

      const char = line[index];
      const next = line[index + 1];

      if (char === '/' && next === '/') {
        flushPlain();
        push(line.slice(index), 'comment');
        break;
      }

      if (char === '/' && next === '*') {
        flushPlain();
        insideBlockComment = true;
        continue;
      }

      if (insideTemplate) {
        flushPlain();
        let cursor = index;
        let closed = false;
        while (cursor < line.length) {
          if (line[cursor] === '\\') {
            cursor += 2;
            continue;
          }
          if (line[cursor] === '`') {
            cursor += 1;
            closed = true;
            break;
          }
          cursor += 1;
        }
        push(line.slice(index, cursor), 'string');
        index = cursor;
        if (closed) insideTemplate = false;
        continue;
      }

      if (char === '`') {
        flushPlain();
        let cursor = index + 1;
        let closed = false;
        while (cursor < line.length) {
          if (line[cursor] === '\\') {
            cursor += 2;
            continue;
          }
          if (line[cursor] === '`') {
            cursor += 1;
            closed = true;
            break;
          }
          cursor += 1;
        }
        push(line.slice(index, cursor), 'string');
        index = cursor;
        if (!closed) insideTemplate = true;
        continue;
      }

      if (char === '"' || char === "'") {
        flushPlain();
        let cursor = index + 1;
        while (cursor < line.length) {
          if (line[cursor] === '\\') {
            cursor += 2;
            continue;
          }
          if (line[cursor] === char) {
            cursor += 1;
            break;
          }
          cursor += 1;
        }
        push(line.slice(index, cursor), 'string');
        index = cursor;
        continue;
      }

      if (char === '<' && (next === '/' || (next !== undefined && /[A-Za-z]/.test(next)))) {
        flushPlain();
        let cursor = index + 1;
        if (line[cursor] === '/') cursor += 1;
        while (cursor < line.length && /[\w.:-]/.test(line[cursor])) cursor += 1;
        push(line.slice(index, cursor), 'tag');
        index = cursor;
        continue;
      }

      if (/[A-Za-z_$]/.test(char)) {
        let cursor = index + 1;
        while (cursor < line.length && /[\w$]/.test(line[cursor])) cursor += 1;
        const word = line.slice(index, cursor);
        if (TSX_KEYWORDS.has(word)) {
          flushPlain();
          push(word, 'keyword');
        } else {
          plainBuffer += word;
        }
        index = cursor;
        continue;
      }

      if (/[0-9]/.test(char)) {
        let cursor = index + 1;
        while (cursor < line.length && /[\d._xXa-fA-F]/.test(line[cursor])) cursor += 1;
        flushPlain();
        push(line.slice(index, cursor), 'number');
        index = cursor;
        continue;
      }

      if (/[{}()[\];,.:=<>/+\-*!?&|]/.test(char)) {
        flushPlain();
        push(char, 'punctuation');
        index += 1;
        continue;
      }

      plainBuffer += char;
      index += 1;
    }

    flushPlain();
    if (tokens.length === 0) {
      tokens.push({ text: '', kind: 'plain' });
    }
    return tokens;
  });
}
