import { cx } from '../lib/cx'
import { RichLines, STROKE_BOX } from './Rich'

type SectionIntroProps = {
  kicker: string
  title: string
  intro?: string
  titleId: string
  /** 'ink' is for the dark voice-lab band; 'paper' everywhere else. */
  tone?: 'paper' | 'ink'
  className?: string
}

/** Kicker, display headline with highlighter strokes, optional lede. */
export function SectionIntro({ kicker, title, intro, titleId, tone = 'paper', className }: SectionIntroProps) {
  const dark = tone === 'ink'

  return (
    <div className={className}>
      <p className={cx('font-mono text-[12px] font-medium uppercase tracking-[0.2em]', dark ? 'text-marker' : 'text-muted')}>
        {kicker}
      </p>
      <h2
        id={titleId}
        className={cx(
          'mt-3 max-w-[19ch] font-display text-[40px] font-black leading-[1.02] tracking-[-0.015em] sm:text-[48px] lg:text-[56px]',
          dark ? 'text-paper' : 'text-ink',
        )}
      >
        <RichLines text={title} boxClass={STROKE_BOX.heading} />
      </h2>
      {intro ? (
        <p className={cx('mt-4 max-w-[56ch] text-[17px] leading-relaxed', dark ? 'text-paper/70' : 'text-muted')}>{intro}</p>
      ) : null}
    </div>
  )
}