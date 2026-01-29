'use client'

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, ChevronDown, Github, Linkedin, Mail, Download, Sun, Moon, User, Code, Briefcase, Folder, Phone } from 'lucide-react'

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero')
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDark(savedTheme === 'dark')
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setIsDark(prefersDark)
    }
  }, [])

  useEffect(() => {
    // Apply theme to document
    document.documentElement.classList.toggle('dark', isDark)
    document.body.classList.toggle('light-mode', !isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 50)

      const navHeight = navRef.current?.offsetHeight || 0
      const threshold = navHeight + 20

      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= threshold && rect.bottom >= threshold
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseX.set(e.touches[0].clientX)
        mouseY.set(e.touches[0].clientY)
      }
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('touchmove', handleTouchMove)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [mouseX, mouseY])

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false)
    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        const navHeight = navRef.current?.offsetHeight || 0
        const elementTop = element.getBoundingClientRect().top + window.pageYOffset - navHeight - 20
        window.scrollTo({ top: elementTop, behavior: 'smooth' })
      }
    }, 300) 
  }

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  const navItems = [
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Folder },
    { id: 'contact', label: 'Contact', icon: Phone }
  ]

  return (
    <>
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-text via-highlight to-accent z-50"
        style={{ scaleX }}
        initial={{ scaleX: 0 }}
      />

      {/* Magnetic Cursor Effect */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 bg-text rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%'
        }}
        animate={{
          scale: isScrolled ? [1, 1.2, 1] : 1,
        }}
        transition={{
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
      />

      {/* Main Navigation */}
      <motion.nav
        ref={navRef}
        className="sm:fixed sticky top-4 w-full max-w-6xl mx-auto left-0 right-0 z-50 rounded-full bg-transparent"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Background */}
        {!isOpen && (
          <motion.div
            className="absolute inset-0 glass backdrop-blur-2xl rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0 } }}
            transition={{ duration: 0, delay: 0.4 }}
          />
        )}
        <div className="px-4 py-2 relative z-10">
          <div className="flex justify-between items-center">
            {/* Logo/Brand */}
            <motion.div
              className="flex items-center space-x-3 cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('hero')}
            >
              <motion.div
                className={`relative w-10 h-10 rounded-full flex items-center justify-center overflow-hidden ${
                  isDark 
                    ? 'bg-gradient-to-br from-sky-300 to-blue-500' 
                    : 'bg-gradient-to-br from-blue-600 to-purple-600'
                }`}
                animate={{
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.span
                  className="text-white font-bold text-xl"
                  animate={{
                    scale: [1, 1.2, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  S
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{
                    x: ['-100%', '100%']
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                />
              </motion.div>
              <div className="flex flex-col">
                <motion.span
                  className={`text-xl font-bold leading-tight ${isDark ? 'gradient-text' : 'text-gray-900'}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Sharjeel Akram
                </motion.span>
                <motion.span
                  className={`text-xs ${isDark ? 'text-white/60' : 'text-black/60'} font-medium`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Software Engineer
                </motion.span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 rounded-xl font-medium transition-all duration-300 group ${
                    activeSection === item.id
                      ? `text-white bg-gradient-to-r from-highlight to-accent shadow-lg`
                      : `${isDark ? 'text-white/80 hover:text-white' : 'text-black/80 hover:text-black'} hover:bg-${isDark ? 'white' : 'black'}/5`
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.05,
                    y: -2,
                    boxShadow: "0 10px 25px rgba(228, 69, 96, 0.15)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="flex items-center">
                    <span>{item.label}</span>
                  </span>
                  {activeSection === item.id && (
                    <motion.div
                      className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-text rounded-full"
                      layoutId="activeIndicator"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <motion.div
                    className="absolute inset-0 bg-text/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                    animate={{ scale: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.button>
              ))}
            </div>

            {/* Social Links & Theme Toggle */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Theme Toggle */}
              <motion.button
                onClick={toggleTheme}
                className="p-2 glass rounded-lg hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <motion.div
                  className="relative w-5 h-5"
                  animate={{ rotate: isDark ? 0 : 180 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={false}
                    animate={{
                      opacity: isDark ? 1 : 0,
                      scale: isDark ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Moon size={18} className="text-yellow-400" />
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={false}
                    animate={{
                      opacity: isDark ? 0 : 1,
                      scale: isDark ? 0 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Sun size={18} className="text-orange-400" />
                  </motion.div>
                </motion.div>
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-lg"
                  initial={{ x: '-100%' }}
                  animate={{ x: isDark ? '-100%' : '100%' }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </motion.button>
              <motion.a
                href="/Sharjeel_CV.pdf"
                download="Sharjeel_CV.pdf"
                className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 flex items-center space-x-2 ${
                  !isDark
                    ? 'bg-gradient-to-r from-highlight to-accent text-white shadow-lg'
                    : 'bg-white text-primary hover:bg-highlight hover:text-white'
                }`}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(228, 69, 96, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={16} />
                <span>Resume</span>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden p-3 glass rounded-xl hover:bg-white/10 transition-all duration-300"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{
                  rotate: isOpen ? 180 : 0,
                  scale: isOpen ? 1.1 : 1
                }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className="lg:hidden overflow-hidden z-50 glass backdrop-blur-2xl border-t border-white/10"
          initial={false}
          animate={{
            height: isOpen ? 'auto' : 0,
            opacity: isOpen ? 1 : 0
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Navigation Items */}
            <div className="space-y-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-between ${
                    activeSection === item.id
                      ? `bg-gradient-to-r from-highlight to-accent text-white border-l-4 border-text shadow-lg`
                      : `${isDark ? 'text-white/80 hover:bg-white/10 hover:text-white' : 'text-black/80 hover:bg-black/10 hover:text-black'}`
                  }`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-3">
                    <item.icon size={20} className={isDark ? 'text-white/70' : 'text-black/70'} />
                    <span>{item.label}</span>
                  </div>
                  {activeSection === item.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-3 h-3 bg-text rounded-full"
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className={`w-full px-4 py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-between ${
                isDark ? 'text-white/80 hover:bg-white/10 hover:text-white' : 'text-black/80 hover:bg-black/10 hover:text-black'
              }`}
              whileHover={{ scale: 1.02, x: 2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center space-x-3">
                <motion.div
                  className="relative w-5 h-5"
                  animate={{ rotate: isDark ? 0 : 180 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={false}
                    animate={{
                      opacity: isDark ? 1 : 0,
                      scale: isDark ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Moon size={20} className="text-yellow-400" />
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={false}
                    animate={{
                      opacity: isDark ? 0 : 1,
                      scale: isDark ? 0 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Sun size={20} className="text-orange-400" />
                  </motion.div>
                </motion.div>
                <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
              </div>
            </motion.button>
          </div>

        </motion.div>
      </motion.nav>

      {/* Mobile Menu Backdrop */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Scroll to Top Button */}
      <motion.button
        className={`fixed bottom-8 right-8 p-4 glass rounded-full shadow-2xl z-50 ${
          isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => scrollToSection('hero')}
        whileHover={{
          scale: 1.15,
          boxShadow: "0 0 30px rgba(228, 69, 96, 0.5)",
          rotate: 360
        }}
        whileTap={{ scale: 0.9 }}
        initial={{ y: 100 }}
        animate={{ y: isScrolled ? 0 : 100 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <ChevronDown className="w-6 h-6 rotate-180" />
      </motion.button>

      {/* Floating Resume Download Button */}
      <motion.a
        href="/Sharjeel_CV.pdf"
        download="Sharjeel_CV.pdf"
        className="fixed bottom-8 left-8 p-4 glass rounded-full shadow-2xl z-50 lg:hidden"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.4 }}
      >
        <Download size={20} className={isDark ? 'text-white' : 'text-black'} />
      </motion.a>

      {/* Floating Notification for Active Section */}
      <motion.div
        className={`fixed top-24 right-8 z-50 ${isScrolled ? 'block' : 'hidden'}`}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
      >
        <motion.div
          className={`glass px-4 py-2 rounded-xl text-sm font-medium ${isDark ? 'text-white border-white/20' : 'text-black border-black/20'}`}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {navItems.find(item => item.id === activeSection)?.label}
        </motion.div>
      </motion.div>
    </>
  )
}