'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Bot,
  Cpu,
  Zap,
  Layout,
  Settings,
  Cloud,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const services = [
  {
    id: '01',
    tag: 'AI',
    title: 'AI Chatbots & Assistants',
    description:
      'Custom AI-powered chatbots for customer support, lead generation, and sales — available 24/7 without human intervention. Built on OpenAI, LangChain, and your existing business tools.',
    icon: Bot,
  },
  {
    id: '02',
    tag: 'Agents',
    title: 'AI Agents & Workflows',
    description:
      'Autonomous AI agents that think, plan, and execute complex multi-step business tasks — from data retrieval to decision-making and automated reporting.',
    icon: Cpu,
  },
  {
    id: '03',
    tag: 'Automation',
    title: 'Business Process Automation',
    description:
      'Eliminate repetitive manual work using n8n, Make.com, and Zapier. Connect your apps, automate workflows, and save hundreds of hours every month.',
    icon: Zap,
  },
  {
    id: '04',
    tag: 'Web',
    title: 'Full Stack Web Development',
    description:
      'Blazing-fast, SEO-optimized, fully responsive web applications built with Next.js, React.js, and Node.js — from MVPs to enterprise-scale platforms.',
    icon: Layout,
  },
  {
    id: '05',
    tag: 'CRM',
    title: 'CRM Integration & CTI Connectors',
    description:
      'Deep integrations with Salesforce, HubSpot, ServiceNow, and Microsoft Dynamics using REST APIs and Cisco Finesse CTI — removing up to 8 minutes of manual work per call.',
    icon: Settings,
  },
  {
    id: '06',
    tag: 'Cloud',
    title: 'DevOps & Cloud Infrastructure',
    description:
      'Containerize and ship with Docker and Kubernetes. Achieve zero-downtime deployments and 40%+ reduction in unplanned downtime across your production systems.',
    icon: Cloud,
  },
] as const

const MOBILE_AUTO_ROTATE_MS = 5000
const SWIPE_THRESHOLD = 48

const panelVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48 }),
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

function ServiceDesktopCard({
  service,
  idx,
}: {
  service: (typeof services)[number]
  idx: number
}) {
  const Icon = service.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      className="card-base group"
    >
      <div className="flex h-full flex-col">
        <div className="mb-6 flex items-center justify-between">
          <motion.div className="rounded-lg border border-border-default p-3 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white">
            <Icon size={24} />
          </motion.div>
          <span className="font-mono-custom text-subtle-text">[{service.id}]</span>
        </div>
        <h3 className="mb-3 text-xl">{service.title}</h3>
        <p className="mb-6 flex-grow text-sm">{service.description}</p>
      </div>
    </motion.div>
  )
}

function ServicesMobile() {
  const reduceMotion = useReducedMotion()
  const isPageHidden = usePageVisibility()
  const [activeIndex, setActiveIndex] = useState(0)
  const [slideDir, setSlideDir] = useState(1)
  const [isInteracting, setIsInteracting] = useState(false)

  const service = services[activeIndex]
  const Icon = service.icon
  const pauseAuto = isInteracting || isPageHidden

  const goToIndex = (nextIndex: number) => {
    const wrapped =
      ((nextIndex % services.length) + services.length) % services.length
    setSlideDir(nextIndex > activeIndex ? 1 : -1)
    setActiveIndex(wrapped)
  }

  const goNext = () => goToIndex(activeIndex + 1)
  const goPrev = () => goToIndex(activeIndex - 1)

  useEffect(() => {
    if (pauseAuto || reduceMotion) return
    const id = window.setInterval(goNext, MOBILE_AUTO_ROTATE_MS)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset interval when slide changes
  }, [activeIndex, pauseAuto, reduceMotion])

  return (
    <div className="md:hidden">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-default bg-card/80 px-3 py-1 text-xs font-medium text-muted-text backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden />
          <span>What I deliver</span>
        </div>
        <h2 className="mb-2 text-[28px] leading-tight">Services</h2>
        <p className="max-w-md text-sm leading-relaxed text-muted-text">
          Swipe the card or tap a category below — six focused offerings for automation,
          web, and integrations.
        </p>
      </motion.div>

      <div
        className="-mx-6 mb-5 flex gap-2 overflow-x-auto px-6 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Service categories"
      >
        {services.map((s, i) => {
          const TabIcon = s.icon
          const isActive = i === activeIndex
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="services-mobile-panel"
              onClick={() => goToIndex(i)}
              className={cn(
                'flex min-h-[44px] shrink-0 snap-center items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors',
                isActive
                  ? 'border-accent/40 bg-accent text-white shadow-sm shadow-accent/20'
                  : 'border-border-default bg-background/90 text-muted-text active:bg-elevated'
              )}
            >
              <TabIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
              <span>{s.tag}</span>
            </button>
          )
        })}
      </div>

      <div
        className="relative overflow-hidden rounded-2xl border border-border-default bg-background/60 p-px shadow-lg shadow-accent/5"
        onPointerDown={() => setIsInteracting(true)}
        onPointerUp={() => setIsInteracting(false)}
        onPointerCancel={() => setIsInteracting(false)}
        onPointerLeave={() => setIsInteracting(false)}
      >
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/35 via-purple-500/20 to-transparent opacity-90"
          aria-hidden
        />

        <div className="relative overflow-hidden rounded-2xl bg-card">
          <motion.div
            className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-accent/15 blur-3xl"
            animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          />

          <motion.div
            key={`progress-${activeIndex}`}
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

          <div
            id="services-mobile-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeIndex}`}
            className="relative"
          >
            <div className="absolute inset-y-0 left-0 w-1 rounded-l-2xl bg-accent" aria-hidden />

            <div className="pl-4 pr-4 pt-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono-custom text-[11px] text-subtle-text">
                  {service.id} / {String(services.length).padStart(2, '0')}
                </span>
                <span className="text-[11px] text-muted-text">
                  {pauseAuto ? 'Paused' : 'Auto-advance'}
                </span>
              </div>

              <AnimatePresence mode="wait" custom={slideDir}>
                <motion.article
                  key={service.id}
                  custom={slideDir}
                  variants={panelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: reduceMotion ? 0.15 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  drag={reduceMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.12}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -SWIPE_THRESHOLD) goNext()
                    else if (info.offset.x > SWIPE_THRESHOLD) goPrev()
                  }}
                  className="touch-pan-y"
                >
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon size={22} strokeWidth={1.75} aria-hidden />
                    </div>
                    <div className="min-w-0 pt-0.5">
                      <span className="mb-1 inline-block rounded-md border border-border-default bg-background/80 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                        {service.tag}
                      </span>
                      <h3 className="font-heading text-lg font-semibold leading-snug text-primary-text">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-text">{service.description}</p>
                </motion.article>
              </AnimatePresence>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-default pt-4 pb-4">
                <button
                  type="button"
                  onClick={goPrev}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border-default bg-background text-muted-text transition-colors active:bg-elevated"
                  aria-label="Previous service"
                >
                  <ArrowRight className="h-4 w-4 rotate-180" aria-hidden />
                </button>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Service pagination"
                >
                  {services.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      id={i === activeIndex ? `service-tab-${i}` : undefined}
                      aria-selected={i === activeIndex}
                      aria-label={`${s.title}, service ${i + 1} of ${services.length}`}
                      onClick={() => goToIndex(i)}
                      className={cn(
                        'rounded-full transition-all duration-200',
                        i === activeIndex
                          ? 'h-2 w-6 bg-accent'
                          : 'h-2 w-2 bg-border-default hover:bg-border-hover'
                      )}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border-default bg-background text-muted-text transition-colors active:bg-elevated"
                  aria-label="Next service"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="mt-8 text-center"
      >
        <Link
          href="#contact"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-all hover:underline"
        >
          Have a project in mind? Let&apos;s talk
          <ArrowRight size={18} aria-hidden />
        </Link>
      </motion.div>
    </div>
  )
}

export function Services() {
  return (
    <section
      id="services"
      className="section-padding relative overflow-hidden bg-elevated"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_90%_-10%,rgba(37,99,235,0.1),transparent)] dark:bg-[radial-gradient(ellipse_70%_55%_at_90%_-10%,rgba(37,99,235,0.14),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_85%,rgba(147,51,234,0.06),transparent)] dark:bg-[radial-gradient(ellipse_50%_40%_at_0%_85%,rgba(147,51,234,0.1),transparent)]"
        aria-hidden
      />

      <div className="container-custom relative">
        <ServicesMobile />

        <div className="mb-16 hidden max-w-2xl md:block">
          <h2 className="mb-4">Services</h2>
          <p className="text-lg">
            I provide specialized engineering services designed to modernize operations and
            accelerate growth through intelligent automation and robust architecture.
          </p>
        </div>

        <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <ServiceDesktopCard key={service.id} service={service} idx={idx} />
          ))}
        </div>

        <div className="mt-12 hidden text-center md:block">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 font-medium text-accent transition-all hover:underline"
          >
            Have a project in mind? Let&apos;s talk <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
