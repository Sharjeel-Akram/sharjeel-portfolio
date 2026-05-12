'use client'

import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

const CLIQR_LIVE = 'https://clicqr.vercel.app/'

/** Stays on-screen so the product link is always one tap away (Hero stays clean). */
export function CliqrFloatingButton() {
  return (
    <Link
      href={CLIQR_LIVE}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 flex max-w-[calc(100vw-2.5rem)] items-center gap-2 rounded-full border border-white/20 bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-lg outline outline-1 outline-white/10 transition hover:opacity-[0.96] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:border-white/10"
      aria-label="Open CLIQR — my unified inbox product (live)"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-75 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
      </span>
      <span className="whitespace-nowrap">CLIQR · Open app</span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden />
    </Link>
  )
}
