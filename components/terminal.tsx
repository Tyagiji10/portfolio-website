'use client'

import { useEffect, useState } from 'react'
import { usePortfolio } from '@/lib/portfolio-context'

type Line = { prompt?: string; text: string; kind?: 'cmd' | 'out' | 'ok' }

export function TerminalWindow() {
  const { data } = usePortfolio()
  const script = data.terminalScript as Line[]

  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [done, setDone] = useState<Line[]>([])

  // Reset animation when script data changes
  useEffect(() => {
    setDone([])
    setLineIndex(0)
    setCharIndex(0)
  }, [script])

  useEffect(() => {
    if (lineIndex >= script.length) {
      const restart = setTimeout(() => {
        setDone([])
        setLineIndex(0)
        setCharIndex(0)
      }, 4000)
      return () => clearTimeout(restart)
    }
    const current = script[lineIndex]
    if (charIndex < current.text.length) {
      const speed = current.kind === 'cmd' ? 42 : 12
      const t = setTimeout(() => setCharIndex((c) => c + 1), speed)
      return () => clearTimeout(t)
    }
    const pause = current.kind === 'cmd' ? 360 : 120
    const t = setTimeout(() => {
      setDone((d) => [...d, current])
      setLineIndex((i) => i + 1)
      setCharIndex(0)
    }, pause)
    return () => clearTimeout(t)
  }, [lineIndex, charIndex, script])

  const active = script[lineIndex]

  const color = (kind?: string) =>
    kind === 'ok'
      ? 'text-teal'
      : kind === 'cmd'
        ? 'text-foreground'
        : 'text-muted-foreground'

  return (
    <div className="glass-strong shimmer-border overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-border/70 bg-secondary/40 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-destructive/80" />
        <span className="h-3 w-3 rounded-full bg-[oklch(0.8_0.15_85)]" />
        <span className="h-3 w-3 rounded-full bg-teal" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">
          bash — production
        </span>
      </div>
      <div className="h-72 space-y-1.5 overflow-hidden p-4 font-mono text-[13px] leading-relaxed sm:text-sm">
        {done.map((l, i) => (
          <div key={i} className="flex gap-2">
            {l.prompt && <span className="text-primary">{l.prompt}</span>}
            <span className={color(l.kind)}>{l.text}</span>
          </div>
        ))}
        {active && (
          <div className="flex gap-2">
            {active.prompt && <span className="text-primary">{active.prompt}</span>}
            <span className={color(active.kind)}>
              {active.text.slice(0, charIndex)}
              <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-primary align-middle" />
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
