import { content } from '../content'
import { cx } from '../lib/cx'
import { Stroke, STROKE_BOX } from './Rich'

type WordmarkProps = {
  className?: string
}

/** Fraunces 900 wordmark with the marker stroke behind the surname. */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <span className={cx('font-display text-[22px] font-black leading-none tracking-[-0.015em] text-ink', className)}>
      {content.brand.first} <Stroke boxClass={STROKE_BOX.wordmark}>{content.brand.last}</Stroke>
    </span>
  )
}