'use client'

import { motion } from 'motion/react'
import { GitCommit, GitFork, Star, Users } from 'lucide-react'
import { Github, Linkedin } from './brand-icons'
import { Counter } from './counter'
import { Reveal, SectionHeading } from './section'
import { usePortfolio } from '@/lib/portfolio-context'

const statIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GitCommit,
  Star,
  GitFork,
  Users,
}

// deterministic pseudo-random contribution levels (no hydration mismatch)
const weeks = 52
const days = 7
const contributions = Array.from({ length: weeks * days }, (_, i) => {
  const seed = (i * 73 + 17) % 100
  if (seed < 30) return 0
  if (seed < 55) return 1
  if (seed < 78) return 2
  if (seed < 92) return 3
  return 4
})

const levelColor = [
  'bg-secondary',
  'bg-primary/25',
  'bg-primary/45',
  'bg-primary/70',
  'bg-primary',
]

export function GithubStats() {
  const { data } = usePortfolio()
  const { githubStats, githubLanguages, githubUsername, personal, social } = data

  return (
    <section id="github" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="Activity"
        title="Committed to the craft, daily"
        description="A snapshot of my open-source cadence, most-used languages, and professional presence."
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Contribution graph */}
        <Reveal className="glass rounded-2xl p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Github className="h-5 w-5 text-primary" />
              <span className="font-mono text-sm">@{githubUsername}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              <Counter to={githubStats[0]?.to ?? 0} suffix="+ contributions" />
            </span>
          </div>

          <div className="overflow-x-auto pb-2">
            <div
              className="grid w-max grid-flow-col gap-1"
              style={{ gridTemplateRows: `repeat(${days}, minmax(0, 1fr))` }}
            >
              {contributions.map((lvl, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: (i % weeks) * 0.006 }}
                  className={`h-3 w-3 rounded-[3px] ${levelColor[lvl]}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground">
            <span>Less</span>
            {levelColor.map((c, i) => (
              <span key={i} className={`h-3 w-3 rounded-[3px] ${c}`} />
            ))}
            <span>More</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {githubStats.map((s) => {
              const Icon = statIconMap[s.iconKey] || GitCommit
              return (
                <div
                  key={s.label}
                  className="rounded-xl border border-border bg-secondary/30 p-4"
                >
                  <Icon className="h-4 w-4 text-primary" />
                  <div className="mt-2 font-mono text-2xl font-semibold text-gradient">
                    <Counter to={s.to} suffix={s.suffix} />
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>

        <div className="grid gap-6">
          {/* Languages */}
          <Reveal delay={0.1} className="glass rounded-2xl p-6">
            <h3 className="font-medium">Most used languages</h3>
            <div className="mt-4 flex h-3 overflow-hidden rounded-full">
              {githubLanguages.map((l) => (
                <motion.div
                  key={l.name}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${l.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  style={{ background: l.color }}
                />
              ))}
            </div>
            <ul className="mt-4 grid gap-2.5">
              {githubLanguages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: l.color }}
                  />
                  <span className="truncate">{l.name}</span>
                  <span className="ml-auto font-mono text-xs">{l.pct}%</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* LinkedIn */}
          <Reveal delay={0.15} className="glass shimmer-border rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue/15 text-blue ring-1 ring-blue/30">
                <Linkedin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">{personal.firstName} {personal.lastName}</h3>
                <p className="text-xs text-muted-foreground">
                  {personal.title}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              &ldquo;Reliable, curious, and relentless about automation — ships
              clean infrastructure and communicates clearly.&rdquo;
            </p>
            <a
              href={social.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/40 px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary/70"
            >
              <Linkedin className="h-4 w-4" />
              View LinkedIn Profile
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
