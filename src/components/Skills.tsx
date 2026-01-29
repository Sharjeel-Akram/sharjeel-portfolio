'use client'

import { motion } from 'framer-motion'
import { Code, Database, Globe, Cloud, Cpu, Link, GitBranch, Send, CheckSquare, MousePointer, Users, RefreshCw, Brain, Lightbulb, Network, Zap } from 'lucide-react'

const skillCategories = {
  'Language': [
    { name: 'JavaScript', icon: Code },
    { name: 'TypeScript', icon: Code },
    { name: 'Python', icon: Code }
  ],
  'Frontend': [
    { name: 'React.js', icon: Globe },
    { name: 'Next.js', icon: Globe },
    { name: 'Redux', icon: Database },
    { name: 'React Query', icon: Database },
    { name: 'Tailwind CSS', icon: Globe },
    { name: 'App Router', icon: Globe },
    { name: 'SSR/SSG/ISR', icon: Globe }
  ],
  'Backend': [
    { name: 'Node.js', icon: Cpu },
    { name: 'Express.js', icon: Cpu },
    { name: 'REST APIs', icon: Cpu },
    { name: 'MongoDB', icon: Database },
    { name: 'MySQL', icon: Database }
  ],
  'DevOps': [
    { name: 'Docker', icon: Database },
    { name: 'Kubernetes', icon: Cloud }
  ],
  'Integrations': [
    { name: 'Salesforce', icon: Link },
    { name: 'ServiceNow', icon: Link },
    { name: 'HubSpot', icon: Link },
    { name: 'Microsoft Dynamics', icon: Link },
    { name: 'CTI Connectors', icon: Link }
  ],
  'Tools': [
    { name: 'Git', icon: GitBranch },
    { name: 'Postman', icon: Send },
    { name: 'Jira', icon: CheckSquare },
    { name: 'VS Code', icon: Code },
    { name: 'Cursor', icon: MousePointer }
  ],
  'Soft Skills': [
    { name: 'Teamwork', icon: Users },
    { name: 'Adaptability', icon: RefreshCw },
    { name: 'Critical Thinking', icon: Brain },
    { name: 'Problem Solving', icon: Lightbulb },
    { name: 'Networking', icon: Network },
    { name: 'Self-Motivation', icon: Zap }
  ]
}

const categoryColors = {
  'Language': '#3B82F6',
  'Frontend': '#10B981',
  'Backend': '#F59E0B',
  'DevOps': '#8B5CF6',
  'Integrations': '#EF4444',
  'Tools': '#6B7280',
  'Soft Skills': '#EC4899'
}

export default function Skills() {
  return (
    <section className="py-10 px-8 about-bg">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-6 gradient-text text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          Skills & Technologies
        </motion.h2>
        {(Object.entries(skillCategories) as [keyof typeof categoryColors, typeof skillCategories[keyof typeof skillCategories]][]).map(([category, skills], categoryIndex) => (
          <div key={category} className="mb-6">
            <motion.h3
              className="text-2xl font-semibold mb-4 text-center gradient-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: categoryIndex * 0.1 }}
            >
              {category}
            </motion.h3>
            <hr className="w-20 mx-auto mb-4 border-t-2" style={{ borderColor: categoryColors[category] }} />
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {skills.map((skill, index) => {
                const Icon = skill.icon
                return (
                  <motion.div
                    key={skill.name}
                    className="glass p-1 sm:p-2 rounded-lg text-center hover:scale-110 hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -5, boxShadow: `0 10px 30px ${categoryColors[category]}40` }}
                    style={{ background: `linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))`, border: `2px solid ${categoryColors[category]}` }}
                  >
                    <div className="flex items-center justify-center">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:text-highlight transition-colors" style={{ color: categoryColors[category] }} />
                      <span className="ml-2 font-medium text-xs sm:text-sm">{skill.name}</span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}