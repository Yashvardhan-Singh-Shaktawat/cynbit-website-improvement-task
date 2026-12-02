import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { buildPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'How Cynbit Technologies collects, validates, and protects inquiry and cohort application data.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ])}
      />
      <section className="max-w-[900px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-6">
        <h1 className="font-outfit text-4xl font-bold text-[#111A1C]">Privacy Policy</h1>
        <p className="font-jakarta text-sm text-[#6B7A7D]">Last updated: December 3, 2026</p>
        <div className="space-y-4 font-jakarta text-base text-[#3A4A4D] leading-relaxed">
          <p>
            Cynbit Technologies collects only the contact, project scoping, or internship application details you
            explicitly submit with your consent.
          </p>
          <p>
            Submitted data is used solely to respond to your inquiry or evaluate your BitElevate cohort application. To
            request deletion or updates, contact opportunities@cynbit.in.
          </p>
        </div>
      </section>
    </PageShell>
  )
}

