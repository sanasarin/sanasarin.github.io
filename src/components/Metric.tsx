import { useEffect, useState } from 'react'
import type { Count, Metric } from '../data/profile'
import { prefersReducedMotion, useInView } from '../hooks/useInView'

const format = ({ prefix = '', suffix = '', decimals = 0 }: Count, v: number) => `${prefix}${v.toFixed(decimals)}${suffix}`

/** Counts up from zero the first time it scrolls into view. */
export function CountUp(props: Count) {
  const { to } = props
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) {
      setValue(to)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 1400)
      setValue(to * (1 - Math.pow(1 - k, 4)))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return (
    <span ref={ref} className="tabular-nums" aria-label={format(props, to)}>
      <span aria-hidden="true">{format(props, value)}</span>
    </span>
  )
}

export function MetricValue({ metric }: { metric: Metric }) {
  return metric.count ? <CountUp {...metric.count} /> : <>{metric.text}</>
}
