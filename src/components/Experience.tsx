'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    title: 'Front-End Developer',
    company: 'Zarraud Group of Companies — Payon.app',
    period: 'June 2025 - Present',
    description: 'Leading the front-end team for Payon.app, architecting with Next.js and React, implementing role-based routing, optimizing data flows with React Query, and providing technical leadership and mentorship.'
  },
  {
    title: 'Software Engineer',
    company: 'Expertflow — Chat, Voice, Video Contact Center Solutions',
    period: 'Feb 2024 - Present',
    description: 'Developed JavaScript APIs for CRM integrations, optimized Express.js endpoints, implemented containerized deployments with Docker and Kubernetes, and collaborated on custom integrations.'
  },
  {
    title: 'Full Stack Developer',
    company: 'DHives Pvt Limited',
    period: 'June 2023 - Dec 2023',
    description: 'Developed RESTful APIs with Node.js and Express.js, debugged critical bugs, collaborated in agile sprints, and optimized database queries for improved system performance.'
  }
]

export default function Experience() {
  return (
    <section className="py-12 md:py-10 px-4 md:px-8 experience-bg">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6 md:mb-6 gradient-text text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Professional Experience
        </motion.h2>
        <div className="relative">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-text to-highlight"></div>
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="mb-8 md:mb-12 ml-10 md:ml-16 relative"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="absolute -left-10 md:-left-16 w-3 h-3 md:w-4 md:h-4 bg-text dark:bg-blue-400 rounded-full border-2 md:border-4 border-primary dark:border-blue-200 animate-pulse"></div>
              <div className="glass p-4 md:p-6 rounded-lg hover:shadow-2xl transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 md:mb-4 gap-1 md:gap-0">
                  <h3 className="text-lg md:text-xl font-semibold">{exp.title}</h3>
                  <span className="text-sm md:text-base text-gray-600 dark:text-gray-400 font-medium">{exp.period}</span> 
                </div>
                <p className="text-sm md:text-base text-highlight dark:text-blue-300 font-medium mb-2">{exp.company}</p>
                <p className="text-sm md:text-base mb-4 text-gray-300 leading-relaxed">{exp.description}</p>
                {/* <ul className="list-disc list-inside text-sm text-gray-400">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul> */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}