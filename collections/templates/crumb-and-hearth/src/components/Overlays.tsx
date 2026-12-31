import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'
import { uiCopy } from '../content.ts'
import { useCommunity } from '../store.tsx'

function useFocusTrap(
  open: boolean,
  panelRef: React.RefObject<HTMLElement | null>,
  onClose: () => void,
  returnFocusRef?: RefObject<HTMLElement | null>,
) {
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const panel = panelRef.current
    const focusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((el) => el.offsetParent !== null || el === document.activeElement)
        : []

    const timer = window.setTimeout(() => {
      const items = focusables()
      if (items[0]) items[0].focus()
      else panel?.focus()
    }, 20)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) {
        event.preventDefault()
        return
      }
      const firstItem = items[0]
      const lastItem = items[items.length - 1]
      if (!panel?.contains(document.activeElement)) {
        event.preventDefault()
        ;(event.shiftKey ? lastItem : firstItem).focus()
      } else if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault()
        lastItem.focus()
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault()
        firstItem.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      const preferred = returnFocusRef?.current
      const target =
        preferred && preferred.isConnected
          ? preferred
          : previous && previous.isConnected
            ? previous
            : null
      if (target && typeof target.focus === 'function') target.focus()
    }
  }, [open, panelRef, returnFocusRef])
}

export function Dialog({
  open,
  onClose,
  titleId,
  title,
  children,
  footer,
  role = 'dialog',
  returnFocusRef,
}: {
  open: boolean
  onClose: () => void
  titleId: string
  title: string
  children: ReactNode
  footer?: ReactNode
  role?: 'dialog' | 'alertdialog'
  returnFocusRef?: RefObject<HTMLElement | null>
}) {
  const reduced = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  useFocusTrap(open, panelRef, onClose, returnFocusRef)

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-70 flex items-end justify-center p-4 sm:items-center"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <button
            type="button"
            aria-label={uiCopy.close}
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/45"
          />
          <motion.div
            ref={panelRef}
            id={`${titleId}-panel`}
            role={role}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={`${titleId}-description`}
            tabIndex={-1}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 max-h-[86dvh] w-full max-w-lg overflow-y-auto rounded-panel border border-line bg-paper p-6 shadow-overlay"
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id={titleId}
                className="font-serif text-26 font-semibold leading-tight text-ink"
              >
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={uiCopy.close}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-sage hover:text-ink"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div
              id={`${titleId}-description`}
              className="mt-3 text-15 leading-relaxed text-ink/90"
            >
              {children}
            </div>
            {footer && <div className="mt-6 flex flex-wrap justify-end gap-3">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export function Drawer({
  open,
  onClose,
  side,
  titleId,
  title,
  children,
  returnFocusRef,
}: {
  open: boolean
  onClose: () => void
  side: 'left' | 'right'
  titleId: string
  title: string
  children: ReactNode
  returnFocusRef?: RefObject<HTMLElement | null>
}) {
  const reduced = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  useFocusTrap(open, panelRef, onClose, returnFocusRef)

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-70"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label={uiCopy.close}
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/45"
          />
          <motion.div
            ref={panelRef}
            id={`${titleId}-panel`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={reduced ? false : { x: side === 'left' ? -16 : 16, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { x: side === 'left' ? -16 : 16, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`absolute top-0 flex h-full w-[min(320px,88vw)] flex-col bg-paper shadow-overlay ${
              side === 'left'
                ? 'left-0 rounded-r-panel border-r border-line pb-[max(16px,env(safe-area-inset-bottom))]'
                : 'right-0 rounded-l-panel border-l border-line pb-[max(16px,env(safe-area-inset-bottom))]'
            }`}
          >
            <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-4">
              <h2 id={titleId} className="font-serif text-22 font-semibold text-ink">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={uiCopy.close}
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-btn px-3 font-sans text-13 font-semibold text-muted hover:bg-sage hover:text-ink"
              >
                <X size={17} aria-hidden="true" />
                {uiCopy.close}
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-2">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export function Toasts() {
  const reduced = useReducedMotion()
  const { toast } = useCommunity()

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-[max(20px,calc(env(safe-area-inset-bottom)+16px))] z-60 flex justify-center px-4"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
            className="pointer-events-auto max-w-[calc(100vw-32px)] rounded-full border border-forest/40 bg-forest px-4 py-2.5 font-sans text-13 font-medium text-paper shadow-overlay"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
