export interface HighlightPart {
  text: string;
  kind: string;
}

type TokenKind = 'plain' | 'comment' | 'string' | 'keyword' | 'number' | 'tag';

const TOKEN_PATTERN =
  /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<string>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(?<tag><\/?[A-Za-z][A-Za-z0-9.]*(?=[\s/>]))|(?<keyword>\b(?:import|from|export|default|function|const|let|type|interface|return|if|else|for|of|new|async|await|try|catch|finally|as|satisfies|typeof|keyof|in|void|true|false|null)\b)|(?<number>\b\d+(?:\.\d+)?\b)/g;

export function highlightTsx(source: string): HighlightPart[][] {
  const lines: HighlightPart[][] = [[]];
  const push = (text: string, kind: TokenKind) => {
    if (!text) return;
    const segments = text.split('\n');
    segments.forEach((segment, index) => {
      if (index > 0) lines.push([]);
      if (segment) lines[lines.length - 1].push({ text: segment, kind });
    });
  };

  let cursor = 0;
  for (const match of source.matchAll(TOKEN_PATTERN)) {
    const index = match.index ?? 0;
    if (index > cursor) push(source.slice(cursor, index), 'plain');
    const groups = match.groups ?? {};
    const kind = (Object.keys(groups).find((key) => groups[key] !== undefined) ?? 'plain') as TokenKind;
    push(match[0], kind);
    cursor = index + match[0].length;
  }
  if (cursor < source.length) push(source.slice(cursor), 'plain');
  return lines;
}
