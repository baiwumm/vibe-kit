import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Menu, X } from 'lucide-react'

import { content } from '../content'
import { Container } from './Container'
import { Wordmark } from './Wordmark'

const NAV_LINK =
  'group relative isolate px-1 py-1.5 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-ink'
const NAV_MARK =
  'pointer-events-none absolute inset-x-0 bottom-0.5 -z-10 h-2 origin-left -skew-x-12 scale-x-0 bg-marker transition-transform duration-150 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100'

type MobileMenuProps = {
  drawerRef: RefObject<HTMLDivElement | null>
  closeButtonRef: RefObject<HTMLButtonElement | null>
  onClose: () => void
}

/** Full-screen paper drawer for small viewports. Mounted only while open. */
function MobileMenu({ drawerRef, closeButtonRef, onClose }: MobileMenuProps) {
  const { nav } = content

  useEffect(() => {
    const node = drawerRef.current
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !node) return

      const focusables = node.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || !node.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !node.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
      document.body.style.overflow = previousOverflow
    }
  }, [closeButtonRef, drawerRef, onClose])

  return (
    <motion.div
      ref={drawerRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label={nav.menu.label}
      className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <Container className="flex h-16 shrink-0 items-center justify-between border-b border-ink/10">
        <a href="#top" onClick={onClose} aria-label={nav.menu.home}>
          <Wordmark />
        </a>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={nav.menu.close}
          className="inline-flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </Container>

      <Container className="flex flex-1 flex-col overflow-y-auto py-8">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{nav.menu.eyebrow}</p>
        <nav aria-label={nav.label} className="mt-4 flex flex-col">
          {nav.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="flex items-baseline justify-between border-b border-ink/10 py-4"
            >
              <span className="group relative isolate font-display text-[34px] font-semibold leading-tight text-ink">
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-2.5 origin-left -skew-x-12 scale-x-0 bg-marker transition-transform duration-150 group-hover:scale-x-100"
                />
              </span>
              <span className="font-mono text-[12px] text-muted">0{index + 1}</span>
            </a>
          ))}
        </nav>
        <a
          href={nav.cta.href}
          onClick={onClose}
          className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-paper transition-colors duration-150 hover:bg-ink/90"
        >
          {nav.cta.label}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </Container>
    </motion.div>
  )
}

/** Sticky 64px bar: wordmark, centre nav with marker hover strokes, CTA and mobile drawer. */
export function Header() {
  const { nav } = content
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const closeMenu = useCallback(() => {
    setOpen(false)
    window.requestAnimationFrame(() => menuButtonRef.current?.focus())
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
        <Container className="grid h-16 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          <a href="#top" className="justify-self-start" aria-label={nav.menu.home}>
            <Wordmark />
          </a>

          <nav aria-label={nav.label} className="hidden items-center gap-6 justify-self-center lg:flex">
            {nav.links.map((link) => (
              <a key={link.href} href={link.href} className={NAV_LINK}>
                <span aria-hidden="true" className={NAV_MARK} />
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-self-end">
            <a
              href={nav.cta.href}
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-paper transition-colors duration-150 hover:bg-ink/90 lg:inline-flex"
            >
              {nav.cta.label}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-150 hover:bg-ink hover:text-paper lg:hidden"
              aria-label={nav.menu.open}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise become the
          containing block for this fixed full-screen drawer. */}
      <AnimatePresence>
        {open ? (
          <MobileMenu drawerRef={drawerRef} closeButtonRef={closeButtonRef} onClose={closeMenu} />
        ) : null}
      </AnimatePresence>
    </>
  )
}