import { Fragment, type ReactNode } from 'react'
import { motion } from 'motion/react'

import { cx } from '../lib/cx'
import { parseRich } from '../lib/rich'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

/** Shared soft-out easing for every JS-driven reveal and pop. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Where the hand-drawn marker block sits inside an inline text box, in em so it
 * scales with whatever display size wraps it. Each preset matches the line-height
 * of the type it sits under, so the stroke hugs the x-height instead of the line box.
 */
export const STROKE_BOX = {
  hero: '-left-[0.06em] -right-[0.07em] top-[0.32em] bottom-[0.03em]',
  heading: '-left-[0.05em] -right-[0.06em] top-[0.34em] bottom-[0.01em]',
  deck: '-left-[0.05em] -right-[0.07em] top-[0.43em] bottom-[0.09em]',
  sample: '-left-[0.04em] -right-[0.06em] top-[0.44em] bottom-[0.1em]',
  wordmark: '-left-[0.06em] -right-[0.1em] top-[0.46em] bottom-[0.02em]',
} as const

type StrokeProps = {
  children: ReactNode
  /** When true (and motion is allowed) the block grows from left to right. */
  grow?: boolean
  delay?: number
  boxClass?: string
}

/**
 * A highlighter mark drawn in code: an irregular inline SVG path sits behind the
 * text, never changing its colour. With `grow`, the block scales from the left edge.
 */
export function Stroke({ children, grow = false, delay = 0, boxClass = STROKE_BOX.heading }: StrokeProps) {
  const reduced = usePrefersReducedMotion()
  const animated = grow && !reduced

  const shape = (
    <svg viewBox="0 0 120 32" preserveAspectRatio="none" aria-hidden="true" focusable="false" className="block h-full w-full overflow-visible">
      <path
        d="M2.5 7.5 C24 3 60 5.5 117.5 2.5 L116 25.5 C86 30 48 27 4 29.5 C3.2 21 2.8 14 2.5 7.5 Z"
        fill="currentColor"
      />
    </svg>
  )

  return (
    <span className="relative isolate inline-block whitespace-nowrap">
      {animated ? (
        <motion.span
          aria-hidden="true"
          className={cx('absolute -z-10 block origin-left text-marker', boxClass)}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay, ease: EASE }}
        >
          {shape}
        </motion.span>
      ) : (
        <span aria-hidden="true" className={cx('absolute -z-10 block text-marker', boxClass)}>
          {shape}
        </span>
      )}
      {children}
    </span>
  )
}

type RichProps = {
  text: string
  grow?: boolean
  delay?: number
  boxClass?: string
  accentClass?: string
}

/** Renders marked-up copy: *stroke* behind a word, _accent_ colour on the ink band. */
export function Rich({ text, grow = false, delay = 0, boxClass = STROKE_BOX.heading, accentClass = 'text-marker' }: RichProps) {
  return (
    <>
      {parseRich(text).map((segment, index) => {
        if (segment.tone === 'mark') {
          return (
            <Stroke key={index} grow={grow} delay={delay} boxClass={boxClass}>
              {segment.text}
            </Stroke>
          )
        }
        if (segment.tone === 'accent') {
          return (
            <span key={index} className={accentClass}>
              {segment.text}
            </span>
          )
        }
        return <Fragment key={index}>{segment.text}</Fragment>
      })}
    </>
  )
}

type RichLinesProps = Omit<RichProps, 'text'> & {
  text: string
}

/** Same as Rich, but every \n in the copy becomes its own block line. */
export function RichLines({ text, ...richProps }: RichLinesProps) {
  return (
    <>
      {text.split('\n').map((line, index) => (
        <span key={index} className="block">
          <Rich text={line} {...richProps} />
        </span>
      ))}
    </>
  )
}