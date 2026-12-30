import { content } from '../content'
import { cx } from '../lib/cx'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionIntro } from './SectionIntro'

/** Three package cards; the middle one flips to ink with cream text and marker bullets. */
export function Services() {
  const { services } = content

  return (
    <section id="services" aria-labelledby="services-title" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionIntro
            kicker={services.kicker}
            title={services.title}
            intro={services.intro}
            titleId="services-title"
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.packages.map((pkg, index) => {
            const featured = 'featured' in pkg && pkg.featured === true
            const priceUnit = 'priceUnit' in pkg ? pkg.priceUnit : undefined

            return (
              <Reveal key={pkg.id} delay={index * 0.08} className="h-full">
                <article
                  className={cx(
                    'flex h-full flex-col rounded-md border p-6 lg:p-7',
                    featured ? 'border-ink bg-ink text-paper' : 'border-panel bg-card text-ink',
                  )}
                >
                  <div
                    className={cx(
                      'flex items-center justify-between gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em]',
                      featured ? 'text-paper/60' : 'text-muted',
                    )}
                  >
                    <span>{pkg.number}</span>
                    <span>{pkg.turnaround}</span>
                  </div>

                  <h3 className="mt-6 font-display text-[27px] font-semibold leading-tight tracking-[-0.01em]">
                    {pkg.name}
                  </h3>

                  <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-display text-[32px] font-black leading-none tracking-[-0.01em]">{pkg.price}</span>
                    {priceUnit ? (
                      <span className={cx('font-mono text-[12px]', featured ? 'text-paper/60' : 'text-muted')}>
                        {priceUnit}
                      </span>
                    ) : null}
                  </p>

                  <ul
                    className={cx(
                      'mt-6 flex-1 space-y-3 border-t pt-5 text-[15px] leading-snug',
                      featured ? 'border-paper/15' : 'border-panel',
                    )}
                  >
                    {pkg.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.42em] size-2 shrink-0 rounded-xs bg-marker" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-[15px] leading-relaxed text-muted">{services.footnote}</p>
        </Reveal>
      </Container>
    </section>
  )
}