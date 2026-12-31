export type Inline =
  | { type: 'text'; text: string }
  | { type: 'strong'; children: Inline[] }
  | { type: 'em'; children: Inline[] }
  | { type: 'code'; text: string }
  | { type: 'link'; href: string; children: Inline[] }

export type Block =
  | { type: 'paragraph'; children: Inline[] }
  | { type: 'quote'; children: Inline[] }
  | { type: 'ul'; items: Inline[][] }
  | { type: 'ol'; items: Inline[][] }
  | { type: 'heading'; level: 2 | 3; children: Inline[] }

const SAFE_LINK = /^(https?:\/\/|mailto:)/i

export function sanitizeHref(raw: string): string | null {
  const url = raw.trim()
  if (!SAFE_LINK.test(url)) return null
  if (/[\u0000-\u001f]/.test(url)) return null
  return url
}

export function parseInline(source: string): Inline[] {
  source = source.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/g, '')
  const nodes: Inline[] = []
  let i = 0
  let buffer = ''

  const flush = () => {
    if (buffer) {
      nodes.push({ type: 'text', text: buffer })
      buffer = ''
    }
  }

  while (i < source.length) {
    const ch = source[i]
    if (ch === '\\' && i + 1 < source.length && /[\\`*_[\]()#>-]/.test(source[i + 1])) {
      buffer += source[i + 1]
      i += 2
      continue
    }
    if (ch === '`') {
      const end = source.indexOf('`', i + 1)
      if (end > i + 1) {
        flush()
        nodes.push({ type: 'code', text: source.slice(i + 1, end) })
        i = end + 1
        continue
      }
    }
    if (ch === '*' && source[i + 1] === '*') {
      const end = source.indexOf('**', i + 2)
      if (end > i + 2) {
        flush()
        nodes.push({ type: 'strong', children: parseInline(source.slice(i + 2, end)) })
        i = end + 2
        continue
      }
    }
    if (ch === '*') {
      const end = source.indexOf('*', i + 1)
      if (end > i + 1 && source[i + 1] !== ' ') {
        flush()
        nodes.push({ type: 'em', children: parseInline(source.slice(i + 1, end)) })
        i = end + 1
        continue
      }
    }
    if (ch === '[' && source[i - 1] !== '!') {
      const close = source.indexOf(']', i + 1)
      if (close > i + 1 && source[close + 1] === '(') {
        const end = source.indexOf(')', close + 2)
        if (end > close + 2) {
          const href = sanitizeHref(source.slice(close + 2, end))
          flush()
          if (href) {
            nodes.push({
              type: 'link',
              href,
              children: parseInline(source.slice(i + 1, close)),
            })
          } else {
            nodes.push({ type: 'text', text: source.slice(i, end + 1) })
          }
          i = end + 1
          continue
        }
      }
    }
    buffer += ch
    i += 1
  }
  flush()
  return nodes
}

function inlinePlainText(nodes: Inline[]): string {
  return nodes
    .map((node) =>
      node.type === 'text' || node.type === 'code' ? node.text : inlinePlainText(node.children),
    )
    .join('')
}

export function markdownPlainText(markdown: string): string {
  return parseBlocks(markdown)
    .map((block) =>
      block.type === 'ul' || block.type === 'ol'
        ? block.items.map(inlinePlainText).join(' ')
        : inlinePlainText(block.children),
    )
    .join(' ')
}

export function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    if (/^#{2,3}\s+/.test(trimmed)) {
      const match = /^#+\s+(.*)$/.exec(trimmed)!
      blocks.push({
        type: 'heading',
        level: trimmed.startsWith('###') ? 3 : 2,
        children: parseInline(match[1]),
      })
      i += 1
      continue
    }

    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i += 1
      }
      blocks.push({ type: 'quote', children: parseInline(quoteLines.join(' ')) })
      continue
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items: Inline[][] = []
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(parseInline(lines[i].trim().replace(/^[-*+]\s+/, '')))
        i += 1
      }
      blocks.push({ type: 'ul', items })
      continue
    }

    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: Inline[][] = []
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(parseInline(lines[i].trim().replace(/^\d+[.)]\s+/, '')))
        i += 1
      }
      blocks.push({ type: 'ol', items })
      continue
    }

    const paragraphLines: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^#{2,3}\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>') &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+[.)]\s+/.test(lines[i].trim())
    ) {
      paragraphLines.push(lines[i].trim())
      i += 1
    }
    blocks.push({ type: 'paragraph', children: parseInline(paragraphLines.join(' ')) })
  }

  return blocks
}
