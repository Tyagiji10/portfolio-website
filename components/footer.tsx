'use client'

import { Heart, Mail, Terminal } from 'lucide-react'
import { Github, Linkedin } from './brand-icons'
import { usePortfolio } from '@/lib/portfolio-context'

const footerIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Github,
  Linkedin,
  Mail,
}

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Footer() {
  const { data } = usePortfolio()
  const { footerNav, footerSocials, footerBuiltWith, personal } = data

  return (
    <footer className="relative mx-auto max-w-6xl px-5 pb-10 pt-8">
      <div className="glass overflow-hidden rounded-2xl p-8">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-mono text-sm font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary ring-1 ring-primary/30">
                <Terminal className="h-4 w-4" />
              </span>
              {personal.firstName.toLowerCase()}@cloud<span className="text-primary">:~$</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {personal.title} building resilient infrastructure and
              high-performance applications. Always shipping, always automating.
            </p>
            <div className="mt-5 flex gap-2">
              {footerSocials.map((s) => {
                const Icon = footerIconMap[s.iconKey] || Mail
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary/40 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Navigate
            </h4>
            <ul className="mt-4 grid gap-2">
              {footerNav.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => go(n.id)}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Built with
            </h4>
            <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
              {footerBuiltWith.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {personal.copyrightName}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed &amp; built with{' '}
            <Heart className="h-3.5 w-3.5 text-primary" /> and a lot of coffee.
          </p>
        </div>
      </div>
    </footer>
  )
}
