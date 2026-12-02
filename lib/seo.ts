import type { Metadata } from 'next'

export const SITE_URL = 'https://cynbit.in'
export const SITE_NAME = 'Cynbit Technologies'

export interface PageMetadataInput {
  title: string
  description: string
  path: string
  canonicalPath?: string
  noIndex?: boolean
  type?: 'website' | 'article'
  publishedTime?: string
  authors?: string[]
}

/**
 * Builds consistent Next.js Metadata for a route, enforcing:
 * - per-page canonical URL (unless overridden, e.g. /internship -> /bitelevate)
 * - per-page og:url, og:title, og:description, twitter card
 * - 1200x630 generated Open Graph image
 */
export function buildPageMetadata({
  title,
  description,
  path,
  canonicalPath,
  noIndex = false,
  type = 'website',
  publishedTime,
  authors,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === '/' ? '' : path
  const canonicalUrl = `${SITE_URL}${canonicalPath === '/' ? '' : (canonicalPath ?? normalizedPath)}`
  const ogUrl = `${SITE_URL}${normalizedPath}`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: ogUrl,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [`${SITE_URL}/opengraph-image`],
    },
  }
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.svg`,
        email: 'opportunities@cynbit.in',
        telephone: '+91-89479-62667',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '32/115 Pratap Nagar',
          addressLocality: 'Jaipur',
          addressRegion: 'Rajasthan',
          postalCode: '302033',
          addressCountry: 'IN',
        },
        sameAs: [
          'https://www.linkedin.com/company/cynbit',
          'https://www.instagram.com/cynbit.in',
          'https://www.facebook.com/cynbit',
          'https://x.com/cynbit',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  }
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  }
}

export function getFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

