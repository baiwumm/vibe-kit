import { content } from '../content'
import { Container } from './Container'

/** One quiet row of fictional client names separated by small marker dots. */
export function ClientLine() {
  const { clients } = content

  return (
    <section aria-label={clients.label} className="border-y border-ink/10">
      <Container className="flex flex-wrap items-center gap-x-4 gap-y-2.5 py-10">
        <span className="mr-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{clients.label}</span>
        {clients.names.map((name) => (
          <span key={name} className="inline-flex items-center gap-4">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-marker" />
            <span className="font-display text-[19px] font-semibold leading-none text-ink/70">{name}</span>
          </span>
        ))}
      </Container>
    </section>
  )
}