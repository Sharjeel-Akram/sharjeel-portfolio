'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, Calendar, ChevronDown, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

type ExperienceItem = {
  role: string
  company: string
  subtitle?: string
  duration: string
  location: string
  isCurrent: boolean
  achievements: string[]
}

const experiences: ExperienceItem[] = [
  {
    role: 'Software Engineer',
    company: 'Expertflow',
    subtitle: 'Chat, Voice, Video Contact Center Solutions',
    duration: 'Feb 2024 – Present',
    location: 'Lahore, Pakistan',
    isCurrent: true,
    achievements: [
      'Built a JavaScript CTI Connector for Cisco Finesse — auto-populates customer records on incoming calls, enables click-to-dial, and logs outcomes across Salesforce, HubSpot, ServiceNow, and MS Dynamics, removing <span class="text-accent font-bold">~8 minutes</span> of manual data entry per call.',
      'Cut CRM integration delivery time from <span class="text-accent font-bold">~3 weeks</span> to under <span class="text-accent font-bold">4 days</span> with a reusable connector configuration layer.',
      'Built React.js self-serve dashboards — post-go-live support tickets dropped <span class="text-accent font-bold">~50%</span>.',
      'Containerized CTI services with Docker + Kubernetes — unplanned downtime dropped <span class="text-accent font-bold">~40%</span> with zero-downtime rolling deployments.',
      'Reduced first-connect failure rate from <span class="text-accent font-bold">~12%</span> to under <span class="text-accent font-bold">~2%</span> via JWT auth, input validation, and structured error handling.',
    ],
  },
  {
    role: 'Front-End Developer Lead',
    company: 'Zarraud Group of Companies',
    subtitle: 'Payon.app (Remote)',
    duration: 'May 2025 – April 2026',
    location: 'Remote',
    isCurrent: false,
    achievements: [
      'Led the frontend team — built the entire Next.js + React codebase from scratch with <span class="text-accent font-bold">40+</span> reusable components across 3 portals.',
      'Replaced polling with WebSocket + React Query — order-status latency dropped from <span class="text-accent font-bold">~4 seconds</span> to under <span class="text-accent font-bold">400ms</span>.',
      'Architected a 6-role permission system eliminating an entire class of unauthorized-access bugs.',
      'PR-based reviews + ESLint standards — bug-escape rate to staging dropped <span class="text-accent font-bold">~60%</span> within 6 weeks.',
      'Mentored junior developers, improving team productivity and code quality.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'DHives Pvt Limited',
    duration: 'Jun 2023 – Dec 2023',
    location: 'Lahore, Pakistan',
    isCurrent: false,
    achievements: [
      'Unblocked a 2-week-delayed launch by resolving <span class="text-accent font-bold">50+</span> pre-release bugs including async race conditions and silent API failures.',
      'Refactored 3 Node.js/Express endpoints — response time dropped from <span class="text-accent font-bold">~1.8s</span> to under <span class="text-accent font-bold">300ms</span> (6x faster), directly reducing user drop-off.',
      'Maintained <span class="text-accent font-bold">~90%</span> on-time sprint delivery rate while handling simultaneous production triage.',
    ],
  },
]

function AchievementList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('space-y-3', className)}>
      {items.map((achievement, i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-text">
          <span
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden
          />
          <span dangerouslySetInnerHTML={{ __html: achievement }} />
        </li>
      ))}
    </ul>
  )
}

function RoleHeader({
  exp,
  index,
  compact,
}: {
  exp: ExperienceItem
  index: number
  compact?: boolean
}) {
  return (
  <div className={cn('min-w-0', compact && 'pr-2')}>
    <div className="mb-2 flex flex-wrap items-center gap-2">
      <span className="font-mono-custom text-[11px] text-subtle-text">
        {String(index + 1).padStart(2, '0')}
      </span>
      {exp.isCurrent && (
        <span className="rounded-full border border-accent/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
          Current
        </span>
      )}
    </div>
    <h3 className={cn('font-heading font-semibold text-primary-text', compact ? 'text-lg' : 'text-xl')}>
      {exp.role}
    </h3>
    <p className="mt-0.5 font-medium text-primary-text">{exp.company}</p>
    {exp.subtitle && (
      <p className="mt-0.5 text-sm italic text-subtle-text">{exp.subtitle}</p>
    )}
  </div>
  )
}

function MetaChips({ exp }: { exp: ExperienceItem }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <span className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-border-default bg-background/80 px-3 py-1 text-xs text-muted-text">
        <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={2} aria-hidden />
        <span className="font-mono-custom text-[11px] text-primary-text">{exp.duration}</span>
      </span>
      <span className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-border-default bg-background/80 px-3 py-1 text-xs text-muted-text">
        <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={2} aria-hidden />
        {exp.location}
      </span>
    </div>
  )
}

function MobileExperienceCard({
  exp,
  index,
  isExpanded,
  onToggle,
}: {
  exp: ExperienceItem
  index: number
  isExpanded: boolean
  onToggle: () => void
}) {
  const panelId = `experience-panel-${index}`
  const headerId = `experience-header-${index}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-24px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-border-default bg-card shadow-sm ring-1 ring-black/[0.03] transition-colors dark:ring-white/[0.04]',
        exp.isCurrent && 'border-accent/25',
        isExpanded && 'border-border-hover'
      )}
    >
      <div
        className={cn(
          'absolute inset-y-0 left-0 w-1 rounded-l-2xl',
          exp.isCurrent ? 'bg-accent' : 'bg-border-default'
        )}
        aria-hidden
      />

      <div className="relative pl-4">
        <button
          type="button"
          id={headerId}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full min-h-[44px] items-start justify-between gap-3 p-4 pb-3 text-left active:opacity-90"
        >
          <div className="min-w-0 flex-1">
            <RoleHeader exp={exp} index={index} compact />
            <MetaChips exp={exp} />
          </div>
          <span
            className={cn(
              'mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-default bg-background text-muted-text transition-colors',
              isExpanded && 'border-accent/30 bg-accent/10 text-accent'
            )}
            aria-hidden
          >
            <ChevronDown
              className={cn('h-4 w-4 transition-transform duration-200', isExpanded && 'rotate-180')}
            />
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-border-default px-4 pb-4 pt-3">
                <p className="mb-3 text-xs font-medium uppercase tracking-wide text-subtle-text">
                  Key impact
                </p>
                <AchievementList items={exp.achievements} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isExpanded && (
          <p className="px-4 pb-4 text-xs text-muted-text">
            Tap to view {exp.achievements.length} highlights
          </p>
        )}
      </div>
    </motion.article>
  )
}

export function Experience() {
  const defaultExpanded = experiences.findIndex((e) => e.isCurrent)
  const [expandedIndex, setExpandedIndex] = useState(
    defaultExpanded >= 0 ? defaultExpanded : 0
  )

  const toggleMobile = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_0%_0%,rgba(37,99,235,0.08),transparent)] dark:bg-[radial-gradient(ellipse_70%_50%_at_0%_0%,rgba(37,99,235,0.12),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_100%_100%,rgba(147,51,234,0.05),transparent)] dark:bg-[radial-gradient(ellipse_55%_45%_at_100%_100%,rgba(147,51,234,0.08),transparent)]"
        aria-hidden
      />

      <div className="container-custom relative">
        <div className="mb-8 md:mb-16">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-default bg-card/80 px-3 py-1 text-xs font-medium text-muted-text backdrop-blur-sm md:hidden">
            <Briefcase className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
            <span>Career timeline</span>
          </div>
          <h2 className="mb-3 md:mb-0">Work Experience</h2>
          <p className="max-w-md text-sm text-muted-text md:hidden">
            Tap a role to expand impact highlights — one card at a time for easier reading on small screens.
          </p>
        </div>

        {/* Mobile: accordion cards */}
        <div className="relative space-y-3 md:hidden" role="list" aria-label="Work experience">
          {experiences.map((exp, idx) => (
            <MobileExperienceCard
              key={exp.company + exp.role}
              exp={exp}
              index={idx}
              isExpanded={expandedIndex === idx}
              onToggle={() => toggleMobile(idx)}
            />
          ))}
        </div>

        {/* Desktop: vertical timeline */}
        <div className="relative ml-4 hidden space-y-12 border-l border-border-default md:ml-6 md:block">
          {experiences.map((exp, idx) => (
            <div key={exp.company + exp.role} className="relative pl-10 md:pl-12">
              <div className="absolute left-[-5px] top-2 box-content h-2.5 w-2.5 rounded-full border-4 border-background bg-accent" />

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-base"
              >
                <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <div className="mb-1 flex items-center gap-3">
                      <h3 className="text-xl">{exp.role}</h3>
                      {exp.isCurrent && (
                        <span className="rounded-full border border-accent/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="font-medium text-primary-text">{exp.company}</p>
                    {exp.subtitle && (
                      <p className="text-sm italic text-subtle-text">{exp.subtitle}</p>
                    )}
                  </div>
                  <div className="flex flex-col items-start md:items-end md:text-right">
                    <span className="font-mono-custom text-sm text-primary-text">{exp.duration}</span>
                    <span className="text-xs text-subtle-text">{exp.location}</span>
                  </div>
                </div>

                <AchievementList items={exp.achievements} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
