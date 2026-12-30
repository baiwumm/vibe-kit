import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { content, type FilterId, type Sample } from '../content'
import { cx } from '../lib/cx'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import { Container } from './Container'
import { EASE, Rich, STROKE_BOX } from './Rich'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

const GRID = 'mt-8 grid gap-6 lg:grid-cols-2'

type SampleCardProps = {
  sample: Sample
  index: number
  reduced: boolean
}

/**
 * One before/after sample. Leaving cards fade out over 150ms, entering cards fade
 * up over 250ms with a 40ms stagger (delay = index * 0.04).
 */
function SampleCard({ sample, index, reduced }: SampleCardProps) {
  const { labels } = content.samples

  return (
    <motion.article
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.15, ease: 'easeOut' } }}
      transition={reduced ? { duration: 0 } : { duration: 0.25, delay: index * 0.04, ease: EASE }}
      className="flex flex-col rounded-md border border-panel bg-card p-6"
    >
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{labels.brief}</p>
      <p className="mt-2 text-[16px] font-medium leading-snug text-ink">{sample.brief}</p>

      <div className="mt-5 grid flex-1 gap-5 border-t border-panel pt-5 sm:grid-cols-2 sm:gap-0">
        <div className="sm:pr-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{labels.before}</p>
          <p className="mt-2 rounded-sm bg-panel px-3 py-2.5 text-[15px] leading-relaxed text-muted line-through decoration-muted/60 decoration-1">
            {sample.before}
          </p>
        </div>
        <div className="border-t border-panel pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{labels.after}</p>
          <p className="mt-2 font-display text-[26px] font-semibold leading-[1.2] text-ink">
            <Rich text={sample.after} boxClass={STROKE_BOX.sample} />
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-panel pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{labels.results}</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {sample.results.map((result) => (
            <span
              key={result}
              className="rounded-full bg-marker px-3 py-1 font-mono text-[13px] font-medium leading-snug text-ink"
            >
              {result}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

/** Writing samples with category filter chips and animated card swaps. */
export function Samples() {
  const { samples } = content
  const [filter, setFilter] = useState<FilterId>('all')
  const reduced = usePrefersReducedMotion()

  const filters: readonly { id: FilterId; label: string; count: number }[] = [
    { id: 'all', label: samples.filterAll, count: samples.items.length },
    ...samples.categories.map((category) => ({
      id: category.id,
      label: category.label,
      count: samples.items.filter((item) => item.category === category.id).length,
    })),
  ]

  const visible: readonly Sample[] = filter === 'all' ? samples.items : samples.items.filter((item) => item.category === filter)

  const grid = (
    <AnimatePresence mode="popLayout" initial={false}>
      {visible.map((sample, index) => (
        <SampleCard key={sample.id} sample={sample} index={index} reduced={reduced} />
      ))}
    </AnimatePresence>
  )

  return (
    <section id="work" aria-labelledby="work-title" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionIntro kicker={samples.kicker} title={samples.title} intro={samples.intro} titleId="work-title" />

          <div role="group" aria-label={samples.filterLabel} className="mt-8 flex flex-wrap gap-2">
            {filters.map((option) => {
              const active = option.id === filter
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                  className={cx(
                    'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors duration-150',
                    active
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink/15 text-muted hover:border-ink/40 hover:text-ink',
                  )}
                >
                  {option.label}
                  <span className={cx('font-mono text-[12px]', active ? 'text-paper/60' : 'text-muted/70')}>
                    {option.count}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {reduced ? (
          <div className={GRID}>{grid}</div>
        ) : (
          <motion.div
            layout
            className={GRID}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {grid}
          </motion.div>
        )}
      </Container>
    </section>
  )
}