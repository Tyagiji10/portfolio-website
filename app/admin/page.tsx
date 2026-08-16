'use client'

import { usePortfolio } from '@/lib/portfolio-context'
import { defaultPortfolioData, type PortfolioData, type ProjectData, type CertificationData, type SkillCategory, type TimelineEntry, type ContactChannel, type TerminalLine, type GithubStatData, type GithubLanguage, type ResumeHighlight, type AboutStat, type AboutPillar, type FooterSocial, type CloudNode } from '@/lib/portfolio-data'
import { AnimatePresence, motion } from 'motion/react'
import { useState, useEffect, useCallback } from 'react'
import {
  Check, ChevronRight, Download, Eye, Lock, RotateCcw, Save,
  User, Globe, Info, Wrench, FolderKanban, BadgeCheck, GitBranch,
  FileText, Mail, Terminal, LayoutDashboard, Plus, Trash2, X,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'

// ─── Tab definitions ─────────────────────────────────────────
const tabs = [
  { key: 'personal', label: 'Personal', icon: User },
  { key: 'social', label: 'Social', icon: Globe },
  { key: 'about', label: 'About', icon: Info },
  { key: 'skills', label: 'Skills', icon: Wrench },
  { key: 'projects', label: 'Projects', icon: FolderKanban },
  { key: 'certifications', label: 'Certifications', icon: BadgeCheck },
  { key: 'github', label: 'GitHub', icon: GitBranch },
  { key: 'resume', label: 'Resume', icon: FileText },
  { key: 'contact', label: 'Contact', icon: Mail },
  { key: 'terminal', label: 'Terminal', icon: Terminal },
] as const

type TabKey = (typeof tabs)[number]['key']

// ─── Reusable form field components ──────────────────────────

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
      {children}
    </label>
  )
}

function Input({ label, value, onChange, placeholder, type = 'text' }: {
  label: string; value: string | number; onChange: (v: string) => void; placeholder?: string; type?: string
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  )
}

function TextArea({ label, value, onChange, placeholder, rows = 3 }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number
}) {
  return (
    <div>
      <Label>{label}</Label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-none rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  )
}

function SectionCard({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`glass rounded-2xl p-6 ${className}`}>
      <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">
        <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
        {title}
      </h3>
      {children}
    </div>
  )
}

function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-dashed border-border px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
    >
      <Plus className="h-3.5 w-3.5" /> {label}
    </button>
  )
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/20 hover:text-destructive" title="Remove">
      <Trash2 className="h-4 w-4" />
    </button>
  )
}

// ─── Main Admin Page ─────────────────────────────────────────

export default function AdminPage() {
  const { data, updateData, resetData, isLoaded } = usePortfolio()
  const [draft, setDraft] = useState<PortfolioData>(data)
  const [activeTab, setActiveTab] = useState<TabKey>('personal')
  const [saved, setSaved] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState(false)

  // Sync draft when context loads from localStorage
  useEffect(() => {
    if (isLoaded) setDraft(data)
  }, [isLoaded, data])

  // ── Auth gate ──
  const handleAuth = () => {
    // Simple client-side gate — default password is "admin"
    if (password === 'admin') {
      setAuthenticated(true)
      setPasswordError(false)
    } else {
      setPasswordError(true)
    }
  }

  // ── Save / Export / Reset ──
  const handleSave = () => {
    updateData(draft)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'portfolio-data.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleReset = () => {
    if (confirm('Reset all data to defaults? This cannot be undone.')) {
      resetData()
      setDraft(defaultPortfolioData)
    }
  }

  // ── Updaters (type-safe helpers) ──
  const update = useCallback(<K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }))
  }, [])

  const updatePersonal = useCallback(<K extends keyof PortfolioData['personal']>(key: K, value: PortfolioData['personal'][K]) => {
    setDraft((prev) => ({ ...prev, personal: { ...prev.personal, [key]: value } }))
  }, [])

  const updateSocial = useCallback(<K extends keyof PortfolioData['social']>(key: K, value: PortfolioData['social'][K]) => {
    setDraft((prev) => ({ ...prev, social: { ...prev.social, [key]: value } }))
  }, [])

  // ── Password gate UI ──
  if (!authenticated) {
    return (
      <div className="relative z-50 flex min-h-svh items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="glass shimmer-border w-full max-w-md rounded-2xl p-8"
        >
          <div className="mb-6 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/25">
              <Lock className="h-8 w-8" />
            </div>
          </div>
          <h1 className="text-center text-2xl font-semibold">Admin Dashboard</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Enter the password to access the portfolio editor
          </p>
          <div className="mt-6">
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setPasswordError(false) }}
              onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
              placeholder="Password"
              className={`w-full rounded-xl border ${passwordError ? 'border-destructive' : 'border-border'} bg-secondary/30 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/20`}
            />
            {passwordError && (
              <p className="mt-1.5 text-xs text-destructive">Incorrect password. Default is &quot;admin&quot;</p>
            )}
          </div>
          <button
            onClick={handleAuth}
            className="glow-cyan mt-4 w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.01]"
          >
            Unlock Dashboard
          </button>
        </motion.div>
      </div>
    )
  }

  // ── Tab content renderer ──
  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <div className="grid gap-6">
            <SectionCard title="Identity">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="First Name" value={draft.personal.firstName} onChange={(v) => updatePersonal('firstName', v)} />
                <Input label="Last Name" value={draft.personal.lastName} onChange={(v) => updatePersonal('lastName', v)} />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Input label="Title" value={draft.personal.title} onChange={(v) => updatePersonal('title', v)} placeholder="Cloud & DevOps Engineer" />
                <Input label="Copyright Name" value={draft.personal.copyrightName} onChange={(v) => updatePersonal('copyrightName', v)} />
              </div>
            </SectionCard>

            <SectionCard title="Content">
              <Input label="Availability Text" value={draft.personal.availabilityText} onChange={(v) => updatePersonal('availabilityText', v)} />
              <div className="mt-4">
                <TextArea label="Tagline" value={draft.personal.tagline} onChange={(v) => updatePersonal('tagline', v)} rows={2} />
              </div>
              <div className="mt-4">
                <TextArea label="Meta Description (SEO)" value={draft.personal.bio} onChange={(v) => updatePersonal('bio', v)} rows={2} />
              </div>
            </SectionCard>

            <SectionCard title="Subtitle Roles">
              <div className="space-y-3">
                {draft.personal.subtitleRoles.map((role, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      value={role}
                      onChange={(e) => {
                        const roles = [...draft.personal.subtitleRoles]
                        roles[i] = e.target.value
                        updatePersonal('subtitleRoles', roles)
                      }}
                      className="flex-1 rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                    />
                    <RemoveButton onClick={() => {
                      const roles = draft.personal.subtitleRoles.filter((_, j) => j !== i)
                      updatePersonal('subtitleRoles', roles)
                    }} />
                  </div>
                ))}
              </div>
              <AddButton onClick={() => updatePersonal('subtitleRoles', [...draft.personal.subtitleRoles, ''])} label="Add Role" />
            </SectionCard>

            <SectionCard title="Hero Tech Stack Badges">
              <div className="flex flex-wrap gap-2">
                {draft.heroStack.map((tech, i) => (
                  <div key={i} className="flex items-center gap-1 rounded-lg border border-border bg-secondary/30 py-1 pl-3 pr-1">
                    <input
                      value={tech}
                      onChange={(e) => {
                        const stack = [...draft.heroStack]
                        stack[i] = e.target.value
                        update('heroStack', stack)
                      }}
                      className="w-24 bg-transparent text-sm outline-none"
                    />
                    <button
                      onClick={() => update('heroStack', draft.heroStack.filter((_, j) => j !== i))}
                      className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
              <AddButton onClick={() => update('heroStack', [...draft.heroStack, ''])} label="Add Tech" />
            </SectionCard>

            <SectionCard title="Resume File">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="File Name" value={draft.personal.resumeFileName} onChange={(v) => updatePersonal('resumeFileName', v)} placeholder="resume.pdf" />
                <Input label="Display Name" value={draft.personal.resumeDisplayName} onChange={(v) => updatePersonal('resumeDisplayName', v)} placeholder="Resume.pdf" />
              </div>
            </SectionCard>
          </div>
        )

      case 'social':
        return (
          <SectionCard title="Social Links & Contact">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="GitHub URL" value={draft.social.githubUrl} onChange={(v) => updateSocial('githubUrl', v)} placeholder="https://github.com/username" />
              <Input label="GitHub Username" value={draft.social.githubUsername} onChange={(v) => updateSocial('githubUsername', v)} />
              <Input label="LinkedIn URL" value={draft.social.linkedinUrl} onChange={(v) => updateSocial('linkedinUrl', v)} placeholder="https://linkedin.com/in/username" />
              <Input label="LinkedIn Username" value={draft.social.linkedinUsername} onChange={(v) => updateSocial('linkedinUsername', v)} />
              <Input label="Email" value={draft.social.email} onChange={(v) => updateSocial('email', v)} placeholder="you@example.com" />
              <Input label="Location" value={draft.social.location} onChange={(v) => updateSocial('location', v)} placeholder="India · Remote" />
            </div>
          </SectionCard>
        )

      case 'about':
        return (
          <div className="grid gap-6">
            <SectionCard title="Bio Paragraphs">
              <div className="space-y-4">
                {draft.aboutBio.map((para, i) => (
                  <div key={i} className="flex gap-2">
                    <textarea
                      value={para}
                      onChange={(e) => {
                        const bio = [...draft.aboutBio]
                        bio[i] = e.target.value
                        update('aboutBio', bio)
                      }}
                      rows={3}
                      className="flex-1 resize-none rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                    />
                    <RemoveButton onClick={() => update('aboutBio', draft.aboutBio.filter((_, j) => j !== i))} />
                  </div>
                ))}
              </div>
              <AddButton onClick={() => update('aboutBio', [...draft.aboutBio, ''])} label="Add Paragraph" />
            </SectionCard>

            <SectionCard title="Stats">
              <div className="space-y-4">
                {draft.aboutStats.map((stat, i) => (
                  <div key={i} className="flex items-start gap-2 rounded-xl border border-border bg-secondary/20 p-4">
                    <div className="grid flex-1 gap-3 sm:grid-cols-3">
                      <Input label="Label" value={stat.label} onChange={(v) => {
                        const stats = [...draft.aboutStats]
                        stats[i] = { ...stat, label: v }
                        update('aboutStats', stats)
                      }} />
                      <Input label="Value" value={stat.to} type="number" onChange={(v) => {
                        const stats = [...draft.aboutStats]
                        stats[i] = { ...stat, to: parseFloat(v) || 0 }
                        update('aboutStats', stats)
                      }} />
                      <Input label="Suffix" value={stat.suffix} onChange={(v) => {
                        const stats = [...draft.aboutStats]
                        stats[i] = { ...stat, suffix: v }
                        update('aboutStats', stats)
                      }} />
                    </div>
                    <RemoveButton onClick={() => update('aboutStats', draft.aboutStats.filter((_, j) => j !== i))} />
                  </div>
                ))}
              </div>
              <AddButton onClick={() => update('aboutStats', [...draft.aboutStats, { to: 0, suffix: '+', label: '' }])} label="Add Stat" />
            </SectionCard>

            <SectionCard title="Pillars (Feature Cards)">
              <div className="space-y-4">
                {draft.aboutPillars.map((pillar, i) => (
                  <div key={i} className="flex items-start gap-2 rounded-xl border border-border bg-secondary/20 p-4">
                    <div className="grid flex-1 gap-3">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Input label="Title" value={pillar.title} onChange={(v) => {
                          const p = [...draft.aboutPillars]
                          p[i] = { ...pillar, title: v }
                          update('aboutPillars', p)
                        }} />
                        <Input label="Icon Key" value={pillar.iconKey} onChange={(v) => {
                          const p = [...draft.aboutPillars]
                          p[i] = { ...pillar, iconKey: v }
                          update('aboutPillars', p)
                        }} placeholder="Cloud, GitBranch, ShieldCheck, Server" />
                      </div>
                      <TextArea label="Body" value={pillar.body} onChange={(v) => {
                        const p = [...draft.aboutPillars]
                        p[i] = { ...pillar, body: v }
                        update('aboutPillars', p)
                      }} rows={2} />
                    </div>
                    <RemoveButton onClick={() => update('aboutPillars', draft.aboutPillars.filter((_, j) => j !== i))} />
                  </div>
                ))}
              </div>
              <AddButton onClick={() => update('aboutPillars', [...draft.aboutPillars, { iconKey: 'Cloud', title: '', body: '' }])} label="Add Pillar" />
            </SectionCard>
          </div>
        )

      case 'skills':
        return (
          <div className="grid gap-6">
            {draft.skillCategories.map((cat, ci) => (
              <SectionCard key={ci} title={cat.label || 'New Category'}>
                <div className="mb-4 grid gap-3 sm:grid-cols-2">
                  <Input label="Category Key" value={cat.key} onChange={(v) => {
                    const cats = [...draft.skillCategories]
                    cats[ci] = { ...cat, key: v }
                    update('skillCategories', cats)
                  }} />
                  <Input label="Category Label" value={cat.label} onChange={(v) => {
                    const cats = [...draft.skillCategories]
                    cats[ci] = { ...cat, label: v }
                    update('skillCategories', cats)
                  }} />
                </div>

                <div className="space-y-3">
                  {cat.skills.map((skill, si) => (
                    <div key={si} className="flex items-center gap-2">
                      <input
                        value={skill.name}
                        onChange={(e) => {
                          const cats = [...draft.skillCategories]
                          const skills = [...cats[ci].skills]
                          skills[si] = { ...skill, name: e.target.value }
                          cats[ci] = { ...cat, skills }
                          update('skillCategories', cats)
                        }}
                        placeholder="Skill name"
                        className="flex-1 rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={skill.level}
                          onChange={(e) => {
                            const cats = [...draft.skillCategories]
                            const skills = [...cats[ci].skills]
                            skills[si] = { ...skill, level: parseInt(e.target.value) }
                            cats[ci] = { ...cat, skills }
                            update('skillCategories', cats)
                          }}
                          className="w-24 accent-[var(--primary)]"
                        />
                        <span className="w-10 font-mono text-xs text-primary">{skill.level}%</span>
                      </div>
                      <RemoveButton onClick={() => {
                        const cats = [...draft.skillCategories]
                        cats[ci] = { ...cat, skills: cat.skills.filter((_, j) => j !== si) }
                        update('skillCategories', cats)
                      }} />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <AddButton onClick={() => {
                    const cats = [...draft.skillCategories]
                    cats[ci] = { ...cat, skills: [...cat.skills, { name: '', level: 50 }] }
                    update('skillCategories', cats)
                  }} label="Add Skill" />
                  <button
                    onClick={() => update('skillCategories', draft.skillCategories.filter((_, j) => j !== ci))}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-dashed border-destructive/40 px-4 py-2.5 text-sm text-destructive transition-colors hover:bg-destructive/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove Category
                  </button>
                </div>
              </SectionCard>
            ))}
            <button
              onClick={() => update('skillCategories', [...draft.skillCategories, { key: '', label: '', skills: [] }])}
              className="glass flex items-center justify-center gap-2 rounded-2xl p-6 text-sm font-medium text-primary transition-colors hover:bg-secondary/40"
            >
              <Plus className="h-4 w-4" /> Add Category
            </button>
          </div>
        )

      case 'projects':
        return (
          <div className="grid gap-6">
            {draft.projects.map((project, pi) => (
              <SectionCard key={pi} title={project.title || 'New Project'}>
                <div className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="Title" value={project.title} onChange={(v) => {
                      const p = [...draft.projects]; p[pi] = { ...project, title: v }; update('projects', p)
                    }} />
                    <Input label="Image Path" value={project.image} onChange={(v) => {
                      const p = [...draft.projects]; p[pi] = { ...project, image: v }; update('projects', p)
                    }} placeholder="/projects/my-project.png" />
                  </div>
                  <TextArea label="Description" value={project.description} onChange={(v) => {
                    const p = [...draft.projects]; p[pi] = { ...project, description: v }; update('projects', p)
                  }} rows={2} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="GitHub URL" value={project.github} onChange={(v) => {
                      const p = [...draft.projects]; p[pi] = { ...project, github: v }; update('projects', p)
                    }} />
                    <Input label="Demo URL" value={project.demo} onChange={(v) => {
                      const p = [...draft.projects]; p[pi] = { ...project, demo: v }; update('projects', p)
                    }} />
                  </div>

                  <div>
                    <Label>Tags</Label>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, ti) => (
                        <div key={ti} className="flex items-center gap-1 rounded-lg border border-border bg-secondary/30 py-1 pl-3 pr-1">
                          <input value={tag} onChange={(e) => {
                            const p = [...draft.projects]; const tags = [...project.tags]; tags[ti] = e.target.value
                            p[pi] = { ...project, tags }; update('projects', p)
                          }} className="w-20 bg-transparent text-sm outline-none" />
                          <button onClick={() => {
                            const p = [...draft.projects]; p[pi] = { ...project, tags: project.tags.filter((_, j) => j !== ti) }; update('projects', p)
                          }} className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:text-destructive"><X className="h-3 w-3" /></button>
                        </div>
                      ))}
                      <button onClick={() => {
                        const p = [...draft.projects]; p[pi] = { ...project, tags: [...project.tags, ''] }; update('projects', p)
                      }} className="rounded-lg border border-dashed border-border px-3 py-1 text-xs text-muted-foreground hover:text-primary"><Plus className="inline h-3 w-3" /> Tag</button>
                    </div>
                  </div>

                  <div>
                    <Label>Features</Label>
                    <div className="space-y-2">
                      {project.features.map((feat, fi) => (
                        <div key={fi} className="flex items-center gap-2">
                          <input value={feat} onChange={(e) => {
                            const p = [...draft.projects]; const feats = [...project.features]; feats[fi] = e.target.value
                            p[pi] = { ...project, features: feats }; update('projects', p)
                          }} className="flex-1 rounded-xl border border-border bg-secondary/30 px-4 py-2 text-sm outline-none focus:border-primary/60" />
                          <RemoveButton onClick={() => {
                            const p = [...draft.projects]; p[pi] = { ...project, features: project.features.filter((_, j) => j !== fi) }; update('projects', p)
                          }} />
                        </div>
                      ))}
                    </div>
                    <AddButton onClick={() => {
                      const p = [...draft.projects]; p[pi] = { ...project, features: [...project.features, ''] }; update('projects', p)
                    }} label="Add Feature" />
                  </div>

                  <div>
                    <Label>Metrics</Label>
                    <div className="space-y-2">
                      {project.metrics.map((m, mi) => (
                        <div key={mi} className="flex items-center gap-2">
                          <input value={m.label} onChange={(e) => {
                            const p = [...draft.projects]; const metrics = [...project.metrics]
                            metrics[mi] = { ...m, label: e.target.value }; p[pi] = { ...project, metrics }; update('projects', p)
                          }} placeholder="Label" className="flex-1 rounded-xl border border-border bg-secondary/30 px-4 py-2 text-sm outline-none focus:border-primary/60" />
                          <input value={m.value} onChange={(e) => {
                            const p = [...draft.projects]; const metrics = [...project.metrics]
                            metrics[mi] = { ...m, value: e.target.value }; p[pi] = { ...project, metrics }; update('projects', p)
                          }} placeholder="Value" className="w-28 rounded-xl border border-border bg-secondary/30 px-4 py-2 text-sm outline-none focus:border-primary/60" />
                          <RemoveButton onClick={() => {
                            const p = [...draft.projects]; p[pi] = { ...project, metrics: project.metrics.filter((_, j) => j !== mi) }; update('projects', p)
                          }} />
                        </div>
                      ))}
                    </div>
                    <AddButton onClick={() => {
                      const p = [...draft.projects]; p[pi] = { ...project, metrics: [...project.metrics, { label: '', value: '' }] }; update('projects', p)
                    }} label="Add Metric" />
                  </div>

                  <div className="flex items-center gap-3">
                    <label className="flex cursor-pointer items-center gap-2 text-sm">
                      <input type="checkbox" checked={!!project.featured} onChange={(e) => {
                        const p = [...draft.projects]; p[pi] = { ...project, featured: e.target.checked }; update('projects', p)
                      }} className="accent-[var(--primary)]" />
                      Featured Project
                    </label>
                    <button onClick={() => update('projects', draft.projects.filter((_, j) => j !== pi))}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-dashed border-destructive/40 px-4 py-2 text-sm text-destructive hover:bg-destructive/10"
                    ><Trash2 className="h-3.5 w-3.5" /> Remove Project</button>
                  </div>
                </div>
              </SectionCard>
            ))}
            <button onClick={() => update('projects', [...draft.projects, { title: '', description: '', image: '', tags: [], features: [], metrics: [], github: '', demo: '#' }])}
              className="glass flex items-center justify-center gap-2 rounded-2xl p-6 text-sm font-medium text-primary transition-colors hover:bg-secondary/40"
            ><Plus className="h-4 w-4" /> Add Project</button>
          </div>
        )

      case 'certifications':
        return (
          <SectionCard title="Certifications">
            <div className="space-y-4">
              {draft.certifications.map((cert, i) => (
                <div key={i} className="flex items-start gap-2 rounded-xl border border-border bg-secondary/20 p-4">
                  <div className="grid flex-1 gap-3 sm:grid-cols-4">
                    <Input label="Title" value={cert.title} onChange={(v) => {
                      const c = [...draft.certifications]; c[i] = { ...cert, title: v }; update('certifications', c)
                    }} />
                    <Input label="Issuer" value={cert.issuer} onChange={(v) => {
                      const c = [...draft.certifications]; c[i] = { ...cert, issuer: v }; update('certifications', c)
                    }} />
                    <Input label="Year" value={cert.year} onChange={(v) => {
                      const c = [...draft.certifications]; c[i] = { ...cert, year: v }; update('certifications', c)
                    }} />
                    <Input label="Accent (CSS var)" value={cert.accentVar} onChange={(v) => {
                      const c = [...draft.certifications]; c[i] = { ...cert, accentVar: v }; update('certifications', c)
                    }} placeholder="var(--blue)" />
                  </div>
                  <RemoveButton onClick={() => update('certifications', draft.certifications.filter((_, j) => j !== i))} />
                </div>
              ))}
            </div>
            <AddButton onClick={() => update('certifications', [...draft.certifications, { title: '', issuer: '', year: new Date().getFullYear().toString(), accentVar: 'var(--blue)' }])} label="Add Certification" />
          </SectionCard>
        )

      case 'github':
        return (
          <div className="grid gap-6">
            <SectionCard title="GitHub Profile">
              <Input label="GitHub Username" value={draft.githubUsername} onChange={(v) => update('githubUsername', v)} />
            </SectionCard>

            <SectionCard title="Stats">
              <div className="space-y-4">
                {draft.githubStats.map((stat, i) => (
                  <div key={i} className="flex items-start gap-2 rounded-xl border border-border bg-secondary/20 p-4">
                    <div className="grid flex-1 gap-3 sm:grid-cols-4">
                      <Input label="Label" value={stat.label} onChange={(v) => {
                        const s = [...draft.githubStats]; s[i] = { ...stat, label: v }; update('githubStats', s)
                      }} />
                      <Input label="Value" value={stat.to} type="number" onChange={(v) => {
                        const s = [...draft.githubStats]; s[i] = { ...stat, to: parseInt(v) || 0 }; update('githubStats', s)
                      }} />
                      <Input label="Suffix" value={stat.suffix} onChange={(v) => {
                        const s = [...draft.githubStats]; s[i] = { ...stat, suffix: v }; update('githubStats', s)
                      }} />
                      <Input label="Icon Key" value={stat.iconKey} onChange={(v) => {
                        const s = [...draft.githubStats]; s[i] = { ...stat, iconKey: v }; update('githubStats', s)
                      }} placeholder="GitCommit, Star, GitFork, Users" />
                    </div>
                    <RemoveButton onClick={() => update('githubStats', draft.githubStats.filter((_, j) => j !== i))} />
                  </div>
                ))}
              </div>
              <AddButton onClick={() => update('githubStats', [...draft.githubStats, { iconKey: 'Star', to: 0, suffix: '', label: '' }])} label="Add Stat" />
            </SectionCard>

            <SectionCard title="Languages">
              <div className="space-y-3">
                {draft.githubLanguages.map((lang, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input value={lang.name} onChange={(e) => {
                      const l = [...draft.githubLanguages]; l[i] = { ...lang, name: e.target.value }; update('githubLanguages', l)
                    }} placeholder="Language" className="flex-1 rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm outline-none focus:border-primary/60" />
                    <input type="number" value={lang.pct} onChange={(e) => {
                      const l = [...draft.githubLanguages]; l[i] = { ...lang, pct: parseInt(e.target.value) || 0 }; update('githubLanguages', l)
                    }} className="w-20 rounded-xl border border-border bg-secondary/30 px-3 py-2.5 text-sm outline-none focus:border-primary/60" />
                    <span className="text-xs text-muted-foreground">%</span>
                    <input value={lang.color} onChange={(e) => {
                      const l = [...draft.githubLanguages]; l[i] = { ...lang, color: e.target.value }; update('githubLanguages', l)
                    }} placeholder="var(--blue)" className="w-36 rounded-xl border border-border bg-secondary/30 px-3 py-2.5 text-sm outline-none focus:border-primary/60" />
                    <RemoveButton onClick={() => update('githubLanguages', draft.githubLanguages.filter((_, j) => j !== i))} />
                  </div>
                ))}
              </div>
              <AddButton onClick={() => update('githubLanguages', [...draft.githubLanguages, { name: '', pct: 0, color: 'var(--blue)' }])} label="Add Language" />
            </SectionCard>
          </div>
        )

      case 'resume':
        return (
          <div className="grid gap-6">
            <SectionCard title="Highlights">
              <div className="space-y-4">
                {draft.resumeHighlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 rounded-xl border border-border bg-secondary/20 p-4">
                    <div className="grid flex-1 gap-3 sm:grid-cols-4">
                      <Input label="Label" value={h.label} onChange={(v) => {
                        const hl = [...draft.resumeHighlights]; hl[i] = { ...h, label: v }; update('resumeHighlights', hl)
                      }} />
                      <Input label="Value" value={h.value} type="number" onChange={(v) => {
                        const hl = [...draft.resumeHighlights]; hl[i] = { ...h, value: parseFloat(v) || 0 }; update('resumeHighlights', hl)
                      }} />
                      <Input label="Suffix" value={h.suffix} onChange={(v) => {
                        const hl = [...draft.resumeHighlights]; hl[i] = { ...h, suffix: v }; update('resumeHighlights', hl)
                      }} />
                      <Input label="Icon Key" value={h.iconKey} onChange={(v) => {
                        const hl = [...draft.resumeHighlights]; hl[i] = { ...h, iconKey: v }; update('resumeHighlights', hl)
                      }} placeholder="Sparkles, Briefcase, GraduationCap" />
                    </div>
                    <RemoveButton onClick={() => update('resumeHighlights', draft.resumeHighlights.filter((_, j) => j !== i))} />
                  </div>
                ))}
              </div>
              <AddButton onClick={() => update('resumeHighlights', [...draft.resumeHighlights, { iconKey: 'Sparkles', label: '', value: 0, suffix: '' }])} label="Add Highlight" />
            </SectionCard>

            <SectionCard title="Timeline">
              <div className="space-y-4">
                {draft.resumeTimeline.map((entry, i) => (
                  <div key={i} className="flex items-start gap-2 rounded-xl border border-border bg-secondary/20 p-4">
                    <div className="grid flex-1 gap-3">
                      <div className="grid gap-3 sm:grid-cols-3">
                        <Input label="Role" value={entry.role} onChange={(v) => {
                          const t = [...draft.resumeTimeline]; t[i] = { ...entry, role: v }; update('resumeTimeline', t)
                        }} />
                        <Input label="Organization" value={entry.org} onChange={(v) => {
                          const t = [...draft.resumeTimeline]; t[i] = { ...entry, org: v }; update('resumeTimeline', t)
                        }} />
                        <Input label="Period" value={entry.period} onChange={(v) => {
                          const t = [...draft.resumeTimeline]; t[i] = { ...entry, period: v }; update('resumeTimeline', t)
                        }} placeholder="2023 — Present" />
                      </div>
                      <TextArea label="Detail" value={entry.detail} onChange={(v) => {
                        const t = [...draft.resumeTimeline]; t[i] = { ...entry, detail: v }; update('resumeTimeline', t)
                      }} rows={2} />
                    </div>
                    <RemoveButton onClick={() => update('resumeTimeline', draft.resumeTimeline.filter((_, j) => j !== i))} />
                  </div>
                ))}
              </div>
              <AddButton onClick={() => update('resumeTimeline', [...draft.resumeTimeline, { role: '', org: '', period: '', detail: '' }])} label="Add Timeline Entry" />
            </SectionCard>
          </div>
        )

      case 'contact':
        return (
          <SectionCard title="Contact Channels">
            <div className="space-y-4">
              {draft.contactChannels.map((ch, i) => (
                <div key={i} className="flex items-start gap-2 rounded-xl border border-border bg-secondary/20 p-4">
                  <div className="grid flex-1 gap-3 sm:grid-cols-4">
                    <Input label="Label" value={ch.label} onChange={(v) => {
                      const c = [...draft.contactChannels]; c[i] = { ...ch, label: v }; update('contactChannels', c)
                    }} />
                    <Input label="Display Value" value={ch.value} onChange={(v) => {
                      const c = [...draft.contactChannels]; c[i] = { ...ch, value: v }; update('contactChannels', c)
                    }} />
                    <Input label="Link (href)" value={ch.href} onChange={(v) => {
                      const c = [...draft.contactChannels]; c[i] = { ...ch, href: v }; update('contactChannels', c)
                    }} />
                    <Input label="Icon Key" value={ch.iconKey} onChange={(v) => {
                      const c = [...draft.contactChannels]; c[i] = { ...ch, iconKey: v }; update('contactChannels', c)
                    }} placeholder="Mail, Linkedin, Github, MapPin" />
                  </div>
                  <RemoveButton onClick={() => update('contactChannels', draft.contactChannels.filter((_, j) => j !== i))} />
                </div>
              ))}
            </div>
            <AddButton onClick={() => update('contactChannels', [...draft.contactChannels, { iconKey: 'Mail', label: '', value: '', href: '' }])} label="Add Channel" />
          </SectionCard>
        )

      case 'terminal':
        return (
          <SectionCard title="Terminal Script Lines">
            <p className="mb-4 text-xs text-muted-foreground">
              Each line can have a prompt (like &quot;$&quot;), text content, and a kind: <code className="rounded bg-secondary/50 px-1.5 py-0.5">cmd</code> (command), <code className="rounded bg-secondary/50 px-1.5 py-0.5">out</code> (output), or <code className="rounded bg-secondary/50 px-1.5 py-0.5">ok</code> (success).
            </p>
            <div className="space-y-3">
              {draft.terminalScript.map((line, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input value={line.prompt || ''} onChange={(e) => {
                    const s = [...draft.terminalScript]; s[i] = { ...line, prompt: e.target.value || undefined }; update('terminalScript', s)
                  }} placeholder="$" className="w-12 rounded-lg border border-border bg-secondary/30 px-2 py-2 text-center font-mono text-sm outline-none focus:border-primary/60" />
                  <input value={line.text} onChange={(e) => {
                    const s = [...draft.terminalScript]; s[i] = { ...line, text: e.target.value }; update('terminalScript', s)
                  }} placeholder="Command or output text" className="flex-1 rounded-xl border border-border bg-secondary/30 px-4 py-2 font-mono text-sm outline-none focus:border-primary/60" />
                  <select value={line.kind || 'out'} onChange={(e) => {
                    const s = [...draft.terminalScript]; s[i] = { ...line, kind: e.target.value as 'cmd' | 'out' | 'ok' }; update('terminalScript', s)
                  }} className="rounded-lg border border-border bg-secondary/30 px-2 py-2 text-sm outline-none focus:border-primary/60">
                    <option value="cmd">cmd</option>
                    <option value="out">out</option>
                    <option value="ok">ok</option>
                  </select>
                  <RemoveButton onClick={() => update('terminalScript', draft.terminalScript.filter((_, j) => j !== i))} />
                </div>
              ))}
            </div>
            <AddButton onClick={() => update('terminalScript', [...draft.terminalScript, { prompt: '$', text: '', kind: 'cmd' }])} label="Add Line" />
          </SectionCard>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-svh">
      {/* Top bar */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-strong fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-3 sm:px-6"
      >
        <div className="flex items-center gap-3">
          <Link href="/" className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/25 transition-transform hover:scale-105">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2">
            <LayoutDashboard className="h-5 w-5 text-primary" />
            <h1 className="font-mono text-sm font-semibold">
              <span className="hidden sm:inline">Portfolio </span>Admin
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={handleExport} className="hidden items-center gap-1.5 rounded-xl border border-border bg-secondary/40 px-3 py-2 text-xs font-medium transition-colors hover:bg-secondary/70 sm:inline-flex">
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
          <button onClick={handleReset} className="hidden items-center gap-1.5 rounded-xl border border-border bg-secondary/40 px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground sm:inline-flex">
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button onClick={() => window.open('/', '_blank')} className="hidden items-center gap-1.5 rounded-xl border border-border bg-secondary/40 px-3 py-2 text-xs font-medium transition-colors hover:bg-secondary/70 sm:inline-flex">
            <Eye className="h-3.5 w-3.5" /> Preview
          </button>
          <button
            onClick={handleSave}
            className="glow-cyan inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            {saved ? <><Check className="h-3.5 w-3.5" /> Saved!</> : <><Save className="h-3.5 w-3.5" /> Save</>}
          </button>
        </div>
      </motion.header>

      <div className="flex pt-[60px]">
        {/* Sidebar — desktop */}
        <motion.aside
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-strong fixed bottom-0 left-0 top-[60px] z-40 hidden w-56 overflow-y-auto border-r border-border p-3 lg:block"
        >
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  activeTab === tab.key
                    ? 'bg-primary/12 text-primary ring-1 ring-primary/25'
                    : 'text-muted-foreground hover:bg-secondary/40 hover:text-foreground'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
                {activeTab === tab.key && <ChevronRight className="ml-auto h-3.5 w-3.5" />}
              </button>
            ))}
          </nav>

          {/* Mobile-only actions in sidebar */}
          <div className="mt-6 space-y-2 border-t border-border pt-4 sm:hidden">
            <button onClick={handleExport} className="flex w-full items-center gap-2 rounded-xl border border-border bg-secondary/40 px-3 py-2 text-xs text-muted-foreground hover:text-foreground">
              <Download className="h-3.5 w-3.5" /> Export JSON
            </button>
            <button onClick={handleReset} className="flex w-full items-center gap-2 rounded-xl border border-border bg-secondary/40 px-3 py-2 text-xs text-muted-foreground hover:text-foreground">
              <RotateCcw className="h-3.5 w-3.5" /> Reset to Defaults
            </button>
          </div>
        </motion.aside>

        {/* Mobile tab bar */}
        <div className="fixed inset-x-0 top-[60px] z-40 overflow-x-auto border-b border-border bg-background/80 backdrop-blur-lg lg:hidden">
          <div className="flex w-max gap-1 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-primary/12 text-primary ring-1 ring-primary/25'
                    : 'text-muted-foreground'
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 px-4 pb-16 pt-6 lg:ml-56 lg:px-8 mt-12 lg:mt-0">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-4xl"
          >
            <div className="mb-6 flex items-center gap-3">
              {(() => {
                const tab = tabs.find((t) => t.key === activeTab)!
                return (
                  <>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/25">
                      <tab.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">{tab.label}</h2>
                      <p className="text-xs text-muted-foreground">Edit your {tab.label.toLowerCase()} information</p>
                    </div>
                  </>
                )
              })()}
            </div>

            {renderTabContent()}
          </motion.div>
        </main>
      </div>

      {/* Mobile floating save button */}
      <div className="fixed bottom-4 right-4 z-50 flex gap-2 sm:hidden">
        <button onClick={handleExport} className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary/80 text-muted-foreground shadow-lg backdrop-blur-lg">
          <Download className="h-4 w-4" />
        </button>
        <button
          onClick={handleSave}
          className="glow-cyan flex h-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground shadow-lg"
        >
          {saved ? <><Check className="h-4 w-4" /> Saved!</> : <><Save className="h-4 w-4" /> Save</>}
        </button>
      </div>
    </div>
  )
}
