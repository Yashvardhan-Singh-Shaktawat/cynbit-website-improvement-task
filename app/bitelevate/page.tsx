import PageShell from '@/components/PageShell'
import BitElevateApplicationForm from '@/components/forms/BitElevateApplicationForm'
import JsonLd from '@/components/seo/JsonLd'
import { BITELEVATE_FAQS, BITELEVATE_TRACKS } from '@/lib/content'
import { buildPageMetadata, getBreadcrumbSchema, getFaqSchema, SITE_URL } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'BitElevate: Remote Software Internships',
  description:
    '8-week remote software internship in Full Stack, Python, AI, and DevOps & Cloud with daily PR reviews.',
  path: '/bitelevate',
})

export default function BitElevatePage() {
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'BitElevate Remote Software Engineering Internship',
    description:
      '8-week remote software engineering cohort with GitHub pull request reviews across Full Stack, Python, AI, and DevOps & Cloud Lab.',
    provider: { '@id': `${SITE_URL}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '1499',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/bitelevate`,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: 'P8W',
    },
  }

  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'BitElevate', path: '/bitelevate' },
          ]),
          courseSchema,
          getFaqSchema(BITELEVATE_FAQS),
        ]}
      />

      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDDDB0] text-[#064E58] font-jakarta text-xs font-bold uppercase tracking-wider">
            <span>8 Weeks Remote</span>
            <span aria-hidden="true">•</span>
            <span>62.5% Subsidized (INR 1,499 vs INR 3,999)</span>
          </div>
          <h1 className="font-outfit text-4xl sm:text-5xl font-bold tracking-tight text-[#111A1C]">
            Stop Watching Tutorials. Start Doing the Work.
          </h1>
          <p className="font-jakarta text-base sm:text-lg text-[#3A4A4D] leading-relaxed">
            Build production-grade GitHub portfolio projects with daily pull request reviews across six engineering
            tracks, including our DevOps &amp; Cloud Lab.
          </p>
        </div>

        <section aria-labelledby="tracks-heading" className="space-y-5">
          <h2 id="tracks-heading" className="font-outfit text-2xl font-semibold text-[#111A1C]">
            Available Engineering Tracks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BITELEVATE_TRACKS.map((track) => (
              <div key={track} className="bg-white rounded-2xl border border-[#E8EEEF] p-5 font-jakarta text-sm font-semibold text-[#064E58]">
                {track}
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="apply-heading" className="space-y-5">
          <h2 id="apply-heading" className="font-outfit text-2xl font-semibold text-[#111A1C]">
            Apply for the Next 8-Week Cohort
          </h2>
          <BitElevateApplicationForm />
        </section>

        <section aria-labelledby="faq-heading" className="bg-[#F1F4F5] rounded-[32px] p-8 space-y-5">
          <h2 id="faq-heading" className="font-outfit text-2xl font-semibold text-[#111A1C]">
            Program FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BITELEVATE_FAQS.map((faq) => (
              <div key={faq.question} className="bg-white rounded-2xl p-5 border border-[#E8EEEF]">
                <h3 className="font-outfit text-base font-semibold text-[#111A1C]">{faq.question}</h3>
                <p className="mt-2 font-jakarta text-sm text-[#3A4A4D] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </PageShell>
  )
}

