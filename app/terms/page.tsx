import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { buildPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Terms of Service',
  description: 'Terms governing use of Cynbit Technologies websites, software platforms, and BitElevate cohorts.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms of Service', path: '/terms' },
        ])}
      />
      <section className="max-w-[900px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-6">
        <h1 className="font-outfit text-4xl font-bold text-[#111A1C]">Terms of Service</h1>
        <p className="font-jakarta text-sm text-[#6B7A7D]">Last updated: December 3, 2026</p>
        <div className="space-y-4 font-jakarta text-base text-[#3A4A4D] leading-relaxed">
          <p>
            By accessing cynbit.in or submitting a project or cohort inquiry, you agree to provide accurate information
            and use our public resources responsibly.
          </p>
        </div>
      </section>
    </PageShell>
  )
}

