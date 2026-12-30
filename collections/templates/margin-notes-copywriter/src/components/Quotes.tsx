import { content } from '../content'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

/** Client quotes in Fraunces with an oversized marker opening mark. */
export function Quotes() {
  const { quotes } = content

  return (
    <section aria-labelledby="quotes-title" className="border-y border-ink/10 py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionIntro kicker={quotes.kicker} title={quotes.title} titleId="quotes-title" />
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-3 md:gap-8">
          {quotes.items.map((item, index) => (
            <Reveal key={item.by} delay={index * 0.09}>
              <figure className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1 -top-7 select-none font-display text-[76px] font-black leading-none text-marker"
                >
                  “
                </span>
                <blockquote className="relative pt-5 font-display text-[24px] font-semibold leading-[1.32] tracking-[-0.01em] text-ink">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5 font-mono text-[13px] leading-relaxed text-muted">{item.by}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}