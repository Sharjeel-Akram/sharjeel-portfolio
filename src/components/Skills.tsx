'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Cloud,
  Layout,
  PlugZap,
  Server,
  Sparkles,
  Wrench,
  Briefcase,
  Bot,
  Zap,
  CheckCircle2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/** One-glance signals for hiring managers — visible before any tab click */
const hireSnapshot = [
  { label: 'Full-stack delivery', detail: 'Next.js · Node · APIs' },
  { label: 'AI & workflow automation', detail: 'OpenAI · LangChain · n8n' },
  { label: 'CRM & integrations', detail: 'Salesforce · HubSpot · CTI' },
  { label: 'Ship to prod', detail: 'Docker · CI/CD · Cloud' },
] as const

const skillTabs = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Layout,
    skills: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'Redux', 'React Query', 'Context API', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'MongoDB', 'MySQL', 'PostgreSQL', 'FastAPI'],
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    icon: Cloud,
    skills: ['Docker', 'Kubernetes', 'CI/CD Pipelines', 'Git', 'GitHub', 'Vercel'],
  },
  {
    id: 'crm',
    label: 'CRM & Integrations',
    icon: PlugZap,
    skills: [
      'Salesforce',
      'HubSpot',
      'ServiceNow',
      'Microsoft Dynamics',
      'Cisco Finesse CTI',
      'Expertflow Cloud',
      'JWT Auth',
      'Swagger',
      'Postman',
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    icon: Sparkles,
    skills: ['OpenAI API', 'LangChain', 'n8n', 'Make.com', 'Zapier', 'Prompt Engineering', 'AI Agents'],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: Wrench,
    skills: ['Jira', 'VS Code', 'Cursor', 'Antigravity', 'Claude Code', 'Figma', 'ESLint'],
  },
] as const

type SkillTabId = (typeof skillTabs)[number]['id']

/** Time between automatic tab switches (loops forever) */
const AUTO_ROTATE_MS = 2000

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.22 } },
}

export function Skills() {
  const [activeTab, setActiveTab] = useState<SkillTabId>('ai')
  const [isPointerInside, setIsPointerInside] = useState(false)
  const [isPageHidden, setIsPageHidden] = useState(false)
  const active = skillTabs.find((t) => t.id === activeTab)

  const pauseAuto = isPointerInside || isPageHidden

  useEffect(() => {
    const sync = () => setIsPageHidden(document.visibilityState === 'hidden')
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  useEffect(() => {
    if (pauseAuto) return
    const id = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = skillTabs.findIndex((t) => t.id === prev)
        const next = (idx + 1) % skillTabs.length
        return skillTabs[next].id
      })
    }, AUTO_ROTATE_MS)
    return () => clearInterval(id)
  }, [activeTab, pauseAuto])

  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden bg-card"
    >
      {/* Soft automation / product gradient */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(37,99,235,0.12),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(37,99,235,0.18),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_50%,rgba(147,51,234,0.06),transparent)] dark:bg-[radial-gradient(ellipse_60%_40%_at_100%_50%,rgba(147,51,234,0.1),transparent)]"
        aria-hidden
      />

      <div className="container-custom relative">
        <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-default bg-background/80 px-3 py-1 text-xs font-medium text-muted-text backdrop-blur-sm">
              <Briefcase className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
              <span>For recruiters &amp; hiring teams</span>
            </div>
            <h2 className="mb-4">Technical Skills</h2>
            <p className="text-lg">
              Stack, integrations, and automation in one place — so you can quickly see fit for product
              delivery, CRM work, and AI-assisted workflows.
            </p>
          </div>

          {/* Hire snapshot — visible without scrolling past tabs */}
          <div className="grid w-full min-w-0 gap-3 sm:grid-cols-2 lg:max-w-xl lg:flex-1">
            {hireSnapshot.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-border-default bg-background/90 p-4 shadow-sm ring-1 ring-black/[0.03] transition-all hover:border-accent/35 hover:shadow-md dark:ring-white/[0.04]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <CheckCircle2 className="h-4 w-4" strokeWidth={2} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-semibold text-primary-text">{item.label}</p>
                    <p className="mt-1 font-mono text-[11px] leading-snug text-muted-text sm:text-xs">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <div
                  className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-accent/[0.06] blur-2xl transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div
          className="card-base relative overflow-hidden p-6 md:p-8 lg:p-10"
          onPointerEnter={() => setIsPointerInside(true)}
          onPointerLeave={() => setIsPointerInside(false)}
        >
          {/* Decorative “automation” grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.25]"
            style={{
              backgroundImage: `
                linear-gradient(to right, var(--border-default) 1px, transparent 1px),
                linear-gradient(to bottom, var(--border-default) 1px, transparent 1px)
              `,
              backgroundSize: '32px 32px',
            }}
            aria-hidden
          />

          <div className="relative mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-text">
              <Bot className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
              <span>
                Browse by category —{' '}
                <strong className="font-medium text-primary-text">AI &amp; automation</strong> is highlighted.
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-text shrink-0">
              <Zap className="h-3.5 w-3.5 shrink-0 text-amber-500/90" aria-hidden />
              <span>
                Hover to pause
                {pauseAuto ? ' · paused' : ''}
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Skill categories"
            className="relative flex gap-1 overflow-x-auto pb-1.5 [-ms-overflow-style:none] [scrollbar-width:none] md:flex-wrap md:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {skillTabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              const isAiAutomation = tab.id === 'ai'
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`skills-panel-${tab.id}`}
                  id={`skills-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'relative z-10 flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200',
                    isActive ? 'text-primary-text' : 'text-muted-text hover:text-primary-text',
                    isAiAutomation && !isActive && 'text-primary-text/80'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-tab-bg"
                      className={cn(
                        'absolute inset-0 rounded-xl border border-border-default shadow-sm',
                        isAiAutomation
                          ? 'bg-gradient-to-br from-accent/15 via-background to-purple-500/10 dark:from-accent/20 dark:to-purple-500/15'
                          : 'bg-background'
                      )}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon
                    className={cn(
                      'relative z-10 h-4 w-4 shrink-0',
                      isAiAutomation && isActive && 'text-accent'
                    )}
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                  {isAiAutomation && (
                    <span
                      className={cn(
                        'relative z-10 hidden rounded-md bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent sm:inline dark:bg-accent/25'
                      )}
                    >
                      Auto
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="relative mt-8 min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                role="tabpanel"
                id={`skills-panel-${activeTab}`}
                aria-labelledby={`skills-tab-${activeTab}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'ai' && (
                  <p className="mb-6 max-w-2xl text-sm text-muted-text">
                    Building with agents, orchestration, and no-code/low-code automation — from prompts to
                    production integrations.
                  </p>
                )}

                <motion.ul
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                  key={`list-${activeTab}`}
                  className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {active?.skills.map((skill) => (
                    <motion.li
                      key={skill}
                      variants={itemVariants}
                      className={cn(
                        'group flex items-start gap-3 rounded-xl border border-border-default bg-background/95 px-4 py-3.5 backdrop-blur-sm transition-all',
                        'hover:border-accent/40 hover:bg-elevated hover:shadow-sm',
                        activeTab === 'ai' && 'border-accent/20 hover:border-accent/50'
                      )}
                    >
                      <span
                        className={cn(
                          'mt-1.5 h-2 w-2 shrink-0 rounded-full transition-colors',
                          activeTab === 'ai' ? 'bg-purple-500/70 group-hover:bg-purple-500' : 'bg-accent/60 group-hover:bg-accent'
                        )}
                        aria-hidden
                      />
                      <span className="font-mono text-[13px] font-medium leading-snug text-primary-text md:text-sm">
                        {skill}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
