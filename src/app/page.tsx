import React from 'react'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { CliqrSpotlight } from '@/components/CliqrSpotlight'
import { About } from '@/components/About'
import { Services } from '@/components/Services'
import { Skills } from '@/components/Skills'
import { Experience } from '@/components/Experience'
import { Projects } from '@/components/Projects'
import { Testimonials } from '@/components/Testimonials'
import { Education } from '@/components/Education'
import { Contact } from '@/components/Contact'
import { FooterContainer } from '@/components/FooterContainer'
import { CliqrFloatingButton } from '@/components/CliqrFloatingButton'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navigation />
      <CliqrFloatingButton />
      
      <div id="hero">
        <Hero />
      </div>

      <CliqrSpotlight />
      
      <About />
      <Services />
      <Skills />
      <Experience />
      <Projects />
      <Testimonials />
      <Education />
      <Contact />
      
      <FooterContainer />
    </main>
  )
}