import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { CASE_STUDIES } from '@/lib/content'
import { buildPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Engineering Case Studies',
  description:
    'Selected AI automation and cloud platform case studies from Cynbit Technologies with transparent metric attribution.',
  path: '/case-studies',
})

export default function CaseStudiesPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
        ])}
      />

      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="font-jakarta text-xs font-bold uppercase tracking-[0.2em] text-[#064E58]">
            Case Studies
          </p>
          <h1 className="font-outfit text-4xl sm:text-5xl font-bold tracking-tight text-[#111A1C]">
            From Challenge to Scalable Solutions.
          </h1>
          <p className="font-jakarta text-base sm:text-lg text-[#3A4A4D] leading-relaxed">
            Architectural breakdowns of production systems. All performance and uptime metrics carry explicit
            verification notes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.slug}
              className="bg-white rounded-[28px] border border-[#E8EEEF] p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#E1EEF0] text-[#064E58] font-jakarta text-[11px] font-bold uppercase tracking-wider">
                  {cs.industry}
                </span>
                <h2 className="font-outfit text-2xl sm:text-3xl font-semibold text-[#111A1C]">{cs.title}</h2>
                <p className="font-jakarta text-sm text-[#3A4A4D] leading-relaxed">{cs.summary}</p>
                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#064E58] hover:underline"
                  >
                    <span>Read the WizHealth AI diagnostic case study</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    href={cs.relatedServicePath}
                    className="font-jakarta text-xs font-semibold text-[#6B7A7D] hover:text-[#064E58]"
                  >
                    Related: {cs.relatedServiceLabel}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-[#F1F4F5] rounded-2xl p-6 space-y-1.5">
                <p className="font-outfit text-3xl font-bold text-[#064E58]">{cs.metricValue}</p>
                <p className="font-jakarta text-xs font-bold uppercase tracking-wider text-[#111A1C]">
                  {cs.metricLabel}
                </p>
                <p className="font-jakarta text-[11px] text-[#6B7A7D]">{cs.verificationNote}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}

