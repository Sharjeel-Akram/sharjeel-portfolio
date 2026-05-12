'use client'

import React from 'react'
import Link from 'next/link'

const footerLinks = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

interface FooterProps {
  onGravityTrigger: () => void
}

export function Footer({ onGravityTrigger }: FooterProps) {
  return (
    <footer className="py-12 border-t border-border-default bg-background">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="text-xl font-semibold font-heading">
              Sharjeel<span className="text-accent">.</span>
            </Link>
            <p className="text-xs text-subtle-text">© 2025 Sharjeel Akram. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs font-medium text-subtle-text hover:text-primary-text transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onGravityTrigger}
              className="text-subtle-text hover:text-accent transition-all transform hover:scale-110 active:scale-95"
              title="Activate Anti-Gravity"
            >
              <span className="text-xs">⚡</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
