import Link from 'next/link'
import PageShell from '@/components/PageShell'
import BitElevateApplicationForm from '@/components/forms/BitElevateApplicationForm'
import { buildPageMetadata } from '@/lib/seo'

// Consolidated canonical owner is /bitelevate to eliminate duplicate keyword competition
export const metadata = buildPageMetadata({
  title: 'Student Internship Application',
  description:
    'Apply for the 8-week remote BitElevate software engineering internship across Full Stack, Python, AI, and DevOps.',
  path: '/internship',
  canonicalPath: '/bitelevate',
  noIndex: true,
})

export default function InternshipPage() {
  return (
    <PageShell>
      <section className="max-w-[1100px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-8">
        <div className="space-y-3">
          <p className="font-jakarta text-xs font-bold uppercase tracking-[0.2em] text-[#064E58]">
            BitElevate Cohort Application
          </p>
          <h1 className="font-outfit text-4xl font-bold text-[#111A1C]">Student Internship Application</h1>
          <p className="font-jakarta text-base text-[#3A4A4D] max-w-2xl">
            8-week remote software engineering internship (INR 1,499 — 62.5% subsidized).{' '}
            <Link href="/bitelevate" className="text-[#064E58] font-semibold underline">
              View full BitElevate program details
            </Link>
            .
          </p>
        </div>
        <BitElevateApplicationForm />
      </section>
    </PageShell>
  )
}

