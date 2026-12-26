import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = { children: ReactNode; delay?: number; className?: string }

/** Fades and un-blurs its content the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
