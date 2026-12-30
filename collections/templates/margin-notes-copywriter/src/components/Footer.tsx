import { content } from '../content'
import { Container } from './Container'
import { Wordmark } from './Wordmark'

const FOOTER_LINK =
  'group relative isolate text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink'
const FOOTER_MARK =
  'pointer-events-none absolute inset-x-0 bottom-0.5 -z-10 h-1.5 origin-left -skew-x-12 scale-x-0 bg-marker transition-transform duration-150 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100'

/** Wordmark, repeated nav and the small print. No external links. */
export function Footer() {
  const { nav, footer } = content

  return (
    <footer className="border-t border-ink/10">
      <Container className="grid gap-8 py-12 md:grid-cols-3">
        <a href="#top" className="justify-self-start" aria-label={nav.menu.home}>
          <Wordmark />
        </a>

        <nav aria-label={footer.navLabel} className="flex flex-wrap items-start gap-x-6 gap-y-2 md:justify-center">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className={FOOTER_LINK}>
              <span aria-hidden="true" className={FOOTER_MARK} />
              {link.label}
            </a>
          ))}
        </nav>

        <div className="space-y-2 text-[13px] leading-relaxed text-muted md:justify-self-end md:text-right">
          <p>{footer.tagline}</p>
          <p>{footer.sampleNote}</p>
        </div>
      </Container>
    </footer>
  )
}