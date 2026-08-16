'use client'

import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, Download, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { Github, Linkedin } from './brand-icons'
import { useState } from 'react'
import { Reveal, SectionHeading } from './section'
import { usePortfolio } from '@/lib/portfolio-context'

const contactIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Mail,
  MapPin,
  Linkedin,
  Github,
}

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const { data } = usePortfolio()
  const channels = data.contactChannels
  const { personal } = data

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const validate = () => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Enter a valid email'
    if (form.message.trim().length < 10)
      e.message = 'Message should be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 3500)
    }, 1200)
  }

  const field =
    'w-full rounded-xl border border-border bg-secondary/30 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-2 focus:ring-primary/20'

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something reliable"
        description="Open to cloud, DevOps, and full-stack roles. Drop a message and I'll get back to you."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="grid gap-3 self-start">
          {channels.map((c) => {
            const Icon = contactIconMap[c.iconKey] || Mail
            return (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="glass group flex items-center gap-4 rounded-2xl p-4 transition-transform hover:translate-x-1"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/25 transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="font-mono text-sm">{c.value}</div>
                </div>
              </a>
            )
          })}
          <a
            href={`/${personal.resumeFileName}`}
            download
            className="glass flex items-center justify-center gap-2 rounded-2xl p-4 text-sm font-medium text-primary transition-colors hover:bg-secondary/40"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </Reveal>

        <Reveal delay={0.1} className="glass shimmer-border relative rounded-2xl p-7">
          <form onSubmit={submit} className="grid gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="sr-only">
                  Name
                </label>
                <input
                  id="name"
                  className={field}
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-destructive">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className={field}
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="message" className="sr-only">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className={`${field} resize-none`}
                placeholder="Tell me about the role or project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status !== 'idle'}
              className="glow-cyan inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.01] disabled:opacity-70"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>
          </form>

          <AnimatePresence>
            {status === 'sent' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-strong absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  className="text-teal"
                >
                  <CheckCircle2 className="h-14 w-14" />
                </motion.div>
                <h3 className="text-lg font-semibold">Message sent</h3>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Thanks for reaching out — I&apos;ll reply as soon as I can.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
