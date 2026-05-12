'use client'

import React, { useEffect, useState, useRef } from 'react'
import Matter from 'matter-js'
import { motion, AnimatePresence } from 'framer-motion'

interface AntiGravityProps {
  isActive: boolean
  onRestore: () => void
}

export function AntiGravity({ isActive, onRestore }: AntiGravityProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const engineRef = useRef<Matter.Engine | null>(null)
  const renderRef = useRef<Matter.Render | null>(null)
  const runnerRef = useRef<Matter.Runner | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    if (!isActive) return

    // Initialize Matter.js
    const engine = Matter.Engine.create()
    const world = engine.world
    engineRef.current = engine

    const render = Matter.Render.create({
      element: document.body,
      engine: engine,
      options: {
        width: window.innerWidth,
        height: window.innerHeight,
        wireframes: false,
        background: 'transparent'
      }
    })
    // Hide the actual canvas, we'll use DOM elements
    render.canvas.style.position = 'fixed'
    render.canvas.style.top = '0'
    render.canvas.style.left = '0'
    render.canvas.style.pointerEvents = 'none'
    render.canvas.style.zIndex = '-1'
    renderRef.current = render

    const runner = Matter.Runner.create()
    Matter.Runner.run(runner, engine)
    runnerRef.current = runner

    // Find all visible elements to apply physics to
    const elements = document.querySelectorAll('section, h1, h2, h3, p, .card-base, button, a, img')
    const bodiesMap = new Map<HTMLElement, Matter.Body>()

    elements.forEach((el) => {
      const element = el as HTMLElement
      const rect = element.getBoundingClientRect()
      
      if (rect.width > 0 && rect.height > 0) {
        const body = Matter.Bodies.rectangle(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          rect.width,
          rect.height,
          {
            restitution: 0.6,
            friction: 0.1,
            density: 0.001
          }
        )
        
        element.style.position = 'fixed'
        element.style.top = '0'
        element.style.left = '0'
        element.style.width = `${rect.width}px`
        element.style.height = `${rect.height}px`
        element.style.margin = '0'
        element.style.zIndex = '1000'
        element.style.pointerEvents = 'none'
        
        Matter.World.add(world, body)
        bodiesMap.set(element, body)
      }
    })

    // Add boundaries
    const ground = Matter.Bodies.rectangle(
      window.innerWidth / 2,
      window.innerHeight + 50,
      window.innerWidth,
      100,
      { isStatic: true }
    )
    const leftWall = Matter.Bodies.rectangle(
      -50,
      window.innerHeight / 2,
      100,
      window.innerHeight,
      { isStatic: true }
    )
    const rightWall = Matter.Bodies.rectangle(
      window.innerWidth + 50,
      window.innerHeight / 2,
      100,
      window.innerHeight,
      { isStatic: true }
    )
    Matter.World.add(world, [ground, leftWall, rightWall])

    // Update loop
    const update = () => {
      bodiesMap.forEach((body, element) => {
        const { x, y } = body.position
        const angle = body.angle
        element.style.transform = `translate(${x - rects.get(element)!.width / 2}px, ${y - rects.get(element)!.height / 2}px) rotate(${angle}rad)`
      })
      if (isActive) requestAnimationFrame(update)
    }

    const rects = new Map<HTMLElement, DOMRect>()
    elements.forEach(el => rects.set(el as HTMLElement, el.getBoundingClientRect()))

    requestAnimationFrame(update)
    setIsInitialized(true)

    return () => {
      // Cleanup Matter.js
      if (renderRef.current) {
        renderRef.current.canvas.remove()
        Matter.Render.stop(renderRef.current)
      }
      if (runnerRef.current) Matter.Runner.stop(runnerRef.current)
      if (engineRef.current) Matter.Engine.clear(engineRef.current)
      
      // Reset element styles
      elements.forEach((el) => {
        const element = el as HTMLElement
        element.style.position = ''
        element.style.top = ''
        element.style.left = ''
        element.style.width = ''
        element.style.height = ''
        element.style.margin = ''
        element.style.zIndex = ''
        element.style.pointerEvents = ''
        element.style.transform = ''
      })
    }
  }, [isActive])

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[2000]"
        >
          <div className="bg-card border border-border-default px-6 py-4 rounded-xl flex items-center gap-4 shadow-2xl">
            <span className="text-primary-text text-sm">Gravity happened. 🌍</span>
            <button 
              onClick={onRestore}
              className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Restore
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
