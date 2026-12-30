import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy } from 'lucide-react'

import { content } from '../content'
import { copyToClipboard } from '../lib/clipboard'
import { cx } from '../lib/cx'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import { Container } from './Container'
import { EASE } from './Rich'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

const pad2 = (value: number) => String(value).padStart(2, '0')

type CopyReceipt = {
  key: string
  ok: boolean
}

/**
 * Ink band with the tone-of-voice playground: pick a product and a personality,
 * cross-fade the rewritten line over 200ms, slide the active pill's underline and
 * copy the result to the clipboard.
 */
export function VoiceLab() {
  const { voiceLab } = content
  const [sentenceIndex, setSentenceIndex] = useState(0)
  const [voiceIndex, setVoiceIndex] = useState(0)
  const [receipt, setReceipt] = useState<CopyReceipt | null>(null)
  const clearTimer = useRef<number | null>(null)
  const reduced = usePrefersReducedMotion()

  const sentence = voiceLab.sentences[sentenceIndex]
  const voice = voiceLab.voices[voiceIndex]
  const line = sentence.lines[voice.id]
  const copyKey = `${sentence.id}:${voice.id}`
  const copied = receipt !== null && receipt.key === copyKey && receipt.ok
  const copyFailed = receipt !== null && receipt.key === copyKey && !receipt.ok

  useEffect(() => {
    return () => {
      if (clearTimer.current !== null) window.clearTimeout(clearTimer.current)
    }
  }, [])

  async function handleCopy() {
    const key = copyKey
    const ok = await copyToClipboard(line)
    setReceipt({ key, ok })

    if (clearTimer.current !== null) window.clearTimeout(clearTimer.current)
    if (ok) {
      clearTimer.current = window.setTimeout(() => {
        setReceipt((current) => (current !== null && current.key === key ? null : current))
      }, 2000)
    }
  }

  const fade = {
    initial: reduced ? false : { opacity: 0 },
    animate: { opacity: 1 },
    exit: reduced ? undefined : { opacity: 0 },
    transition: reduced ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' as const },
  }

  return (
    <section id="voice-lab" aria-labelledby="voice-lab-title" className="bg-ink text-paper">
      <Container className="py-16 md:py-20">
        <Reveal>
          <SectionIntro
            kicker={voiceLab.kicker}
            title={voiceLab.title}
            intro={voiceLab.intro}
            titleId="voice-lab-title"
            tone="ink"
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal className="flex flex-col">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-paper/55">{voiceLab.lineLabel}</p>
            <p className="mt-4 max-w-[24ch] font-display text-[28px] font-semibold leading-[1.22] text-paper sm:text-[32px]">
              {sentence.base}
            </p>

            <p className="mt-9 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-paper/55">
              {voiceLab.productLabel}
            </p>
            <div role="group" aria-label={voiceLab.productLabel} className="mt-3 flex flex-wrap gap-2">
              {voiceLab.sentences.map((option, index) => {
                const active = index === sentenceIndex
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSentenceIndex(index)}
                    className={cx(
                      'rounded-full border px-3.5 py-1.5 font-mono text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper',
                      active
                        ? 'border-marker text-marker'
                        : 'border-paper/20 text-paper/65 hover:border-paper/50 hover:text-paper',
                    )}
                  >
                    {option.pickerLabel}
                  </button>
                )
              })}
            </div>

            <p className="mt-8 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-paper/55">{voiceLab.voiceLabel}</p>
            <div role="group" aria-label={voiceLab.voiceLabel} className="mt-3 flex flex-wrap gap-2.5">
              {voiceLab.voices.map((option, index) => {
                const active = index === voiceIndex
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVoiceIndex(index)}
                    className={cx(
                      'relative rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper',
                      active
                        ? 'border-paper bg-paper text-ink'
                        : 'border-paper/25 text-paper/75 hover:border-paper/60 hover:text-paper',
                    )}
                  >
                    {option.label}
                    {active ? (
                      <motion.span
                        layoutId="voice-underline"
                        aria-hidden="true"
                        className="absolute inset-x-3.5 -bottom-0.75 h-0.75 rounded-full bg-marker"
                        transition={reduced ? { duration: 0 } : { duration: 0.2, ease: EASE }}
                      />
                    ) : null}
                  </button>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="relative">
            <motion.div
              layout={!reduced}
              transition={reduced ? { duration: 0 } : { duration: 0.3, ease: EASE }}
              className="flex h-full flex-col rounded-md bg-paper p-6 text-ink sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                  {pad2(voiceIndex + 1)} / {pad2(voiceLab.voices.length)}
                </span>
                <span className="rounded-full bg-marker px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
                  {voice.label}
                </span>
              </div>

              <div className="relative mt-6 flex-1">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div key={copyKey} {...fade}>
                    <p className="font-display text-[clamp(28px,3vw,42px)] font-black leading-[1.08] tracking-[-0.01em] text-ink">
                      {line}
                    </p>
                    <div className="mt-5 border-t border-ink/10 pt-4">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                        {voiceLab.noteLabel}
                      </p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{voice.note}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-paper transition-colors duration-150 hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {copied ? (
                    <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                  ) : (
                    <Copy size={16} strokeWidth={2.25} aria-hidden="true" />
                  )}
                  <span>{copied ? voiceLab.copy.copied : voiceLab.copy.idle}</span>
                </button>
                <p role="status" aria-live="polite" className="font-mono text-[12px] text-muted">
                  {copied ? voiceLab.copy.status : copyFailed ? voiceLab.copy.failed : ''}
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}