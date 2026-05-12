import type { Metadata } from 'next'
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const bricolage = Bricolage_Grotesque({ 
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const dmSans = DM_Sans({ 
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sharjeel Akram | Senior Software Engineer & AI Architect',
  description: 'Premium software engineering and AI automation solutions. I build intelligent, high-performance digital systems for modern businesses.',
  keywords: 'Sharjeel Akram, Software Engineer, AI Automation, Full Stack Developer, CRM Integration, Lahore, Pakistan',
  authors: [{ name: 'Sharjeel Akram' }],
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'Sharjeel Akram | Senior Software Engineer & AI Architect',
    description: 'Intelligent, high-performance digital systems — from CRM-integrated contact centers to AI-powered automation workflows.',
    url: 'https://sharjeel-akram.dev', // Update if known
    siteName: 'Sharjeel Akram Portfolio',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-body bg-background text-primary-text antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
