'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import Image from 'next/image'

const projects = [
  {
    title: '3D Portfolio Website',
    description: 'A cutting-edge portfolio with Three.js animations and modern design.',
    tech: ['Next.js', 'Three.js', 'Tailwind'],
    github: 'https://github.com/sharjeel/portfolio',
    demo: 'https://sharjeel.dev',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop'
  },
  {
    title: 'E-commerce Platform',
    description: 'Full-stack e-commerce solution with advanced features.',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/sharjeel/ecommerce',
    demo: 'https://ecommerce-demo.com',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop'
  },
  {
    title: 'AI Chat Application',
    description: 'Real-time chat app with AI integration.',
    tech: ['React', 'Socket.io', 'OpenAI'],
    github: 'https://github.com/sharjeel/ai-chat',
    demo: 'https://ai-chat-demo.com',
    image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&h=400&fit=crop'
  }
]

export default function Projects() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 projects-bg">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-6 gradient-text text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="glass p-6 rounded-lg hover:scale-105 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative mb-4 overflow-hidden rounded-lg">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-4">
                    <a href={project.github} className="p-2 bg-white/20 rounded-full hover:bg-white/40 transition-colors">
                      <Github size={20} />
                    </a>
                    <a href={project.demo} className="p-2 bg-white/20 rounded-full hover:bg-white/40 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="mb-4 text-gray-300">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="bg-highlight px-3 py-1 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}