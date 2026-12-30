export type ToolbarAction = 'bold' | 'italic' | 'link' | 'ul' | 'ol' | 'quote' | 'code'

export interface FormatRangeResult {
  insertText: string
  replaceStart: number
  replaceEnd: number
}

/**
 * Pure formatting transform operating on ONE consistent string (`value`).
 * Callers must pass selection offsets measured against the exact same `value`
 * (for example `textarea.value` together with `textarea.selectionStart` and
 * `textarea.selectionEnd`, which both use normalized CRLF newlines in the DOM).
 */
export function formatMarkdownSelection(
  value: string,
  start: number,
  end: number,
  action: ToolbarAction,
): FormatRangeResult {
  const length = value.length
  const safeStart = Math.max(0, Math.min(length, start))
  const safeEnd = Math.max(safeStart, Math.min(length, end))
  const selected = value.slice(safeStart, safeEnd)
  const nl = value.includes('\r\n') ? '\r\n' : '\n'

  const wrap = (prefix: string, suffix: string, fallback: string): FormatRangeResult => ({
    replaceStart: safeStart,
    replaceEnd: safeEnd,
    insertText: `${prefix}${selected || fallback}${suffix}`,
  })

  switch (action) {
    case 'bold':
      return wrap('**', '**', 'key observation')
    case 'italic':
      return wrap('*', '*', 'gentle handling')
    case 'code':
      return wrap('`', '`', '78% hydration')
    case 'link':
      return {
        replaceStart: safeStart,
        replaceEnd: safeEnd,
        insertText: `[${selected || 'baker’s percentage reference'}](https://example.com/bakers-percentages)`,
      }
    case 'ul':
      return prefixBlockLines(
        value,
        safeStart,
        safeEnd,
        () => '- ',
        selected || 'List item',
        nl,
      )
    case 'ol':
      return prefixBlockLines(
        value,
        safeStart,
        safeEnd,
        (index) => `${index + 1}. `,
        selected || 'List item',
        nl,
      )
    case 'quote':
      return prefixBlockLines(
        value,
        safeStart,
        safeEnd,
        () => '> ',
        selected || 'Structure matters more than a single clock time.',
        nl,
      )
    default:
      return { replaceStart: safeStart, replaceEnd: safeEnd, insertText: selected }
  }
}

function prefixBlockLines(
  value: string,
  start: number,
  end: number,
  prefixFor: (index: number) => string,
  selectedText: string,
  nl: string,
): FormatRangeResult {
  // Absorb trailing spaces on the current line so they don't sit before our newline.
  let replaceStart = start
  while (
    replaceStart > 0 &&
    value[replaceStart - 1] === ' ' &&
    value[replaceStart - 2] !== '\n'
  ) {
    replaceStart -= 1
  }

  const before = value.slice(0, replaceStart)
  const after = value.slice(end)
  const lead = before.length > 0 && !before.endsWith('\n') ? nl : ''
  const trail = after.length > 0 && !after.startsWith('\n') ? nl : ''
  const body = selectedText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line, index) => `${prefixFor(index)}${line}`)
    .join(nl)

  return {
    replaceStart,
    replaceEnd: end,
    insertText: `${lead}${body}${trail}`,
  }
}

/**
 * Replaces a selection in a textarea while preserving native Ctrl/Cmd+Z undo.
 * `result` offsets were computed against the textarea's current `.value`, so we
 * must apply the change to `textarea.value` in that exact coordinate space.
 */
export function replaceTextareaSelection(
  textarea: HTMLTextAreaElement,
  result: FormatRangeResult,
  onChange: (nextValue: string) => void,
): string {
  const { replaceStart, replaceEnd, insertText } = result
  textarea.focus()
  textarea.setSelectionRange(replaceStart, replaceEnd)

  let inserted = false
  try {
    inserted = document.execCommand('insertText', false, insertText)
  } catch {
    inserted = false
  }

  if (!inserted) {
    const value = textarea.value
    const nextValue = `${value.slice(0, replaceStart)}${insertText}${value.slice(replaceEnd)}`
    textarea.value = nextValue
    onChange(nextValue)
    const nextCaret = replaceStart + insertText.length
    textarea.setSelectionRange(nextCaret, nextCaret)
  }

  // Always read back the live DOM value so React state and selection stay in sync.
  const nextValue = textarea.value
  onChange(nextValue)
  return nextValue
}
