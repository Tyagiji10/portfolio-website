'use client'

import { Cloud, GitBranch, Server, ShieldCheck } from 'lucide-react'
import { Counter } from './counter'
import { Reveal, SectionHeading } from './section'
import { usePortfolio } from '@/lib/portfolio-context'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cloud,
  GitBranch,
  ShieldCheck,
  Server,
}

export function About() {
  const { data } = usePortfolio()
  const { aboutStats, aboutPillars, aboutBio } = data

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="About"
        title="Engineering that scales with intent"
        description="I bridge software development and infrastructure — writing the code and running the platforms that keep it fast, secure, and always on."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="glass rounded-2xl p-7">
          {aboutBio.map((paragraph, i) => (
            <p key={i} className={`${i > 0 ? 'mt-4' : ''} leading-relaxed text-muted-foreground`}>
              {paragraph}
            </p>
          ))}

          <div className="mt-8 grid grid-cols-2 gap-4">
            {aboutStats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-border bg-secondary/30 p-4"
              >
                <div className="font-mono text-3xl font-semibold text-gradient">
                  <Counter to={s.to} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {aboutPillars.map((p, i) => {
            const Icon = iconMap[p.iconKey] || Cloud
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="group glass shimmer-border h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/25 transition-transform group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-medium">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
