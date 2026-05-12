'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Bot, 
  Cpu, 
  Zap, 
  Layout, 
  Settings, 
  Cloud,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    id: '01',
    title: 'AI Chatbots & Assistants',
    description: 'Custom AI-powered chatbots for customer support, lead generation, and sales — available 24/7 without human intervention. Built on OpenAI, LangChain, and your existing business tools.',
    icon: Bot
  },
  {
    id: '02',
    title: 'AI Agents & Workflows',
    description: 'Autonomous AI agents that think, plan, and execute complex multi-step business tasks — from data retrieval to decision-making and automated reporting.',
    icon: Cpu
  },
  {
    id: '03',
    title: 'Business Process Automation',
    description: 'Eliminate repetitive manual work using n8n, Make.com, and Zapier. Connect your apps, automate workflows, and save hundreds of hours every month.',
    icon: Zap
  },
  {
    id: '04',
    title: 'Full Stack Web Development',
    description: 'Blazing-fast, SEO-optimized, fully responsive web applications built with Next.js, React.js, and Node.js — from MVPs to enterprise-scale platforms.',
    icon: Layout
  },
  {
    id: '05',
    title: 'CRM Integration & CTI Connectors',
    description: 'Deep integrations with Salesforce, HubSpot, ServiceNow, and Microsoft Dynamics using REST APIs and Cisco Finesse CTI — removing up to 8 minutes of manual work per call.',
    icon: Settings
  },
  {
    id: '06',
    title: 'DevOps & Cloud Infrastructure',
    description: 'Containerize and ship with Docker and Kubernetes. Achieve zero-downtime deployments and 40%+ reduction in unplanned downtime across your production systems.',
    icon: Cloud
  }
]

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
        <div className="max-w-2xl mb-16">
          <h2 className="mb-4">Services</h2>
          <p className="text-lg">
            I provide specialized engineering services designed to modernize operations 
            and accelerate growth through intelligent automation and robust architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card-base group"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-lg border border-border-default text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <service.icon size={24} />
                  </div>
                  <span className="font-mono-custom text-subtle-text">[{service.id}]</span>
                </div>
                <h3 className="mb-3 text-xl">{service.title}</h3>
                <p className="text-sm mb-6 flex-grow">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link 
            href="#contact" 
            className="inline-flex items-center gap-2 text-accent font-medium hover:underline transition-all"
          >
            Have a project in mind? Let&apos;s talk <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
