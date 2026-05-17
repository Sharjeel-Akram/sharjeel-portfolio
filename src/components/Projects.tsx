'use client'

import React, { forwardRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Github, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

const categories = ['All', 'Web App', 'CRM', 'Blockchain']

type ProjectItem = {
  title: string
  category: string
  stack: string[]
  description: string
  github: string
  demo: string
  featured?: boolean
  founderBadge?: string
}

const projects: ProjectItem[] = [
  {
    title: 'CLIQR',
    category: 'Web App',
    featured: true,
    founderBadge: 'Founder build · in progress',
    stack: ['Next.js', 'React', 'Socket.io', 'Groq / GPT', 'Supabase', 'BullMQ', 'Stripe'],
    description:
      'Actively building CLIQR — a unified inbox for WhatsApp, Instagram, Gmail, and Outlook with brand-voice AI drafts and Revenue Intelligence for lead prioritization. In active development with go-to-market and marketing in progress alongside the launch build.',
    github: '#',
    demo: 'https://clicqr.vercel.app/',
  },
  {
    title: 'Payon.app',
    category: 'Web App',
    stack: ['Next.js', 'React Query', 'Tailwind CSS', 'WebSockets', 'Role-Based Routing'],
    description:
      'Led frontend development for 3 interconnected portals (Customer, Waiter, Admin) with real-time ordering, live chat, online payments. Reduced order-status latency from 4s to 400ms.',
    github: '#',
    demo: '#',
  },
  {
    title: 'Smartkalls',
    category: 'Web App',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Performance'],
    description:
      'Public site for Smartkalls — product positioning, fast page loads, and a clear path for visitors to explore services and get in touch.',
    github: '#',
    demo: 'https://smartkalls.com/',
  },
  {
    title: 'Expertflow CRM Suite',
    category: 'CRM',
    stack: ['React.js', 'Node.js', 'REST APIs', 'Salesforce', 'HubSpot', 'ServiceNow', 'MS Dynamics'],
    description:
      'Integrated cloud contact center with 4 enterprise CRMs for real-time call, chat, and social interaction handling inside CRM dashboards.',
    github: '#',
    demo: '#',
  },
  {
    title: 'JavaScript CTI Connector',
    category: 'CRM',
    stack: ['TypeScript', 'JavaScript', 'Cisco Finesse API', 'Salesforce', 'HubSpot', 'ServiceNow'],
    description:
      'CTI connector enabling click-to-dial, screen pop, and call logging inside CRM platforms — eliminating 8 min/call of manual agent work.',
    github: '#',
    demo: '#',
  },
  {
    title: 'Land Record Management System',
    category: 'Blockchain',
    stack: ['Express.js', 'Hyperledger Fabric', 'Flutter', 'Blockchain'],
    description:
      'Blockchain-based land record system with automated Fard Certificate generation — improving transparency and security of ownership.',
    github: '#',
    demo: '#',
  },
]

const DESKTOP_PAGE_SIZE = 4
const MOBILE_PAGE_SIZE = 1

/** Matches Skills-style cadence; interval resets when `page` changes */
const AUTO_ADVANCE_MS = 5500

function useProjectsPageSize() {
  const [pageSize, setPageSize] = useState(MOBILE_PAGE_SIZE)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => setPageSize(mq.matches ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return pageSize
}

type ProjectCardProps = {
  project: ProjectItem
  index: number
  className?: string
}

const ProjectCard = forwardRef<HTMLDivElement, ProjectCardProps>(function ProjectCard(
  { project, index, className },
  ref
) {
  const demoIsExternal = project.demo.startsWith('http')
  const ghIsExternal = project.github.startsWith('http')

  return (
    <motion.div
      ref={ref}
      layout={false}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'card-base p-0 overflow-hidden flex flex-col h-full min-h-0 min-w-0 w-full',
        project.featured &&
          'border-accent/55 bg-gradient-to-br from-accent/[0.06] to-transparent shadow-lg shadow-accent/10 ring-1 ring-accent/25',
        className
      )}
    >
      <div className="bg-elevated px-4 py-3 sm:p-4 border-b border-border-default flex items-center justify-between shrink-0 gap-3">
        <span className="font-mono-custom text-[10px] sm:text-xs text-subtle-text shrink-0">
          PROJECT_{String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex gap-3 sm:gap-4 shrink-0">
          {ghIsExternal ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-subtle-text hover:text-primary-text transition-colors"
              aria-label={`View ${project.title} source on GitHub (opens in new tab)`}
            >
              <Github size={18} />
            </a>
          ) : (
            <span className="inline-flex text-subtle-text/35" title="Repository link coming soon" aria-hidden>
              <Github size={18} />
            </span>
          )}
          {demoIsExternal ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-subtle-text hover:text-accent transition-colors"
              aria-label={`Open live app for ${project.title} (opens in new tab)`}
            >
              <ExternalLink size={18} />
            </a>
          ) : (
            <span className="inline-flex text-subtle-text/35" title="Live demo not public" aria-hidden>
              <ExternalLink size={18} />
            </span>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-grow min-w-0">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-accent font-bold">{project.category}</span>
        </div>
        <h3 className="text-xl sm:text-2xl mb-2 sm:mb-3 leading-tight">{project.title}</h3>
        {project.founderBadge && (
          <p className="mb-3 sm:mb-4">
            <span className="inline-flex max-w-full items-center rounded-full border border-accent/45 bg-accent/12 px-2.5 py-1 sm:px-3 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-accent">
              {project.founderBadge}
            </span>
          </p>
        )}
        <p
          className={cn(
            'text-sm leading-relaxed flex-grow break-words',
            project.featured ? 'mb-3 sm:mb-4' : 'mb-5 sm:mb-8'
          )}
        >
          {project.description}
        </p>

        {project.featured && demoIsExternal && (
          <p className="mb-4 sm:mb-6">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline"
              aria-label={`Open ${project.title} live app in a new tab`}
            >
              Open app
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </p>
        )}

        <div className="flex flex-wrap gap-x-2 gap-y-1.5 sm:gap-2 pt-4 sm:pt-6 border-t border-border-default mt-auto">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-custom text-[10px] sm:text-[11px] text-subtle-text leading-snug break-words"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
})

export function Projects() {
  const pageSize = useProjectsPageSize()
  const [activeCategory, setActiveCategory] = useState('All')
  const [page, setPage] = useState(0)
  const [isPointerInsideGrid, setIsPointerInsideGrid] = useState(false)
  const [isPageHidden, setIsPageHidden] = useState(false)

  const filteredProjects = projects.filter((p) => activeCategory === 'All' || p.category === activeCategory)

  const totalPages = Math.ceil(filteredProjects.length / pageSize)
  const pageProjects =
    totalPages === 0 ? [] : filteredProjects.slice(page * pageSize, (page + 1) * pageSize)

  const pauseAuto = isPointerInsideGrid || isPageHidden || totalPages <= 1

  useEffect(() => {
    setPage(0)
  }, [activeCategory])

  useEffect(() => {
    setPage(0)
  }, [pageSize])

  useEffect(() => {
    if (totalPages === 0) return
    setPage((p) => Math.min(p, totalPages - 1))
  }, [totalPages])

  useEffect(() => {
    const sync = () => setIsPageHidden(document.visibilityState === 'hidden')
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  useEffect(() => {
    if (pauseAuto || totalPages <= 1) return
    const id = window.setInterval(() => {
      setPage((p) => (p + 1) % totalPages)
    }, AUTO_ADVANCE_MS)
    return () => clearInterval(id)
  }, [page, pauseAuto, totalPages])

  const goPrev = () => {
    if (totalPages <= 1) return
    setPage((p) => (p - 1 + totalPages) % totalPages)
  }

  const goNext = () => {
    if (totalPages <= 1) return
    setPage((p) => (p + 1) % totalPages)
  }

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden bg-card"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_85%_at_0%_45%,rgba(37,99,235,0.1),transparent)] dark:bg-[radial-gradient(ellipse_55%_85%_at_0%_45%,rgba(37,99,235,0.15),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_82%_92%,rgba(147,51,234,0.06),transparent)] dark:bg-[radial-gradient(ellipse_65%_55%_at_82%_92%,rgba(147,51,234,0.1),transparent)]"
        aria-hidden
      />

      <div className="container-custom relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-5 md:gap-6">
          <div className="min-w-0">
            <h2 className="mb-3 md:mb-4">Selected Work</h2>
            <p className="max-w-md text-sm sm:text-base">
              A collection of enterprise-grade solutions and technical experiments.
            </p>
          </div>

          <div
            className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 min-w-0 [-ms-overflow-style:none] [scrollbar-width:none] md:flex-wrap md:overflow-visible md:mx-0 md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'shrink-0 min-h-[40px] px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium transition-all border',
                  activeCategory === cat
                    ? 'bg-accent border-accent text-white'
                    : 'bg-elevated border-border-default text-muted-text hover:border-border-hover'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 min-w-0"
          onPointerEnter={() => setIsPointerInsideGrid(true)}
          onPointerLeave={() => setIsPointerInsideGrid(false)}
        >
          <AnimatePresence mode="wait">
            {pageProjects.map((project, idx) => (
              <ProjectCard
                key={`${page}-${project.title}`}
                project={project}
                index={page * pageSize + idx}
              />
            ))}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="mt-8 md:mt-10">
            <p className="mb-3 text-center text-xs text-muted-text md:hidden" aria-live="polite">
              {page + 1} of {totalPages}
            </p>
            <div className="flex flex-col items-center gap-4 md:gap-0">
              <div
                className="flex items-center justify-center gap-1.5 md:hidden"
                role="tablist"
                aria-label="Project pages"
              >
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === page}
                    aria-label={`Go to project page ${i + 1}`}
                    onClick={() => setPage(i)}
                    className={cn(
                      'h-2 rounded-full transition-all duration-200',
                      i === page ? 'w-6 bg-accent' : 'w-2 bg-border-default hover:bg-border-hover'
                    )}
                  />
                ))}
              </div>
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className={cn(
                    'inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-xl border border-border-default bg-background transition-colors',
                    'hover:bg-elevated hover:border-border-hover text-primary-text active:scale-[0.98]'
                  )}
                  aria-label="Previous projects"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className={cn(
                    'inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-xl border border-border-default bg-background transition-colors',
                    'hover:bg-elevated hover:border-border-hover text-primary-text active:scale-[0.98]'
                  )}
                  aria-label="Next projects"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
