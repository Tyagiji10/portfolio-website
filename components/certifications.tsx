'use client'

import { motion } from 'motion/react'
import { BadgeCheck, ExternalLink } from 'lucide-react'
import { Reveal, SectionHeading } from './section'
import { usePortfolio } from '@/lib/portfolio-context'

export function Certifications() {
  const { data } = usePortfolio()
  const certs = data.certifications

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24"
    >
      <SectionHeading
        eyebrow="Certifications"
        title="Credentials that back the work"
        description="Continuous learning across cloud, security, and AI — verified and always current."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.06}>
            <motion.a
              href="#"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="glass group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6"
            >
              <div
                className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-60"
                style={{ background: c.accentVar }}
              />
              <div className="flex items-start justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl ring-1"
                  style={{
                    background: `color-mix(in oklch, ${c.accentVar} 15%, transparent)`,
                    color: c.accentVar,
                    borderColor: c.accentVar,
                  }}
                >
                  <BadgeCheck className="h-5 w-5" />
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>

              <div className="mt-6">
                <h3 className="text-balance font-medium leading-snug">
                  {c.title}
                </h3>
                <div className="mt-2 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span>{c.issuer}</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                  <span>{c.year}</span>
                </div>
              </div>
            </motion.a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
