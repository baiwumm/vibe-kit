import type { ReactNode } from 'react'
import { motion } from 'motion/react'

import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import { EASE } from './Rich'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Delay in seconds before the fade-up starts. */
  delay?: number
}

/**
 * Scroll reveal: fades up 20px over 450ms, once. With reduced motion the children
 * render as a plain block in their final state, with no observer and no hidden start.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}