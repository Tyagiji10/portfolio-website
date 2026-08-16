'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Reveal, SectionHeading } from './section'
import { usePortfolio } from '@/lib/portfolio-context'

export function Skills() {
  const { data } = usePortfolio()
  const categories = data.skillCategories
  const [active, setActive] = useState<string>('all')

  const allSkills = categories.flatMap((c) =>
    c.skills.map((s) => ({ ...s, cat: c.key, catLabel: c.label })),
  )

  const filtered =
    active === 'all' ? allSkills : allSkills.filter((s) => s.cat === active)

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="Skills"
        title="A full-stack cloud toolkit"
        description="Filter by discipline to explore the technologies I use to design, ship, and operate production systems."
      />

      <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
        {[{ key: 'all', label: 'All' }, ...categories].map((c) => (
          <button
            key={c.key}
            onClick={() => setActive(c.key)}
            className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active === c.key
                ? 'text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {active === c.key && (
              <motion.span
                layoutId="skill-pill"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{c.label}</span>
          </button>
        ))}
      </Reveal>

      <div className="glass rounded-2xl p-6 sm:p-8">
        <motion.div layout className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((s) => (
              <motion.div
                key={s.name}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-2 font-medium">
                    {s.name}
                    <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {s.catLabel}
                    </span>
                  </span>
                  <span className="font-mono text-sm text-primary">
                    {s.level}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{
                      background:
                        'linear-gradient(90deg, var(--teal), var(--cyan), var(--blue))',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
