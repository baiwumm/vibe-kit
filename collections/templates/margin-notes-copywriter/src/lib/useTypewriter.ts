import { useEffect, useState } from 'react'

type TypewriterOptions = {
  /** False for reduced motion: the full text is returned immediately. */
  enabled: boolean
  /** Milliseconds to wait before the first character appears. */
  delay?: number
  /** Milliseconds between characters. */
  speed?: number
}

/**
 * Reveals `text` one character at a time. The visible text and completion flag are
 * derived during render, so reduced-motion users get the finished line at once.
 */
export function useTypewriter(text: string, { enabled, delay = 850, speed = 60 }: TypewriterOptions) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!enabled) return

    let index = 0
    let interval: number | undefined

    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        index += 1
        setCount(index)
        if (index >= text.length && interval !== undefined) {
          window.clearInterval(interval)
        }
      }, speed)
    }, delay)

    return () => {
      window.clearTimeout(start)
      if (interval !== undefined) window.clearInterval(interval)
    }
  }, [text, enabled, delay, speed])

  const shown = enabled ? Math.min(count, text.length) : text.length

  return {
    visible: text.slice(0, shown),
    done: shown >= text.length,
  }
}