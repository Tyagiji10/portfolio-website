'use client'

import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

export function Counter({
  to,
  suffix = '',
  prefix = '',
  duration = 1.6,
}: {
  to: number
  suffix?: string
  prefix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  const display = Number.isInteger(to) ? Math.round(value) : value.toFixed(1)

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
