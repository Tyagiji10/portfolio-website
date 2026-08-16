'use client'

import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Github } from './brand-icons'
import Image from 'next/image'
import { Reveal, SectionHeading } from './section'
import { usePortfolio } from '@/lib/portfolio-context'

export function Projects() {
  const { data } = usePortfolio()
  const projects = data.projects

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Systems built to run in production"
        description="A selection of platforms and infrastructure I've designed, shipped, and operated end to end."
      />

      <div className="grid gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="glass shimmer-border group grid overflow-hidden rounded-2xl md:grid-cols-2"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden md:aspect-auto ${
                  i % 2 === 1 ? 'md:order-2' : ''
                }`}
              >
                <Image
                  src={p.image || '/placeholder.svg'}
                  alt={`${p.title} interface`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/10 to-transparent md:bg-gradient-to-r" />
              </div>

              <div className="flex flex-col justify-center gap-4 p-7">
                <div className="flex items-center gap-2">
                  {p.featured && (
                    <span className="rounded-full bg-primary/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-primary ring-1 ring-primary/25">
                      Featured
                    </span>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-border bg-secondary/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  {p.description}
                </p>

                <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3">
                  {p.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-border bg-secondary/30 px-3 py-2"
                    >
                      <div className="font-mono text-lg font-semibold text-gradient">
                        {m.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-1 flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/40 px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary/70"
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </a>
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
