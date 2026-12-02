import PageShell from '@/components/PageShell'
import ContactInquiryForm from '@/components/forms/ContactInquiryForm'
import JsonLd from '@/components/seo/JsonLd'
import { buildPageMetadata, getBreadcrumbSchema, getFaqSchema, SITE_URL } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Contact Us — AI & Software Consulting',
  description:
    'Scope your AI automation, custom software, or cloud architecture project with Cynbit Technologies in Jaipur.',
  path: '/contact',
})

const CONTACT_FAQS = [
  {
    question: 'How quickly does Cynbit respond to new project inquiries?',
    answer: 'All validated project inquiries are reviewed by a solutions architect within one business day.',
  },
  {
    question: 'Where is Cynbit Technologies located?',
    answer: 'Our headquarters is at 32/115 Pratap Nagar, Jaipur, Rajasthan 302033, India, serving clients globally.',
  },
]

export default function ContactPage() {
  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Cynbit Technologies',
    url: `${SITE_URL}/contact`,
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  }

  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
          contactPageSchema,
          getFaqSchema(CONTACT_FAQS),
        ]}
      />

      <section className="max-w-[1160px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="font-jakarta text-xs font-bold uppercase tracking-[0.2em] text-[#064E58]">
            Project Discovery
          </p>
          <h1 className="font-outfit text-4xl sm:text-5xl font-bold tracking-tight text-[#111A1C]">
            Start Your Next Project With Us
          </h1>
          <p className="font-jakarta text-base sm:text-lg text-[#3A4A4D] leading-relaxed">
            Share your service scope, budget, and timeline below. Every submission is validated and routed directly
            to our engineering team.
          </p>
          <div className="pt-2">
            <a
              href="#inquiry-form"
              className="inline-flex items-center px-7 py-3.5 rounded-full bg-[#064E58] text-white font-jakarta text-xs font-extrabold uppercase tracking-wider hover:bg-[#043C44] transition-colors"
            >
              Start Qualified Project Inquiry
            </a>
          </div>
        </div>

        <div id="inquiry-form">
          <ContactInquiryForm />
        </div>
      </section>
    </PageShell>
  )
}

