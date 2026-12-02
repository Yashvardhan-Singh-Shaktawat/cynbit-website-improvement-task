'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function ContactInquiryForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('AI Automation & Agents')
  const [budget, setBudget] = useState('$10k – $25k')
  const [timeline, setTimeline] = useState('4–8 weeks')
  const [projectDescription, setProjectDescription] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!consent) {
      setStatus('error')
      setMessage('Please agree to the Privacy Policy before submitting.')
      return
    }
    setStatus('submitting')
    setMessage('')

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          service,
          budget,
          timeline,
          projectDescription,
          website,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus('error')
        setMessage(data?.message || 'Please check your inputs (description must be at least 10 characters).')
        return
      }
      setStatus('success')
      setMessage(`Inquiry received (Reference: ${data.id}). Our engineering team will respond shortly.`)
      setName('')
      setEmail('')
      setProjectDescription('')
      setConsent(false)
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[28px] border border-[#E8EEEF] p-7 sm:p-9 shadow-sm space-y-5">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Full Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Sharma"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Work Email <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aarav@company.com"
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="contact-service" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Service <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="input-field"
          >
            <option>AI Automation &amp; Agents</option>
            <option>Full-Stack Software Development</option>
            <option>Cloud Architecture &amp; DevOps</option>
            <option>Technical SEO &amp; Performance</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-budget" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Estimated Budget <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="input-field"
          >
            <option>Under $10k</option>
            <option>$10k – $25k</option>
            <option>$25k – $50k</option>
            <option>$50k+</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-timeline" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Target Timeline
          </label>
          <select
            id="contact-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="input-field"
          >
            <option>2–4 weeks</option>
            <option>4–8 weeks</option>
            <option>2–3 months</option>
            <option>Flexible</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-desc" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
          Project Overview <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-desc"
          required
          minLength={10}
          rows={4}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Describe your workflow goals, target users, and technical requirements..."
          className="input-field"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="contact-consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#A8CFD4] text-[#064E58] focus:ring-[#064E58]"
        />
        <label htmlFor="contact-consent" className="font-jakarta text-xs text-[#3A4A4D] leading-relaxed">
          I agree to Cynbit Technologies processing my inquiry details in accordance with the{' '}
          <Link href="/privacy" className="text-[#064E58] font-semibold underline">
            Privacy Policy
          </Link>
          . <span className="text-red-600" aria-hidden="true">*</span>
        </label>
      </div>

      <div aria-live="polite" className="min-h-[20px]">
        {message && (
          <p
            className={`font-jakarta text-sm font-medium ${
              status === 'success' ? 'text-[#064E58]' : 'text-red-700'
            }`}
          >
            {message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#064E58] hover:bg-[#043C44] disabled:opacity-60 text-white font-jakarta text-xs font-extrabold uppercase tracking-wider transition-colors"
      >
        {status === 'submitting' ? 'Submitting...' : 'Submit Project Inquiry'}
      </button>
    </form>
  )
}

