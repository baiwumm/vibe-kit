import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowRight } from 'lucide-react'

import { content } from '../content'
import { plainRich } from '../lib/rich'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import { useTypewriter } from '../lib/useTypewriter'
import { Container } from './Container'
import { EASE, Rich, STROKE_BOX } from './Rich'

const TYPING_START_MS = 850
const TYPING_STEP_MS = 60

/**
 * The code-drawn copy deck: before (struck through on edge stock), after (typed in
 * once at 60ms per character), a margin note and the sample result chip.
 */
function CopyDeck() {
  const reduced = usePrefersReducedMotion()
  const { deck } = content.hero
  const plainAfter = plainRich(deck.after)
  const { visible, done } = useTypewriter(plainAfter, {
    enabled: !reduced,
    delay: TYPING_START_MS,
    speed: TYPING_STEP_MS,
  })

  return (
    <div className="relative">
      {/* 240px marker quotation mark tucked behind the deck's top-left corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-3 -top-10 z-0 select-none font-display text-[150px] font-black leading-none text-marker sm:text-[200px] lg:-left-10 lg:-top-16 lg:text-[240px]"
      >
        “
      </span>

      <div className="relative z-10 lg:-rotate-1">
        {/* second sheet, offset 12px */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-[10px] border border-panel bg-panel"
        />

        <div className="relative rounded-[10px] border border-panel bg-card p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{deck.kicker}</span>
            <span className="shrink-0 rounded-full bg-marker px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
              {deck.status}
            </span>
          </div>

          <div className="mt-6 rounded-sm bg-panel px-4 py-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{deck.beforeLabel}</p>
            <p className="mt-1.5 text-[15px] leading-snug text-muted line-through decoration-muted/60 decoration-1">
              {deck.before}
            </p>
          </div>

          <div className="mt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{deck.afterLabel}</p>
            <p className="mt-2 min-h-[4.4rem] font-display text-[26px] font-semibold leading-[1.15] text-ink sm:text-[28px]">
              <span className="sr-only">{plainAfter}</span>
              <span aria-hidden="true">
                {done ? (
                  <Rich text={deck.after} grow={!reduced} delay={0.05} boxClass={STROKE_BOX.deck} />
                ) : (
                  <>
                    {visible}
                    <span className="ml-0.5 inline-block h-[0.8em] w-0.75 translate-y-[0.06em] bg-ink align-baseline" />
                  </>
                )}
              </span>
            </p>
          </div>

          <div className="mt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{deck.note}</p>
            <div className="mt-3 min-h-8">
              <AnimatePresence initial={false}>
                {done ? (
                  <motion.span
                    key="deck-result"
                    className="inline-flex rounded-full bg-marker px-3 py-1.5 font-mono text-[12px] font-medium text-ink"
                    initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={reduced ? { duration: 0 } : { duration: 0.25, delay: 0.35, ease: EASE }}
                  >
                    {deck.result}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Hero: oversized headline with growing marker strokes beside the copy deck. */
export function Hero() {
  const { hero } = content
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative overflow-x-clip">
      <Container className="grid min-h-[calc(100vh-64px)] items-center gap-12 py-14 lg:grid-cols-[1.08fr_1fr]">
        <div>
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-muted">{hero.eyebrow}</p>

          <motion.h1
            className="mt-5 font-display text-[clamp(46px,6.4vw,92px)] font-black leading-[0.95] tracking-[-0.03em] text-ink"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.5, ease: EASE }}
          >
            {hero.headline.split('\n').map((line) => (
              <span key={line} className="block">
                <Rich text={line} grow={!reduced} delay={0.55} boxClass={STROKE_BOX.hero} />
              </span>
            ))}
          </motion.h1>

          <p className="mt-6 max-w-[42ch] text-[19px] leading-[1.55] text-muted">{hero.body}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-paper transition-colors duration-150 hover:bg-ink/90"
            >
              {hero.primaryCta.label}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-3 text-[15px] font-semibold text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
            >
              {hero.secondaryCta.label}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <CopyDeck />
      </Container>
    </section>
  )
}