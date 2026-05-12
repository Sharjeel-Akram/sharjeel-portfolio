'use client'

import React, { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const roles = [
  'Software Engineer',
  'Full Stack Developer',
  'AI & Automation Engineer',
  'CRM Integration Specialist',
  'Your Digital Growth Partner',
]

const SOCIAL_LINKS = [
  {
    href: 'https://github.com/Sharjeel-Akram',
    ariaLabel: 'GitHub',
    Icon: Github,
    activeClass: 'text-[#181717] dark:text-[#f0f6fc]',
    activeBgClass:
      'bg-neutral-100 shadow-sm ring-1 ring-neutral-200/80 dark:bg-[#21262d] dark:ring-white/15',
  },
  {
    href: 'https://linkedin.com/in/sharjeel-akram',
    ariaLabel: 'LinkedIn',
    Icon: Linkedin,
    /** Solid brand tile when active (hover or carousel) — white icon on LinkedIn blue */
    activeClass: 'text-white',
    activeBgClass: 'bg-[#0A66C2] shadow-md ring-1 ring-[#0A66C2] dark:bg-[#0A66C2] dark:ring-white/20',
  },
  {
    href: 'mailto:sharjeel.akram0200@gmail.com',
    ariaLabel: 'Email',
    Icon: Mail,
    activeClass: 'text-[#EA4335]',
    activeBgClass:
      'bg-[#EA4335]/10 shadow-sm ring-1 ring-[#EA4335]/25 dark:bg-[#EA4335]/18 dark:ring-[#EA4335]/30',
  },
] as const

const SOCIAL_ROTATE_MS = 2800

export function Hero() {
  const reduceMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [activeSocial, setActiveSocial] = useState(0)
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const typingSpeed = isDeleting ? 40 : 80

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      } else {
        setDisplayedText(
          isDeleting
            ? currentRole.substring(0, displayedText.length - 1)
            : currentRole.substring(0, displayedText.length + 1)
        )
      }
    }, typingSpeed)

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, roleIndex])

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSocial((i) => (i + 1) % SOCIAL_LINKS.length)
    }, SOCIAL_ROTATE_MS)
    return () => clearInterval(id)
  }, [])

  const stats = [
    { value: '3+', label: 'Years of Experience' },
    { value: '50+', label: 'Projects Delivered' },
    { value: '4', label: 'CRM Platforms Integrated' },
    { value: '60%', label: 'Bug Reduction Achieved' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section className="relative flex min-h-[100dvh] min-h-screen items-center justify-center pt-14 pb-10 sm:pb-12 md:pt-22 md:pb-0">
      <div className="container-custom flex w-full max-w-full flex-col items-center px-4 text-center sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full space-y-6 pt-12 text-center sm:space-y-7 sm:pt-16 md:space-y-8 md:pt-12"
        >
          <motion.div
            variants={itemVariants}
            className="mx-auto inline-flex max-w-[min(100%,20rem)] flex-wrap items-center justify-center gap-2 rounded-full border border-border-default bg-elevated px-3 py-1.5 text-[11px] font-medium leading-snug text-muted-text sm:max-w-none sm:px-3.5 sm:text-xs"
          >
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-success" />
            <span>Available for Freelance &amp; Contract Work</span>
          </motion.div>

          <div className="-mt-4 space-y-2 sm:-mt-5 sm:space-y-2.5 md:-mt-4 md:space-y-3">
            <motion.h1
              variants={itemVariants}
              className="mx-auto w-full max-w-4xl px-1 text-center font-heading text-[1.85rem] font-bold leading-[1.15] tracking-tight text-balance sm:text-[2.35rem] md:text-[56px] lg:text-[64px]"
            >
              Hi, I&apos;m Sharjeel Akram
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="flex min-h-[2.5rem] w-full items-center justify-center px-2 sm:min-h-[2.75rem] md:min-h-12"
            >
              <p className="w-full min-w-0 text-balance px-1 font-heading text-lg font-semibold text-accent sm:text-2xl md:text-3xl">
                {displayedText}
                <span className="ml-1 inline-block animate-pulse align-middle">|</span>
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mx-auto max-w-[560px] px-1 text-base leading-relaxed sm:text-lg"
            >
              I build intelligent, high-performance digital systems — from CRM-integrated contact centers to
              AI-powered automation workflows — that make businesses faster, smarter, and more profitable.
            </motion.p>
          </div>

          <motion.div
            variants={itemVariants}
            className="mx-auto flex w-full max-w-md flex-row flex-wrap items-stretch justify-center gap-3 pt-2 sm:max-w-none sm:gap-4"
          >
            <Link
              href="#projects"
              className="btn-primary inline-flex min-h-[48px] flex-1 basis-0 items-center justify-center gap-2 px-3 py-3 text-center sm:flex-initial sm:px-8"
            >
              View My Work <ArrowRight size={18} className="shrink-0" />
            </Link>
            <Link
              href="/Sharjeel_CV.pdf"
              className="btn-outline inline-flex min-h-[48px] flex-1 basis-0 items-center justify-center gap-2 px-3 py-3 text-center sm:flex-initial sm:px-8"
            >
              Download CV <Download size={18} className="shrink-0" />
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-8 pt-2 sm:gap-10 md:pt-4"
          >
            {SOCIAL_LINKS.map(({ href, ariaLabel, Icon, activeClass, activeBgClass }, idx) => {
              const highlighted = hoveredSocial !== null ? hoveredSocial : activeSocial
              const isActive = highlighted === idx
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl p-2.5 transition-all duration-500 ease-out',
                    isActive
                      ? cn(activeBgClass, activeClass, !reduceMotion && 'scale-110', 'border-transparent')
                      : cn(
                          'scale-100 border border-border-default/50 bg-elevated/70 text-subtle-text/35 dark:bg-elevated/45',
                          'hover:border-border-default hover:bg-elevated'
                        )
                  )}
                  aria-label={ariaLabel}
                  onMouseEnter={() => setHoveredSocial(idx)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  onFocus={() => setHoveredSocial(idx)}
                  onBlur={() => setHoveredSocial(null)}
                >
                  <Icon size={22} className="sm:h-6 sm:w-6" aria-hidden />
                </Link>
              )
            })}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-x-8 gap-y-10 border-t border-border-default pt-4 md:grid-cols-4 md:gap-x-0 md:gap-y-0 md:pt-6"
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={cn(
                  'flex min-h-[5rem] flex-col items-center justify-center gap-1.5 text-center sm:min-h-0 sm:gap-2',
                  'px-4 py-1 md:min-h-[6rem] md:px-6 lg:px-10',
                  idx > 0 && 'md:border-l md:border-border-default'
                )}
              >
                <span className="font-heading text-2xl font-bold tabular-nums text-primary-text sm:text-3xl md:text-4xl">
                  {stat.value}
                </span>
                <span className="max-w-[12rem] text-[10px] uppercase leading-snug tracking-widest text-subtle-text sm:max-w-[14rem] sm:text-xs md:leading-normal">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
