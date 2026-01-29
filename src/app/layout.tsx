import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sharjeel - Software Engineer',
  description: 'Portfolio of Sharjeel, a software engineer specializing in modern web technologies, and innovative solutions.',
  keywords: 'software engineer, portfolio, web development, Next.js, React',
  authors: [{ name: 'Sharjeel' }],
  openGraph: {
    title: 'Sharjeel - Software Engineer',
    description: 'Explore my portfolio showcasing cutting-edge projects and expertise.',
    url: 'https://sharjeel.dev',
    siteName: 'Sharjeel Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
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
    <html lang="en">
      <body className={`${inter.className} relative overflow-x-hidden`}>

        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  )
}