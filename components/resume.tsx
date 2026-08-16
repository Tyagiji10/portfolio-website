'use client'

import { motion } from 'motion/react'
import { Briefcase, Download, FileText, GraduationCap, Sparkles } from 'lucide-react'
import { Counter } from './counter'
import { Reveal, SectionHeading } from './section'
import { usePortfolio } from '@/lib/portfolio-context'

const highlightIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Briefcase,
  GraduationCap,
}

export function Resume() {
  const { data } = usePortfolio()
  const { resumeHighlights, resumeTimeline, personal } = data

  return (
    <section id="resume" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="Resume"
        title="The short version, ready to download"
        description="An ATS-optimized resume summarizing my experience, skills, and impact."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="glass shimmer-border flex flex-col justify-between rounded-2xl p-7">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/25">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium">{personal.resumeDisplayName}</h3>
                <p className="text-xs text-muted-foreground">
                  Updated recently · 1 page
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {resumeHighlights.map((h) => {
                const Icon = highlightIconMap[h.iconKey] || Sparkles
                return (
                  <div
                    key={h.label}
                    className="rounded-xl border border-border bg-secondary/30 p-3 text-center"
                  >
                    <Icon className="mx-auto h-4 w-4 text-primary" />
                    <div className="mt-2 font-mono text-lg font-semibold text-gradient">
                      <Counter to={h.value} suffix={h.suffix} />
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {h.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <motion.a
            href={`/${personal.resumeFileName}`}
            download
            whileTap={{ scale: 0.96 }}
            className="glow-cyan mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </motion.a>
        </Reveal>

        <Reveal delay={0.1} className="glass rounded-2xl p-7">
          <ol className="relative space-y-8 border-l border-border pl-6">
            {resumeTimeline.map((t) => (
              <li key={t.role} className="relative">
                <span className="absolute -left-[27px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-medium">{t.role}</h4>
                  <span className="font-mono text-xs text-primary">
                    {t.period}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{t.org}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {t.detail}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
