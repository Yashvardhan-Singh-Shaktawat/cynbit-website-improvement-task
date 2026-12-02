import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { CASE_STUDIES } from '@/lib/content'
import { buildPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const cs = CASE_STUDIES.find((c) => c.slug === params.slug)
  if (!cs) return {}
  return buildPageMetadata({
    title: cs.title,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
  })
}

export default function CaseStudyDetailPage({ params }: { params: { slug: string } }) {
  const cs = CASE_STUDIES.find((c) => c.slug === params.slug)
  if (!cs) notFound()

  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
          { name: cs.title, path: `/case-studies/${cs.slug}` },
        ])}
      />

      <article className="max-w-[900px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-8">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#064E58] hover:underline"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Case Studies</span>
        </Link>

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E1EEF0] text-[#064E58] font-jakarta text-xs font-bold uppercase tracking-wider">
            {cs.industry}
          </span>
          <h1 className="font-outfit text-3xl sm:text-5xl font-bold text-[#111A1C]">{cs.title}</h1>
          <p className="font-jakarta text-lg text-[#3A4A4D] leading-relaxed">{cs.summary}</p>
        </header>

        <div className="bg-[#F1F4F5] rounded-2xl p-6 border border-[#E8EEEF] space-y-1">
          <p className="font-outfit text-2xl font-bold text-[#064E58]">
            {cs.metricValue} — {cs.metricLabel}
          </p>
          <p className="font-jakarta text-xs text-[#6B7A7D]">{cs.verificationNote}</p>
        </div>

        <div className="space-y-6 font-jakarta text-base text-[#1F2A2C] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-outfit text-2xl font-semibold text-[#111A1C]">Challenge</h2>
            <p>{cs.challenge}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-outfit text-2xl font-semibold text-[#111A1C]">Architecture</h2>
            <p>{cs.architecture}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-outfit text-2xl font-semibold text-[#111A1C]">Outcome</h2>
            <p>{cs.outcome}</p>
          </section>
        </div>

        <div className="pt-4">
          <Link
            href={cs.relatedServicePath}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#064E58] text-white font-jakarta text-xs font-bold uppercase tracking-wider hover:bg-[#043C44] transition-colors"
          >
            <span>{cs.relatedServiceLabel}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </article>
    </PageShell>
  )
}

