'use client'

import { motion, useAnimation } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react'
import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const controls = useAnimation()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
      // Success animation
      controls.start({
        scale: [1, 1.05, 1],
        transition: { duration: 0.5 }
      })
    } catch (error) {
      setSubmitStatus('error')
      // Error shake animation
      controls.start({
        x: [0, -10, 10, -10, 10, 0],
        transition: { duration: 0.5 }
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleWhatsApp = () => {
    const whatsappMessage = `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`
    const url = `https://wa.me/923480690353?text=${encodeURIComponent(whatsappMessage)}`
    window.open(url, '_blank')
  }

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: 'sharjeel.akram0200@gmail.com',
      color: 'text-blue-600 dark:text-blue-400',
      gradient: 'from-blue-500/20 to-cyan-500/20'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+923480690353',
      color: 'text-green-600 dark:text-green-400',
      gradient: 'from-green-500/20 to-emerald-500/20'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Punjab, PK',
      color: 'text-purple-600 dark:text-purple-400',
      gradient: 'from-purple-500/20 to-pink-500/20'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  }

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, 0, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  const pulseVariants = {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 0.9,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const magneticEffect = (e: React.MouseEvent, element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const deltaX = e.clientX - centerX
    const deltaY = e.clientY - centerY
    const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2)
    const maxDistance = 100

    if (distance < maxDistance) {
      const strength = (maxDistance - distance) / maxDistance
      const moveX = deltaX * strength * 0.3
      const moveY = deltaY * strength * 0.3
      element.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`
    } else {
      element.style.transform = 'translate(0px, 0px) scale(1)'
    }
  }

  return (
    <section id="contact" className="py-8 px-4 sm:py-10 sm:px-6 lg:px-8 relative overflow-hidden about-bg">
      <div className="max-w-6xl mx-auto">
        {/* <motion.h2
          className="text-4xl md:text-5xl font-bold mb-6 gradient-text text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {"Get In Touch".split("").map((letter, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className="inline-block"
              style={{ display: letter === " " ? "inline" : "inline-block" }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.h2> */}

        {/* Single Card Layout */}
        <motion.div
          className="glass p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl sm:rounded-3xl shadow-2xl"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            transition: { duration: 0.3 }
          }}
        >
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Left Side - Contact Info */}
            <div className="space-y-6 sm:space-y-8">
              <motion.h3
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-4 sm:mb-6 gradient-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Let&apos;s Connect
              </motion.h3>
              <motion.p
                className="mb-6 sm:mb-8 text-gray-700 dark:text-white text-base sm:text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                I&apos;m always open to discussing new opportunities, interesting projects, or just having a chat about technology.
                Feel free to reach out!
              </motion.p>

              <motion.div
                className="space-y-3 sm:space-y-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {contactItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className={`flex items-center gap-3 sm:gap-4 pl-2 pr-3 py-2.5 sm:p-4 rounded-lg sm:rounded-xl hover:bg-gradient-to-r hover:${item.gradient} transition-all duration-500 cursor-pointer group relative overflow-hidden`}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.05,
                      x: 15,
                      boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.3)",
                      transition: { type: "spring", stiffness: 300, damping: 20 }
                    }}
                    whileTap={{ scale: 0.95 }}
                    onMouseMove={(e) => magneticEffect(e, e.currentTarget as HTMLElement)}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.transform = 'translate(0px, 0px) scale(1)'
                    }}
                  >
                    <motion.div
                      className={`p-2 sm:p-3 bg-gradient-to-br from-white/20 to-white/10 rounded-full group-hover:scale-125 transition-all duration-500 relative z-10`}
                      whileHover={{
                        rotate: [0, -10, 10, -10, 0],
                        transition: { duration: 0.5 }
                      }}
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.7, 1, 0.7]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.5,
                          ease: "easeInOut"
                        }}
                      >
                        <item.icon size={20} className={`${item.color} sm:w-6 sm:h-6`} />
                      </motion.div>
                    </motion.div>
                    <div className="relative z-10">
                      <motion.p
                        className="font-medium text-sm sm:text-base text-gray-900 dark:text-white"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        {item.label}
                      </motion.p>
                      <motion.p
                        className="text-xs sm:text-sm text-gray-600 dark:text-white break-all"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400, delay: 0.1 }}
                      >
                        {item.value}
                      </motion.p>
                    </div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-xl"
                      style={{
                        background: `linear-gradient(45deg, ${item.gradient.split(' ')[1]}, ${item.gradient.split(' ')[3]})`
                      }}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Side - Contact Form */}
            <motion.form
              className="space-y-5 sm:space-y-6"
              animate={controls}
              onSubmit={handleSubmit}
            >
              <motion.h3
                className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 gradient-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Send a Message
              </motion.h3>

              <div className="space-y-4 sm:space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <motion.label
                    htmlFor="name"
                    className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 text-gray-900 dark:text-white"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    Name
                  </motion.label>
                  <motion.input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 sm:p-4 text-sm sm:text-base bg-transparent border border-gray-400 dark:border-white/20 rounded-lg sm:rounded-xl focus:outline-none focus:border-blue-500 dark:focus:border-text focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-text/20 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    placeholder="Your name"
                    required
                    whileFocus={{
                      scale: 1.02,
                      boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
                      transition: { type: "spring", stiffness: 300 }
                    }}
                    whileHover={{
                      borderColor: "rgba(59, 130, 246, 0.5)",
                      transition: { duration: 0.2 }
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <motion.label
                    htmlFor="email"
                    className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 text-gray-900 dark:text-white"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    Email
                  </motion.label>
                  <motion.input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 sm:p-4 text-sm sm:text-base bg-transparent border border-gray-400 dark:border-white/20 rounded-lg sm:rounded-xl focus:outline-none focus:border-blue-500 dark:focus:border-text focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-text/20 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    placeholder="your.email@example.com"
                    required
                    whileFocus={{
                      scale: 1.02,
                      boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
                      transition: { type: "spring", stiffness: 300 }
                    }}
                    whileHover={{
                      borderColor: "rgba(59, 130, 246, 0.5)",
                      transition: { duration: 0.2 }
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <motion.label
                    htmlFor="message"
                    className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 text-gray-900 dark:text-white"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    Message
                  </motion.label>
                  <motion.textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 sm:p-4 text-sm sm:text-base bg-transparent border border-gray-400 dark:border-white/20 rounded-lg sm:rounded-xl focus:outline-none focus:border-blue-500 dark:focus:border-text focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-text/20 transition-all duration-300 resize-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    placeholder="Tell me about your project or just say hello!"
                    required
                    whileFocus={{
                      scale: 1.02,
                      boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
                      transition: { type: "spring", stiffness: 300 }
                    }}
                    whileHover={{
                      borderColor: "rgba(59, 130, 246, 0.5)",
                      transition: { duration: 0.2 }
                    }}
                  />
                </motion.div>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <motion.div
                  className="flex items-center gap-2 text-sm sm:text-base text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-green-200 dark:border-green-800"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 200,
                      damping: 15
                    }
                  }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                >
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 0.8,
                      ease: "easeInOut"
                    }}
                  >
                    <CheckCircle size={20} />
                  </motion.div>
                  <span className="font-medium">Message sent successfully!</span>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  className="flex items-center gap-2 text-sm sm:text-base text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-red-200 dark:border-red-800"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    x: [0, -5, 5, -5, 5, 0],
                    transition: {
                      x: { duration: 0.5, ease: "easeInOut" },
                      default: { type: "spring", stiffness: 200, damping: 15 }
                    }
                  }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                >
                  <motion.div
                    animate={{
                      rotate: [0, -10, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 0.6,
                      ease: "easeInOut"
                    }}
                  >
                    <AlertCircle size={20} />
                  </motion.div>
                  <span className="font-medium">Failed to send message. Please try again.</span>
                </motion.div>
              )}

              <div className="flex gap-2 sm:gap-3 md:gap-4">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-text dark:to-blue-400 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl text-xs sm:text-sm md:text-base font-semibold hover:from-blue-700 hover:to-purple-700 dark:hover:from-opacity-80 dark:hover:to-blue-500 transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl relative overflow-hidden group"
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                    boxShadow: "0 15px 35px -10px rgba(59, 130, 246, 0.5)",
                    transition: { type: "spring", stiffness: 300, damping: 20 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  onMouseMove={(e) => magneticEffect(e, e.currentTarget as HTMLElement)}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = 'translate(0px, 0px) scale(1)'
                  }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      backgroundSize: "200% 200%"
                    }}
                  />
                  <motion.div className="relative z-10 flex items-center gap-2">
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Send size={20} />
                      </motion.div>
                    ) : (
                      <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Send size={20} />
                      </motion.div>
                    )}
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </motion.div>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl text-xs sm:text-sm md:text-base font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 shadow-lg hover:shadow-xl relative overflow-hidden group"
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                    boxShadow: "0 15px 35px -10px rgba(34, 197, 94, 0.5)",
                    transition: { type: "spring", stiffness: 300, damping: 20 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  viewport={{ once: true }}
                  onMouseMove={(e) => magneticEffect(e, e.currentTarget as HTMLElement)}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = 'translate(0px, 0px) scale(1)'
                  }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      backgroundSize: "200% 200%"
                    }}
                  />
                  <motion.div className="relative z-10 flex items-center gap-2">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <MessageCircle size={20} />
                    </motion.div>
                    <span>Send via WhatsApp</span>
                  </motion.div>
                </motion.button>
              </div>
            </motion.form>
          </div>
        </motion.div>
      </div>
      <footer className="text-center py-4 text-gray-500 text-sm">
        © 2026 Sharjeel Akram. All rights reserved.
      </footer>
    </section>
  )
}