import Link from 'next/link'
import React from 'react'

const CLIQR_LIVE = 'https://clicqr.vercel.app/'

export function CliqrSpotlight() {
  return (
    <section
      className="section-padding border-b border-border-default bg-card/80 backdrop-blur-sm"
      aria-labelledby="cliqr-spotlight-heading"
    >
      <div className="container-custom">
        <div className="card-base flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10 border-accent/25 ring-1 ring-inset ring-accent/10">
          <div className="min-w-0 space-y-3 md:max-w-2xl">
            <p className="text-[11px] font-mono-custom uppercase tracking-[0.2em] text-accent">
              Personal product
            </p>
            <h2 id="cliqr-spotlight-heading" className="text-[28px] sm:text-[36px] font-semibold tracking-tight">
              CLIQR
            </h2>
            <p className="text-base text-muted-text">
              A unified inbox for WhatsApp, Instagram, Gmail, and Outlook — with AI drafts and revenue-focused
              routing. This is the product I ship, sell, and iterate on every week.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row sm:items-center md:w-auto md:flex-col md:items-stretch lg:flex-row">
            <a
              href={CLIQR_LIVE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2 text-center"
              aria-label="Open CLIQR live app on Vercel in a new tab"
            >
              Open live app →
            </a>
            <Link
              href="#projects"
              className="btn-outline inline-flex items-center justify-center text-center"
              aria-label="Jump to Selected Work to read the CLIQR case study"
            >
              View in Selected Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
