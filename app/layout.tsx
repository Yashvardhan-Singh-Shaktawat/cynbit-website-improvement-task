import type { Metadata } from 'next'
import { Inter, Outfit, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import JsonLd from '@/components/seo/JsonLd'
import { getOrganizationSchema, SITE_NAME, SITE_URL } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'], display: 'swap' })
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
})
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AI Automation & Software Solutions Jaipur | Cynbit Technologies',
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Cynbit Technologies architects autonomous AI agents, custom software, and scalable cloud platforms from Jaipur, India.',
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'AI Automation & Software Solutions Jaipur | Cynbit Technologies',
    description:
      'Cynbit Technologies architects autonomous AI agents, custom software, and scalable cloud platforms from Jaipur, India.',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'Cynbit Technologies — AI Automation & Software Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Automation & Software Solutions Jaipur | Cynbit Technologies',
    description:
      'Cynbit Technologies architects autonomous AI agents, custom software, and scalable cloud platforms from Jaipur, India.',
    images: [`${SITE_URL}/opengraph-image`],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-IN" className={`scroll-smooth ${outfit.variable} ${plusJakartaSans.variable}`}>
      <body className={`${inter.className} bg-surface text-on-surface antialiased min-h-screen flex flex-col`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#064E58] focus:text-white focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>
        <JsonLd data={getOrganizationSchema()} />
        {children}
      </body>
    </html>
  )
}
