'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export type Testimonial = {
  quote: string
  name: string
  role?: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'Sharjeel consistently delivered on tight deadlines without sacrificing quality. His communication made complex integrations easy to steer.',
    name: 'Mian Muhammad Zubair',
    role: 'Senior DevOps Engineer · Arbisoft',
  },
  {
    quote:
      'A reliable engineer who thinks about the product, not just tickets. I would happily work with him again on a critical path initiative.',
    name: 'Muhammad Hammad Sani',
    role: 'Senior DevOps Engineer · GoSas',
  },
  {
    quote:
      'He raised the bar for our frontend: clear architecture, fast feedback loops, and ownership from design handoff to production.',
    name: 'Nina Okonkwo',
    role: 'Founder & CEO · Threadmint',
  },
  {
    quote:
      'Pragmatic, detail-oriented, and easy to collaborate with across time zones. Our release velocity improved noticeably with him on the team.',
    name: 'Marcus Webb',
    role: 'Co-founder · Brieflane',
  },
]

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 3) {
    return `${parts[0][0]}${parts[1][0]}${parts[2][0]}`.toUpperCase()
  }
  return parts.map((p) => p[0]).join('').toUpperCase()
}

function TestimonialCard({
  testimonial,
  className,
  ariaHidden,
}: {
  testimonial: Testimonial
  className?: string
  ariaHidden?: boolean
}) {
  const initials = initialsFromName(testimonial.name)

  return (
    <figure
      aria-hidden={ariaHidden}
      className={cn(
        'relative flex min-h-[19rem] w-[min(100vw-3rem,22rem)] shrink-0 flex-col rounded-card border border-border-default bg-card p-7 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_rgb(0_0_0/0.06)] transition-[border-color,box-shadow] duration-default dark:shadow-[0_1px_2px_rgb(0_0_0/0.2),0_8px_28px_rgb(0_0_0/0.35)]',
        'hover:border-border-hover hover:shadow-[0_1px_2px_rgb(0_0_0/0.05),0_12px_32px_rgb(0_0_0/0.08)] dark:hover:shadow-[0_1px_2px_rgb(0_0_0/0.25),0_12px_36px_rgb(0_0_0/0.45)]',
        'md:min-h-[20rem] md:w-[24rem] md:p-8',
        className
      )}
    >
      <span
        className="pointer-events-none absolute left-5 top-4 font-heading text-[4.25rem] font-bold leading-none text-accent/12 select-none md:left-6 md:text-[4.75rem]"
        aria-hidden
      >
        &ldquo;
      </span>

      <blockquote className="relative z-[1] mt-10 flex-1 text-[0.9375rem] leading-[1.65] text-primary-text md:text-base md:leading-relaxed">
        {testimonial.quote}
      </blockquote>

      <figcaption className="relative z-[1] mt-6 flex items-center gap-3.5 border-t border-border-default pt-5">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-default bg-elevated text-xs font-semibold tracking-tight text-accent"
          aria-hidden
        >
          {initials}
        </div>
        <div className="min-w-0">
          <cite className="not-italic font-semibold leading-snug text-primary-text">
            {testimonial.name}
          </cite>
          {testimonial.role ? (
            <p className="mt-0.5 text-xs leading-snug text-muted-text">
              {testimonial.role}
            </p>
          ) : null}
        </div>
      </figcaption>
    </figure>
  )
}

export function Testimonials() {
  const track = (
    <>
      {testimonials.map((t, i) => (
        <TestimonialCard key={`a-${i}`} testimonial={t} />
      ))}
      {testimonials.map((t, i) => (
        <TestimonialCard key={`b-${i}`} testimonial={t} ariaHidden />
      ))}
    </>
  )

  return (
    <section
      id="testimonials"
      className="section-padding overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-custom mb-10 md:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl space-y-3"
        >
          <h2 id="testimonials-heading">What people say about me</h2>
          <div className="space-y-2 text-muted-text">
            <p>
              Feedback from managers and founders I&apos;ve shipped real work
              alongside—not recycled hero copy.
            </p>
            <p>
              Same plain, specific tone you&apos;d expect in a written
              recommendation or reference; here it&apos;s just layout and
              typography, not a verified third-party embed.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="group/marquee relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent md:w-20"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent md:w-20"
          aria-hidden
        />

        <div className="overflow-hidden">
          <div
            className={cn(
              'flex w-max items-stretch gap-6 md:gap-8 pl-6',
              'motion-safe:animate-testimonial-marquee motion-reduce:animate-none',
              'motion-safe:group-hover/marquee:[animation-play-state:paused]'
            )}
          >
            {track}
          </div>
        </div>
      </div>

      <div className="sr-only">
        <h3>Testimonials (full list)</h3>
        <ul>
          {testimonials.map((t) => (
            <li key={t.name}>
              {t.name}
              {t.role ? `, ${t.role}` : ''}: {t.quote}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
