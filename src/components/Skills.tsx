'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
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

const DESKTOP_AUTO_ROTATE_MS = 2000
const MOBILE_AUTO_ROTATE_MS = 4200
const SWIPE_THRESHOLD = 48

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
}

const panelVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 56 : -56, filter: 'blur(4px)' }),
  center: { opacity: 1, x: 0, filter: 'blur(0px)' },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -56 : 56, filter: 'blur(4px)' }),
}

function usePageVisibility() {
  const [isPageHidden, setIsPageHidden] = useState(false)
  useEffect(() => {
    const sync = () => setIsPageHidden(document.visibilityState === 'hidden')
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])
  return isPageHidden
}

function SkillsMarquee({ skills, reverse }: { skills: readonly string[]; reverse?: boolean }) {
  const track = [...skills, ...skills]
  return (
    <motion.div
      key={skills.join('|') + (reverse ? '-rev' : '')}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="relative overflow-hidden py-1"
    >
      <motion.div
        className={cn(
          'flex w-max gap-2.5 pl-4',
          reverse
            ? 'motion-safe:animate-skills-marquee-reverse motion-reduce:animate-none'
            : 'motion-safe:animate-skills-marquee motion-reduce:animate-none'
        )}
      >
        {track.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="shrink-0 rounded-full border border-border-default/80 bg-background/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-primary-text shadow-sm backdrop-blur-sm"
          >
            {skill}
          </span>
        ))}
      </motion.div>
    </motion.div>
  )
}

function SkillsMobile() {
  const reduceMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState<SkillTabId>('ai')
  const [slideDir, setSlideDir] = useState(1)
  const [isInteracting, setIsInteracting] = useState(false)
  const isPageHidden = usePageVisibility()
  const active = skillTabs.find((t) => t.id === activeTab)
  const activeIndex = skillTabs.findIndex((t) => t.id === activeTab)
  const pauseAuto = isInteracting || isPageHidden

  const goToIndex = (nextIndex: number) => {
    const wrapped = ((nextIndex % skillTabs.length) + skillTabs.length) % skillTabs.length
    setSlideDir(nextIndex > activeIndex ? 1 : -1)
    setActiveTab(skillTabs[wrapped].id)
  }

  const goNext = () => goToIndex(activeIndex + 1)
  const goPrev = () => goToIndex(activeIndex - 1)

  useEffect(() => {
    if (pauseAuto || reduceMotion) return
    const id = window.setInterval(goNext, MOBILE_AUTO_ROTATE_MS)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- interval resets when tab changes
  }, [activeTab, pauseAuto, reduceMotion])

  const Icon = active?.icon ?? Sparkles
  const isAi = activeTab === 'ai'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-24px' }}
      transition={{ duration: 0.45 }}
      className="md:hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <motion.div
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-default bg-background/80 px-3 py-1 text-xs font-medium text-muted-text backdrop-blur-sm"
          animate={reduceMotion ? undefined : { boxShadow: ['0 0 0 0 rgba(37,99,235,0)', '0 0 0 6px rgba(37,99,235,0.08)', '0 0 0 0 rgba(37,99,235,0)'] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Briefcase className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
          <span>Stack &amp; integrations</span>
        </motion.div>
        <h2 className="mb-2 text-[28px] leading-tight">Technical Skills</h2>
        <p className="text-sm leading-relaxed text-muted-text">
          Categories cycle automatically — swipe the card or tap the dots below.
        </p>
      </motion.div>

      <div
        className="-mx-6 mb-6 flex gap-3 overflow-x-auto px-6 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
        role="list"
        aria-label="Hiring highlights"
      >
        {hireSnapshot.map((item, i) => (
          <motion.div
            key={item.label}
            role="listitem"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.07 }}
            className="w-[min(78vw,280px)] shrink-0 snap-center rounded-2xl border border-border-default bg-background/95 p-3.5 shadow-sm ring-1 ring-black/[0.03] dark:ring-white/[0.04]"
          >
            <motion.div
              className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-accent"
              animate={reduceMotion ? undefined : { rotate: [0, 8, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: i * 0.4 }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            </motion.div>
            <p className="font-heading text-sm font-semibold text-primary-text">{item.label}</p>
            <p className="mt-1 font-mono text-[10px] leading-snug text-muted-text">{item.detail}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative overflow-hidden rounded-2xl border border-border-default bg-background/60 p-[1px] shadow-lg shadow-accent/5"
        onPointerDown={() => setIsInteracting(true)}
        onPointerUp={() => setIsInteracting(false)}
        onPointerCancel={() => setIsInteracting(false)}
        onPointerLeave={() => setIsInteracting(false)}
      >
        <div
          className={cn(
            'pointer-events-none absolute -inset-px rounded-2xl opacity-80',
            isAi
              ? 'bg-gradient-to-br from-accent/40 via-purple-500/25 to-transparent'
              : 'bg-gradient-to-br from-accent/25 via-transparent to-purple-500/15'
          )}
          aria-hidden
        />
        <div className="relative overflow-hidden rounded-2xl bg-card">
          <motion.div
            className={cn(
              'pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full blur-3xl',
              isAi ? 'bg-purple-500/25' : 'bg-accent/20'
            )}
            animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />

          <motion.div
            key={`progress-${activeTab}`}
            className="h-0.5 origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={
              reduceMotion || pauseAuto
                ? { duration: 0 }
                : { duration: MOBILE_AUTO_ROTATE_MS / 1000, ease: 'linear' }
            }
            style={{ transformOrigin: 'left' }}
            aria-hidden
          />

          <div className="relative p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] text-muted-text">
                <Bot className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} aria-hidden />
                <span>
                  {activeIndex + 1} / {skillTabs.length}
                </span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-muted-text">
                <Zap className="h-3 w-3 text-amber-500/90" aria-hidden />
                <span>{pauseAuto ? 'Paused' : 'Auto'}</span>
              </div>
            </div>

            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.div
                key={activeTab}
                custom={slideDir}
                variants={panelVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduceMotion ? 0.15 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                drag={reduceMotion ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -SWIPE_THRESHOLD) goNext()
                  else if (info.offset.x > SWIPE_THRESHOLD) goPrev()
                }}
                className="touch-pan-y"
                role="tabpanel"
                id={`skills-mobile-panel-${activeTab}`}
                aria-labelledby={`skills-mobile-tab-${activeTab}`}
              >
                <motion.div
                  className="mb-5 flex items-center gap-4"
                  initial={false}
                  animate={reduceMotion ? undefined : { y: [0, -2, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <motion.span
                    className={cn(
                      'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border-default shadow-inner',
                      isAi
                        ? 'bg-gradient-to-br from-accent/20 via-background to-purple-500/15 text-accent'
                        : 'bg-elevated text-accent'
                    )}
                    animate={reduceMotion ? undefined : { rotate: [0, 4, -4, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                  </motion.span>
                  <motion.div className="min-w-0">
                    <h3 className="text-lg font-semibold text-primary-text">{active?.label}</h3>
                    <p className="text-xs text-muted-text">
                      {active?.skills.length} technologies
                      {isAi ? ' · featured' : ''}
                    </p>
                  </motion.div>
                </motion.div>

                {isAi && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-4 text-xs leading-relaxed text-muted-text"
                  >
                    Agents, orchestration, and no-code automation — from prompts to production.
                  </motion.p>
                )}

                <motion.ul
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-2 gap-2"
                >
                  {active?.skills.map((skill) => (
                    <motion.li
                      key={skill}
                      variants={itemVariants}
                      className={cn(
                        'flex items-center gap-2 rounded-xl border border-border-default bg-background/90 px-3 py-2.5 backdrop-blur-sm',
                        isAi && 'border-accent/25'
                      )}
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 shrink-0 rounded-full',
                          isAi ? 'bg-purple-500/80' : 'bg-accent/70'
                        )}
                        aria-hidden
                      />
                      <span className="font-mono text-[11px] font-medium leading-tight text-primary-text">
                        {skill}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="mt-4 flex justify-center gap-1.5"
        role="tablist"
        aria-label="Skill categories"
      >
        {skillTabs.map((tab, i) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            id={`skills-mobile-tab-${tab.id}`}
            aria-controls={`skills-mobile-panel-${tab.id}`}
            aria-label={`Go to ${tab.label}`}
            onClick={() => goToIndex(i)}
            className={cn(
              'h-1.5 rounded-full transition-all duration-300',
              i === activeIndex ? 'w-5 bg-accent' : 'w-1.5 bg-border-default'
            )}
          />
        ))}
      </motion.div>

      <div className="relative mt-6 space-y-2 overflow-hidden rounded-xl border border-border-default/60 bg-elevated/40 py-3">
        <motion.div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-card to-transparent"
          aria-hidden
        />
        <motion.div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-card to-transparent"
          aria-hidden
        />
        {active && (
          <>
            <SkillsMarquee skills={active.skills} />
            <SkillsMarquee skills={active.skills} reverse />
          </>
        )}
      </div>

      <p className="mt-3 text-center text-[11px] text-muted-text" aria-live="polite">
        Swipe left or right on the card · categories rotate every few seconds
      </p>
    </motion.div>
  )
}

function SkillsDesktop() {
  const [activeTab, setActiveTab] = useState<SkillTabId>('ai')
  const [isPointerInside, setIsPointerInside] = useState(false)
  const isPageHidden = usePageVisibility()
  const active = skillTabs.find((t) => t.id === activeTab)
  const pauseAuto = isPointerInside || isPageHidden

  useEffect(() => {
    if (pauseAuto) return
    const id = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = skillTabs.findIndex((t) => t.id === prev)
        const next = (idx + 1) % skillTabs.length
        return skillTabs[next].id
      })
    }, DESKTOP_AUTO_ROTATE_MS)
    return () => clearInterval(id)
  }, [activeTab, pauseAuto])

  return (
    <div className="hidden md:block">
      <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <motion.div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-default bg-background/80 px-3 py-1 text-xs font-medium text-muted-text backdrop-blur-sm">
            <Briefcase className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
            <span>For recruiters &amp; hiring teams</span>
          </motion.div>
          <h2 className="mb-4">Technical Skills</h2>
          <p className="text-lg">
            Stack, integrations, and automation in one place — so you can quickly see fit for product
            delivery, CRM work, and AI-assisted workflows.
          </p>
        </motion.div>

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
                <motion.div className="min-w-0">
                  <p className="font-heading text-sm font-semibold text-primary-text">{item.label}</p>
                  <p className="mt-1 font-mono text-[11px] leading-snug text-muted-text sm:text-xs">
                    {item.detail}
                  </p>
                </motion.div>
              </div>
              <motion.div
                className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-accent/[0.06] blur-2xl transition-opacity group-hover:opacity-100"
                aria-hidden
              />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
        className="card-base relative overflow-hidden p-6 md:p-8 lg:p-10"
        onPointerEnter={() => setIsPointerInside(true)}
        onPointerLeave={() => setIsPointerInside(false)}
      >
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

        <motion.div className="relative mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-text">
            <Bot className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
            <span>
              Browse by category —{' '}
              <strong className="font-medium text-primary-text">AI &amp; automation</strong> is highlighted.
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted-text">
            <Zap className="h-3.5 w-3.5 shrink-0 text-amber-500/90" aria-hidden />
            <span>
              Hover to pause
              {pauseAuto ? ' · paused' : ''}
            </span>
          </div>
        </motion.div>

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
                        activeTab === 'ai'
                          ? 'bg-purple-500/70 group-hover:bg-purple-500'
                          : 'bg-accent/60 group-hover:bg-accent'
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
      </motion.div>
    </div>
  )
}

export function Skills() {
  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden bg-card"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(37,99,235,0.12),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(37,99,235,0.18),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_50%,rgba(147,51,234,0.06),transparent)] dark:bg-[radial-gradient(ellipse_60%_40%_at_100%_50%,rgba(147,51,234,0.1),transparent)]"
        aria-hidden
      />

      <div className="container-custom relative">
        <SkillsMobile />
        <SkillsDesktop />
      </div>
    </section>
  )
}
