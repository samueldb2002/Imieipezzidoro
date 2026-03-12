'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FormData {
  name: string
  email: string
  projectType: string
  message: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    projectType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) throw new Error('Failed to send')

      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again or email us directly.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = cn(
    'w-full bg-transparent border-b border-mist pb-3 pt-1',
    'font-inter text-body text-charcoal placeholder:text-slate',
    'focus:outline-none focus:border-charcoal transition-colors duration-300',
    'appearance-none'
  )

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-16"
      >
        <p className="font-cormorant text-h3 italic text-charcoal">Thank you.</p>
        <p className="font-inter text-body text-slate mt-3">
          We&apos;ll be in touch within a few days.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="space-y-8">
        <div>
          <label className="block font-inter text-label text-slate uppercase tracking-widest mb-3">
            Name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block font-inter text-label text-slate uppercase tracking-widest mb-3">
            Email
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="your@email.com"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block font-inter text-label text-slate uppercase tracking-widest mb-3">
            Project Type
          </label>
          <select
            value={formData.projectType}
            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
            className={cn(inputClass, 'cursor-pointer')}
          >
            <option value="">Select one</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block font-inter text-label text-slate uppercase tracking-widest mb-3">
            Message
          </label>
          <textarea
            rows={5}
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell us about your project"
            className={cn(inputClass, 'resize-none')}
          />
        </div>
      </div>

      {error && (
        <p className="font-inter text-caption text-red-500">{error}</p>
      )}

      <div>
        <button
          type="submit"
          disabled={loading}
          className="group relative font-inter text-body text-charcoal disabled:opacity-50"
        >
          <span>{loading ? 'Sending…' : 'Send enquiry'}</span>
          <span className="absolute bottom-0 left-0 h-px w-0 bg-charcoal transition-all duration-400 group-hover:w-full" />
        </button>
      </div>
    </form>
  )
}
