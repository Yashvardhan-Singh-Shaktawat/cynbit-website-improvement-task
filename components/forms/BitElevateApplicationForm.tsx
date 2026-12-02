'use client'

import Link from 'next/link'
import { useState } from 'react'
import { BITELEVATE_TRACKS } from '@/lib/content'

export default function BitElevateApplicationForm() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [track, setTrack] = useState(BITELEVATE_TRACKS[0])
  const [duration, setDuration] = useState<'8 weeks (Full Cohort)' | '12 weeks (Extended Capstone)'>(
    '8 weeks (Full Cohort)'
  )
  const [githubUrl, setGithubUrl] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!consent) {
      setStatus('error')
      setMessage('Please agree to the Privacy Policy before applying.')
      return
    }
    setStatus('submitting')
    setMessage('')

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          track,
          duration,
          githubUrl,
          consent,
          website,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus('error')
        setMessage(data?.error || 'Please verify all required fields.')
        return
      }
      setStatus('success')
      setMessage(`${data.message} (Ref: ${data.referenceId})`)
      setFullName('')
      setEmail('')
      setPhone('')
      setGithubUrl('')
      setConsent(false)
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[28px] border border-[#E8EEEF] p-7 sm:p-9 shadow-sm space-y-5">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="be-website">Website</label>
        <input
          id="be-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="be-name" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Full Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="be-name"
            type="text"
            required
            minLength={2}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Priya Verma"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="be-email" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Email Address <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="be-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="priya@college.edu"
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="be-phone" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Phone Number <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="be-phone"
            type="tel"
            required
            minLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="be-github" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            GitHub Profile URL
          </label>
          <input
            id="be-github"
            type="url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/username"
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="be-track" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Engineering Track <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="be-track"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="input-field"
          >
            {BITELEVATE_TRACKS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="be-duration" className="block font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C] mb-2">
            Cohort Duration <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id="be-duration"
            value={duration}
            onChange={(e) =>
              setDuration(e.target.value as '8 weeks (Full Cohort)' | '12 weeks (Extended Capstone)')
            }
            className="input-field"
          >
            <option value="8 weeks (Full Cohort)">8 weeks (Full Cohort)</option>
            <option value="12 weeks (Extended Capstone)">12 weeks (Extended Capstone)</option>
          </select>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <input
          id="be-consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#A8CFD4] text-[#064E58] focus:ring-[#064E58]"
        />
        <label htmlFor="be-consent" className="font-jakarta text-xs text-[#3A4A4D] leading-relaxed">
          I consent to Cynbit Technologies storing my phone, email, and academic track details to process my BitElevate
          application under the{' '}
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
        {status === 'submitting' ? 'Submitting Application...' : 'Apply for BitElevate Cohort'}
      </button>
    </form>
  )
}

