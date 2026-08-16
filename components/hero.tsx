'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { Github, Linkedin } from './brand-icons'
import { TerminalWindow } from './terminal'
import { usePortfolio } from '@/lib/portfolio-context'

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Hero() {
  const { data } = usePortfolio()
  const { personal, social, heroStack, cloudNodes, cloudEdges } = data

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 20,
  })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 20,
  })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-5 pb-16 pt-32 md:pt-36"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1.5 font-mono text-xs text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            {personal.availabilityText}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            {personal.firstName} <span className="text-gradient">{personal.lastName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-4 font-mono text-base text-primary sm:text-lg"
          >
            {personal.subtitleRoles.map((role, i) => (
              <span key={role}>
                {i > 0 && <span className="text-muted-foreground"> / </span>}
                {role}
              </span>
            ))}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={`/${personal.resumeFileName}`}
              download
              className="glow-cyan group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <button
              onClick={() => go('projects')}
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/40 px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary/70"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => go('contact')}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              Contact
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex items-center gap-4"
          >
            <div className="flex gap-2">
              <a
                href={social.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary/40 text-muted-foreground transition-colors hover:text-primary"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a
                href={social.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary/40 text-muted-foreground transition-colors hover:text-primary"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="flex flex-wrap gap-1.5">
              {heroStack.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-secondary/30 px-2 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: terminal + infra viz */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onMouseMove={onMove}
          onMouseLeave={() => {
            mx.set(0)
            my.set(0)
          }}
          style={{ perspective: 1000 }}
          className="space-y-4"
        >
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
            <TerminalWindow />
          </motion.div>

          <div className="glass relative h-56 overflow-hidden rounded-2xl p-4">
            <span className="absolute left-4 top-3 font-mono text-xs text-muted-foreground">
              cloud architecture
            </span>
            <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
              {cloudEdges.map(([a, b], i) => (
                <line
                  key={i}
                  x1={cloudNodes[a].x}
                  y1={cloudNodes[a].y}
                  x2={cloudNodes[b].x}
                  y2={cloudNodes[b].y}
                  stroke="oklch(0.78 0.14 195 / 45%)"
                  strokeWidth="0.4"
                  strokeDasharray="2 2"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="8"
                    to="0"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                </line>
              ))}
            </svg>
            {cloudNodes.map((n, i) => (
              <motion.div
                key={n.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.08, type: 'spring', stiffness: 260 }}
                className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border border-primary/30 bg-secondary/70 px-2 py-1 font-mono text-[10px] text-primary backdrop-blur-sm"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                {n.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
