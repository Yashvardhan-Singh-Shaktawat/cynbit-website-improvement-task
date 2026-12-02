import Link from 'next/link'
import { ArrowRight, Bot, Cloud, Code2, TrendingUp } from 'lucide-react'
import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { buildPageMetadata, getBreadcrumbSchema, getFaqSchema } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'AI Automation & Software Development Services',
  description:
    'Autonomous AI agents, custom full-stack software, cloud architecture, and technical SEO from Cynbit Technologies.',
  path: '/services',
})

const SERVICES = [
  {
    title: 'AI Automation & Autonomous Agents',
    description:
      'Production LLM workflows, tool-calling agents, and RAG pipelines with runtime Zod validation and audit logging.',
    href: '/services/ai-automation',
    cta: 'Explore AI Automation architecture',
    icon: Bot,
  },
  {
    title: 'Full-Stack Software Engineering',
    description:
      'High-availability Next.js, TypeScript, and Python platforms engineered for enterprise security and speed.',
    href: '/case-studies/wizhealth-ai-diagnostic-triage',
    cta: 'Read the WizHealth AI diagnostic case study',
    icon: Code2,
  },
  {
    title: 'Cloud Systems & DevOps',
    description:
      'Multi-region AWS and Azure infrastructure, CI/CD automation, observability, and immutable edge caching.',
    href: '/contact',
    cta: 'Scope a cloud architecture review',
    icon: Cloud,
  },
  {
    title: 'Technical SEO & Web Performance',
    description:
      'Core Web Vitals optimization, structured JSON-LD schema, semantic outlines, and crawlable Next.js App Router architecture.',
    href: '/blog/cloud-native-architecture-high-availability',
    cta: 'Read our cloud & performance engineering guide',
    icon: TrendingUp,
  },
]

const FAQS = [
  {
    question: 'How does Cynbit structure AI automation engagements?',
    answer:
      'Every engagement starts with a scoped technical discovery sprint, followed by iterative production releases with deterministic validation and telemetry.',
  },
  {
    question: 'Do you build custom software alongside AI integrations?',
    answer:
      'Yes. We architect end-to-end Next.js, TypeScript, Python, and cloud platforms tailored to your operational workflows.',
  },
]

export default function ServicesPage() {
  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          getFaqSchema(FAQS),
        ]}
      />

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="max-w-3xl space-y-4">
          <p className="font-jakarta text-xs font-bold uppercase tracking-[0.2em] text-[#064E58]">
            Engineering Services
          </p>
          <h1 className="font-outfit text-4xl sm:text-5xl font-bold tracking-tight text-[#111A1C]">
            Built for Scale. Designed for Performance.
          </h1>
          <p className="font-jakarta text-base sm:text-lg text-[#3A4A4D] leading-relaxed">
            Cynbit Technologies delivers autonomous AI systems, custom software platforms, and resilient cloud
            infrastructure from Jaipur, India.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((svc) => {
            const Icon = svc.icon
            return (
              <article
                key={svc.title}
                className="bg-white rounded-[28px] border border-[#E8EEEF] p-7 shadow-sm flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#E1EEF0] text-[#064E58] flex items-center justify-center">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h2 className="font-outfit text-2xl font-semibold text-[#111A1C]">{svc.title}</h2>
                  <p className="font-jakarta text-sm text-[#3A4A4D] leading-relaxed">{svc.description}</p>
                </div>
                <Link
                  href={svc.href}
                  className="inline-flex items-center gap-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#064E58] hover:underline"
                >
                  <span>{svc.cta}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            )
          })}
        </div>

        <div className="mt-16 bg-[#F1F4F5] rounded-[32px] p-8 sm:p-10 space-y-6">
          <h2 className="font-outfit text-2xl font-semibold text-[#111A1C]">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQS.map((faq) => (
              <div key={faq.question} className="bg-white rounded-2xl p-6 border border-[#E8EEEF]">
                <h3 className="font-outfit text-base font-semibold text-[#111A1C]">{faq.question}</h3>
                <p className="mt-2 font-jakarta text-sm text-[#3A4A4D] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}

