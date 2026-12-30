export type RichTone = 'plain' | 'mark' | 'accent'

export type RichSegment = {
  text: string
  tone: RichTone
}

// *word* draws a highlighter stroke behind the text (for paper backgrounds).
// _word_ colours the text with the marker accent (only for the ink band).
const TOKEN_PATTERN = /\*([^*\n]+)\*|_([^_\n]+)_/g

/** Splits one line of marked-up copy into plain, stroke and accent segments. */
export function parseRich(line: string): RichSegment[] {
  const segments: RichSegment[] = []
  let cursor = 0

  for (const match of line.matchAll(TOKEN_PATTERN)) {
    const start = match.index ?? 0
    if (start > cursor) {
      segments.push({ text: line.slice(cursor, start), tone: 'plain' })
    }
    const marked = match[1]
    const accent = match[2]
    segments.push({
      text: marked ?? accent ?? '',
      tone: marked !== undefined ? 'mark' : 'accent',
    })
    cursor = start + match[0].length
  }

  if (cursor < line.length) {
    segments.push({ text: line.slice(cursor), tone: 'plain' })
  }

  return segments
}

/** Same text with the markup tokens removed, for aria labels and typewriters. */
export function plainRich(text: string): string {
  return text.replace(/\*/g, '').replace(/_/g, '')
}