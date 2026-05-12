'use client'

import React, { useState } from 'react'
import { Footer } from './Footer'
import { AntiGravity } from './AntiGravity'

export function FooterContainer() {
  const [gravityActive, setGravityActive] = useState(false)

  const handleGravityTrigger = () => {
    setGravityActive(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleRestore = () => {
    setGravityActive(false)
    setTimeout(() => {
      window.location.reload()
    }, 100)
  }

  return (
    <>
      <Footer onGravityTrigger={handleGravityTrigger} />
      <AntiGravity 
        isActive={gravityActive} 
        onRestore={handleRestore} 
      />
    </>
  )
}
