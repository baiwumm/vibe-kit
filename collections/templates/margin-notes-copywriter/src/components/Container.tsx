import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

type ContainerProps = {
  children: ReactNode
  className?: string
}

/** The single 1160px page measure with 24px side gutters. */
export function Container({ children, className }: ContainerProps) {
  return <div className={cx('mx-auto w-full max-w-290 px-6', className)}>{children}</div>
}