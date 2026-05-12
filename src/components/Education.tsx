'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Trophy, Award } from 'lucide-react'

export function Education() {
  return (
    <section
      id="education"
      className="section-padding relative overflow-hidden bg-elevated"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_35%_-15%,rgba(37,99,235,0.09),transparent)] dark:bg-[radial-gradient(ellipse_75%_50%_at_35%_-15%,rgba(37,99,235,0.13),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_55%_at_5%_95%,rgba(147,51,234,0.06),transparent)] dark:bg-[radial-gradient(ellipse_50%_55%_at_5%_95%,rgba(147,51,234,0.1),transparent)]"
        aria-hidden
      />

      <div className="container-custom relative">
        <h2 className="mb-12">Education & Recognition</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 card-base flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="p-4 bg-elevated border border-border-default rounded-xl text-accent">
              <GraduationCap size={32} />
            </div>
            <div>
              <h3 className="text-xl mb-4">Bachelor of Computer Science</h3>
              <p className="text-primary-text font-medium mb-1">Namal University, Mianwali</p>
              <p className="text-sm text-subtle-text">2019 – 2023</p>
            </div>
          </motion.div>

          {/* Achievements Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-base flex flex-col gap-4"
            >
              <div className="text-[#cd7f32]">
                <Trophy size={24} />
              </div>
              <div>
                <h4 className="text-primary-text font-semibold mb-1">Bronze Medal</h4>
                <p className="text-xs italic text-subtle-text mb-2">BS Computer Science — Namal University</p>
                <p className="text-xs">&quot;Awarded for exceptional academic skill and dedication.&quot;</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card-base flex flex-col gap-4"
            >
              <div className="text-accent">
                <Award size={24} />
              </div>
              <div>
                <h4 className="text-primary-text font-semibold mb-1">Dean&apos;s Roll of Honor</h4>
                <p className="text-xs italic text-subtle-text mb-2">Namal University, 2019–2023</p>
                <p className="text-xs">&quot;Consistently maintained high academic standards and outstanding performance.&quot;</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
