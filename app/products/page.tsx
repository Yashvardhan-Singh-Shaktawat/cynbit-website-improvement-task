import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { buildPageMetadata, getBreadcrumbSchema, SITE_URL } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Proprietary Software Suite | Studio, TenantEase & Revio',
  description:
    'Explore Cynbit SaaS platforms: Cynbit Studio for career growth, TenantEase for property ops, and Revio for AI reputation.',
  path: '/products',
})

const PRODUCTS = [
  {
    name: 'Cynbit Studio',
    category: 'Developer & Career Platform',
    description:
      'Collaborative engineering workspace and portfolio builder for emerging software architects.',
    url: `${SITE_URL}/products#cynbit-studio`,
  },
  {
    name: 'TenantEase',
    category: 'Property Management SaaS',
    description:
      'Automated lease tracking, maintenance workflows, and tenant billing for modern property operators.',
    url: `${SITE_URL}/products#tenantease`,
  },
  {
    name: 'Revio',
    category: 'AI Reputation Intelligence',
    description:
      'Automated multi-location review monitoring and brand-safe response drafting powered by structured AI.',
    url: `${SITE_URL}/products#revio`,
  },
]

export default function ProductsPage() {
  const softwareSchemas = PRODUCTS.map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: p.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: p.description,
    url: p.url,
    publisher: { '@id': `${SITE_URL}/#organization` },
  }))

  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
          ]),
          ...softwareSchemas,
        ]}
      />

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="max-w-3xl space-y-4">
          <p className="font-jakarta text-xs font-bold uppercase tracking-[0.2em] text-[#064E58]">
            Product Ecosystem
          </p>
          <h1 className="font-outfit text-4xl sm:text-5xl font-bold tracking-tight text-[#111A1C]">
            The Cynbit Product Ecosystem
          </h1>
          <p className="font-jakarta text-base sm:text-lg text-[#3A4A4D] leading-relaxed">
            Focused SaaS products engineered to automate operational bottlenecks across careers, real estate, and
            customer reputation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <article
              key={product.name}
              id={product.name.toLowerCase().replace(/\s+/g, '-')}
              className="bg-white rounded-[28px] border border-[#E8EEEF] p-7 shadow-sm flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#E1EEF0] text-[#064E58] font-jakarta text-[11px] font-bold uppercase tracking-wider">
                  {product.category}
                </span>
                <h2 className="font-outfit text-2xl font-semibold text-[#111A1C]">{product.name}</h2>
                <p className="font-jakarta text-sm text-[#3A4A4D] leading-relaxed">{product.description}</p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#064E58] hover:underline"
              >
                <span>Request a {product.name} demo</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}

