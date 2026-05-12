'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const experiences = [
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
      'Reduced first-connect failure rate from <span class="text-accent font-bold">~12%</span> to under <span class="text-accent font-bold">~2%</span> via JWT auth, input validation, and structured error handling.'
    ]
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
      'Mentored junior developers, improving team productivity and code quality.'
    ]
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
      'Maintained <span class="text-accent font-bold">~90%</span> on-time sprint delivery rate while handling simultaneous production triage.'
    ]
  }
]

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <h2 className="mb-16">Work Experience</h2>

        <div className="relative border-l border-border-default ml-4 md:ml-6 space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-10 md:pl-12">
              {/* Dot */}
              <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 bg-accent rounded-full border-4 border-background box-content"></div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-base"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl">{exp.role}</h3>
                      {exp.isCurrent && (
                        <span className="px-2 py-0.5 border border-accent/30 text-accent text-[10px] uppercase tracking-wider rounded-full font-semibold">
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="text-primary-text font-medium">{exp.company}</p>
                    {exp.subtitle && <p className="text-sm text-subtle-text italic">{exp.subtitle}</p>}
                  </div>
                  <div className="text-right md:text-right flex flex-col items-start md:items-end">
                    <span className="text-sm font-mono-custom text-primary-text">{exp.duration}</span>
                    <span className="text-xs text-subtle-text">{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-3 text-muted-text text-sm leading-relaxed">
                      <span className="text-accent mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent"></span>
                      <span dangerouslySetInnerHTML={{ __html: achievement }} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}