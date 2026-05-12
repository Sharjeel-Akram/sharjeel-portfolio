'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from 'next-themes'

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Work', href: '#projects' },
  { name: 'Contact', href: '#contact' },
] as const

/** Order matches page top → bottom (see `page.tsx` + section `id`s) */
const SCROLL_SECTIONS = [
  { name: 'Home' as const, id: 'hero' },
  { name: 'About' as const, id: 'about' },
  { name: 'Services' as const, id: 'services' },
  { name: 'Skills' as const, id: 'skills' },
  { name: 'Experience' as const, id: 'experience' },
  { name: 'Work' as const, id: 'projects' },
  { name: 'Contact' as const, id: 'contact' },
] as const

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  /** Scroll: navbar shadow + active section highlight */
  useEffect(() => {
    if (!mounted) return

    const HEADER_OFFSET = 100

    const updateFromScroll = () => {
      setScrolled(window.scrollY > 20)

      const anchor = window.scrollY + HEADER_OFFSET
      let current: (typeof SCROLL_SECTIONS)[number]['name'] = 'Home'
      for (const { name, id } of SCROLL_SECTIONS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (anchor >= el.offsetTop) current = name
      }
      setActiveLink(current)
    }

    updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll, { passive: true })
    window.addEventListener('hashchange', updateFromScroll)
    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
      window.removeEventListener('hashchange', updateFromScroll)
    }
  }, [mounted])

  if (!mounted) return null

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 bg-background border-b border-border-default transition-[padding] duration-300',
        scrolled ? 'py-2.5 md:py-4' : 'py-2.5 md:py-6'
      )}
    >
      <div className="container-custom flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold font-heading flex items-center">
          Sharjeel<span className="text-accent">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setActiveLink(link.name)}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary-text',
                activeLink === link.name ? 'text-primary-text' : 'text-muted-text'
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full border border-border-default hover:border-border-hover transition-all text-muted-text hover:text-primary-text"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link
            href="#contact"
            className="border border-accent text-accent px-5 py-2 rounded-md text-sm font-medium transition-all hover:bg-accent hover:text-white"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full border border-border-default text-muted-text"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="text-primary-text" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>


      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background border-b border-border-default md:hidden overflow-hidden"
          >
            <div className="container-custom py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setIsOpen(false)
                    setActiveLink(link.name)
                  }}
                  className={cn(
                    'text-lg font-medium transition-colors',
                    activeLink === link.name ? 'text-primary-text' : 'text-muted-text'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="btn-primary text-center"
              >
                Hire Me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}