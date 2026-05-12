'use client'

import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser'
import { cn } from '@/lib/utils'

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
const EMAILJS_CONFIGURED = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
)

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const timeFieldRef = useRef<HTMLInputElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = (data: FormData) => {
    const newErrors: Record<string, string> = {}
    if (!data.get('from_name')) newErrors.from_name = 'Name is required'
    if (!data.get('from_email')) {
      newErrors.from_email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(data.get('from_email') as string)) {
      newErrors.from_email = 'Invalid email format'
    }
    if (!data.get('title')) newErrors.title = 'Subject is required'
    if (!data.get('message')) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return

    const formData = new FormData(formRef.current)
    const newErrors = validateForm(formData)
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)

    if (!EMAILJS_CONFIGURED) {
      setIsSubmitting(false)
      alert(
        'Contact form email is not configured. Add NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to `.env.local` (from dashboard.emailjs.com), then restart the dev server.'
      )
      return
    }

    try {
      if (timeFieldRef.current) {
        timeFieldRef.current.value = new Date().toLocaleString(undefined, {
          dateStyle: 'medium',
          timeStyle: 'short',
        })
      }

      await emailjs.sendForm(
        EMAILJS_SERVICE_ID!,
        EMAILJS_TEMPLATE_ID!,
        formRef.current,
        EMAILJS_PUBLIC_KEY!
      )
      setIsSuccess(true)
    } catch (error) {
      console.error('EmailJS Error:', error)
      const serverMessage =
        error instanceof EmailJSResponseStatus && error.text
          ? error.text
          : ''
      alert(
        serverMessage
          ? `Email could not be sent (${serverMessage}). If this mentions Gmail or scopes, reconnect your email service in the EmailJS dashboard.`
          : 'Something went wrong. Please try again or email me directly.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="mb-6">Let&apos;s Work Together</h2>
              <p className="text-lg mb-8">
                I&apos;m currently available for freelance projects and contract roles. 
                If you have a challenge that needs solving, let&apos;s discuss how I can help.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-elevated border border-border-default flex items-center justify-center text-accent">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-subtle-text uppercase tracking-widest font-bold">Email</p>
                    <Link href="mailto:sharjeel.akram0200@gmail.com" className="text-primary-text hover:text-accent transition-colors">
                      sharjeel.akram0200@gmail.com
                    </Link>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-elevated border border-border-default flex items-center justify-center text-accent">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-subtle-text uppercase tracking-widest font-bold">Phone</p>
                    <Link href="tel:+923480690353" className="text-primary-text hover:text-accent transition-colors">
                      +92 (348) 0690353
                    </Link>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-elevated border border-border-default flex items-center justify-center text-accent">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-subtle-text uppercase tracking-widest font-bold">Location</p>
                    <p className="text-primary-text">Lahore, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border-default">
              <p className="text-xs text-subtle-text uppercase tracking-widest font-bold mb-4">Follow Me</p>
              <div className="flex gap-4">
                <Link href="https://github.com/Sharjeel-Akram" className="p-3 bg-elevated border border-border-default rounded-full text-subtle-text hover:text-primary-text hover:border-border-hover transition-all">
                  <Github size={20} />
                </Link>
                <Link href="https://linkedin.com/in/sharjeel-akram" className="p-3 bg-elevated border border-border-default rounded-full text-subtle-text hover:text-primary-text hover:border-border-hover transition-all">
                  <Linkedin size={20} />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-base p-8 lg:p-12 relative overflow-hidden"
          >
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-16 h-16 bg-success/10 border border-success rounded-full flex items-center justify-center text-success mb-2">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl">Message Sent</h3>
                <p className="max-w-[300px]">Message sent. I&apos;ll respond within 24 hours.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="btn-outline mt-4"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <input ref={timeFieldRef} type="hidden" name="time" defaultValue="" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="from_name" className="text-xs font-bold uppercase tracking-widest text-subtle-text">Name</label>
                    <input
                      type="text"
                      id="from_name"
                      name="from_name"
                      placeholder="Your name"
                      className={cn(
                        "w-full bg-elevated border px-4 py-3 rounded-lg text-primary-text transition-all outline-none",
                        errors.from_name ? "border-red-500" : "border-border-default focus:border-accent"
                      )}
                    />
                    {errors.from_name && <p className="text-[10px] text-red-500 uppercase font-bold">{errors.from_name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="from_email" className="text-xs font-bold uppercase tracking-widest text-subtle-text">Email</label>
                    <input
                      type="email"
                      id="from_email"
                      name="from_email"
                      placeholder="your@email.com"
                      className={cn(
                        "w-full bg-elevated border px-4 py-3 rounded-lg text-primary-text transition-all outline-none",
                        errors.from_email ? "border-red-500" : "border-border-default focus:border-accent"
                      )}
                    />
                    {errors.from_email && <p className="text-[10px] text-red-500 uppercase font-bold">{errors.from_email}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="title" className="text-xs font-bold uppercase tracking-widest text-subtle-text">Subject</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    placeholder="Project Inquiry"
                    className={cn(
                      "w-full bg-elevated border px-4 py-3 rounded-lg text-primary-text transition-all outline-none",
                      errors.title ? "border-red-500" : "border-border-default focus:border-accent"
                    )}
                  />
                  {errors.title && <p className="text-[10px] text-red-500 uppercase font-bold">{errors.title}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-subtle-text">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    className={cn(
                      "w-full bg-elevated border px-4 py-3 rounded-lg text-primary-text transition-all outline-none resize-none",
                      errors.message ? "border-red-500" : "border-border-default focus:border-accent"
                    )}
                  ></textarea>
                  {errors.message && <p className="text-[10px] text-red-500 uppercase font-bold">{errors.message}</p>}
                </div>

                {!EMAILJS_CONFIGURED && (
                  <p className="text-sm text-amber-600 dark:text-amber-500/90 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3">
                    Email sending is disabled: set EmailJS variables in{' '}
                    <code className="text-xs">.env.local</code> and restart the server. Variables:{' '}
                    <code className="text-xs">NEXT_PUBLIC_EMAILJS_SERVICE_ID</code>,{' '}
                    <code className="text-xs">NEXT_PUBLIC_EMAILJS_TEMPLATE_ID</code>,{' '}
                    <code className="text-xs">NEXT_PUBLIC_EMAILJS_PUBLIC_KEY</code>.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || !EMAILJS_CONFIGURED}
                  className="w-full btn-primary flex items-center justify-center gap-2 py-4"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      Send Message <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}