import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { buildPageMetadata, getBreadcrumbSchema, SITE_URL } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'AI Automation & Autonomous Agents',
  description:
    'Production LLM workflows, vector search, and deterministic AI agents engineered by Cynbit Technologies.',
  path: '/services/ai-automation',
})

export default function AiAutomationServicePage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Automation & Autonomous Agents',
    serviceType: 'Enterprise AI Engineering',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'Global',
    url: `${SITE_URL}/services/ai-automation`,
  }

  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'AI Automation', path: '/services/ai-automation' },
          ]),
          serviceSchema,
        ]}
      />

      <section className="max-w-[1100px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-10">
        <nav aria-label="Breadcrumb" className="font-jakarta text-xs text-[#6B7A7D] flex items-center gap-2">
          <Link href="/" className="hover:text-[#064E58]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/services" className="hover:text-[#064E58]">Services</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#064E58] font-semibold">AI Automation</span>
        </nav>

        <div className="space-y-4">
          <h1 className="font-outfit text-4xl sm:text-5xl font-bold tracking-tight text-[#111A1C]">
            AI Automation &amp; Autonomous Agents
          </h1>
          <p className="font-jakarta text-base sm:text-lg text-[#3A4A4D] max-w-3xl leading-relaxed">
            We design and deploy reliable AI agent pipelines with strict runtime schema validation, human-in-the-loop
            approvals, and full observability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            'Runtime Zod validation on every tool call',
            'Vector RAG over private enterprise knowledge bases',
            'Audit logs and deterministic fallback handlers',
          ].map((item) => (
            <div key={item} className="bg-white rounded-2xl border border-[#E8EEEF] p-6 flex items-start gap-3">
              <CheckCircle2 size={20} className="text-[#064E58] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-jakarta text-sm font-medium text-[#111A1C]">{item}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#064E58] text-white font-jakarta text-xs font-bold uppercase tracking-wider hover:bg-[#043C44] transition-colors"
          >
            <span>Start an AI Automation Project</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link
            href="/case-studies/wizhealth-ai-diagnostic-triage"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#A8CFD4] text-[#064E58] font-jakarta text-xs font-bold uppercase tracking-wider hover:bg-[#E1EEF0] transition-colors"
          >
            <span>Read the WizHealth AI diagnostic case study</span>
          </Link>
        </div>
      </section>
    </PageShell>
  )
}

