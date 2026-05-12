'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const highlights = [
  {
    title: 'What I Build',
    description: 'Scalable web architectures and intelligent automation systems tailored for high-growth enterprises.'
  },
  {
    title: 'How I Work',
    description: 'With precision, transparency, and a focus on measurable business outcomes over pure code.'
  },
  {
    title: 'Why Clients Return',
    description: 'I bridge the gap between technical complexity and business growth, delivering results that last.'
  }
]

export function About() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden bg-card"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_15%_95%,rgba(37,99,235,0.11),transparent)] dark:bg-[radial-gradient(ellipse_65%_50%_at_15%_95%,rgba(37,99,235,0.16),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_90%_8%,rgba(147,51,234,0.05),transparent)] dark:bg-[radial-gradient(ellipse_55%_45%_at_90%_8%,rgba(147,51,234,0.09),transparent)]"
        aria-hidden
      />

      <div className="container-custom relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          {/* Photo Column */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 relative aspect-square"
          >
            <div className="relative h-full w-full border border-border-default rounded-2xl overflow-hidden grayscale transition-all duration-500 hover:grayscale-0">
              <Image
                src="/Profile.jpeg"
                alt="Sharjeel Akram"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -right-4 w-full h-full border border-border-default -z-10 rounded-2xl"></div>
          </motion.div>

          {/* Content Column */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <h2 className="">About Me</h2>
              <p className="text-lg">
                I am a Software Engineer based in Lahore, Pakistan, specializing in building high-performance digital systems. My expertise spans from deep CRM integrations to autonomous AI agents that solve complex business challenges.
              </p>
              <p>
                I thrive at the intersection of robust backend architecture and intuitive frontend experiences. My goal is to deliver software that isn&apos;t just functional, but serves as a catalyst for business efficiency and growth.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {highlights.map((item, idx) => (
                <div key={idx} className="card-base p-6 space-y-3">
                  <h3 className="text-base text-primary-text">{item.title}</h3>
                  <p className="text-xs leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}