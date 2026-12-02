'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Mail, Phone } from 'lucide-react'

const EXPLORE_LINKS = [
  { label: 'About Us', href: '/#pillars', external: false },
  { label: 'Core Team', href: '/case-studies', external: false },
  { label: 'Our Services', href: '/services', external: false },
  { label: 'Product Suite', href: '/products', external: false },
  { label: 'Student Internship', href: '/bitelevate', external: false },
]

const IMPACT_LINKS = [
  { label: 'Social Initiatives', href: '/bitelevate', external: false },
  { label: 'Expert Blog', href: '/blog', external: false },
  { label: 'Privacy Policy', href: '/privacy', external: false },
  { label: 'Contact Support', href: '/contact', external: false },
]

export default function Footer() {
  const handleNewsletterClick = () => {
    window.dispatchEvent(new CustomEvent('cynbit-open-chat'))
  }

  return (
    <footer
      style={
        {
          '--teal-900': '#064E58',
          '--teal-700': '#0B6270',
          '--ink': '#1F2A2C',
          '--link': '#3A4A4D',
          '--muted': '#8A9699',
          '--card-bg': '#F1F4F5',
          '--hq-bg': '#DDE9EA',
          '--divider': '#E8EEEF',
          '--phone-blue': '#1A5F9E',
        } as React.CSSProperties
      }
      className="w-full bg-[#F7FAFB] border-t border-[#EAF0F1]"
    >
      <div className="w-full max-w-[1360px] mx-auto px-6 lg:px-10 pt-12 lg:pt-14">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(260px,380px)_minmax(130px,170px)_minmax(130px,170px)_minmax(300px,1fr)] gap-y-10 lg:gap-y-0 lg:gap-x-8 xl:gap-x-10">
          {/* Column 1: Brand and Contact */}
          <div className="w-full max-w-[380px]">
            <Link href="/" className="inline-block focus:outline-none" aria-label="Cynbit Home">
              <Image
                src="/logo.svg"
                alt="Cynbit Technologies"
                width={110}
                height={46}
                className="w-[110px] h-[46px] object-contain"
              />
            </Link>

            {/* Social Icons Row */}
            <div className="mt-8 lg:mt-10 flex items-center gap-8 sm:gap-10">
              <a
                href="https://www.linkedin.com/company/cynbit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cynbit on LinkedIn"
                className="text-[#3A4A4D] hover:text-[#064E58] transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/cynbit.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cynbit on Instagram"
                className="text-[#3A4A4D] hover:text-[#064E58] transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/cynbit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cynbit on Facebook"
                className="text-[#3A4A4D] hover:text-[#064E58] transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
                </svg>
              </a>

              <a
                href="https://x.com/cynbit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cynbit on X"
                className="text-[#3A4A4D] hover:text-[#064E58] transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
            </div>

            {/* Divider */}
            <div className="w-full max-w-[380px] h-px bg-[#E8EEEF] mt-7 lg:mt-8" />

            {/* Email Row */}
            <div className="mt-6 lg:mt-7 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#EEF2F3] shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center justify-center shrink-0">
                <Mail size={18} strokeWidth={1.8} className="text-[#064E58]" />
              </div>
              <a
                href="mailto:opportunities@cynbit.in"
                className="font-outfit text-[16px] sm:text-[18px] font-medium text-[#1F2A2C] hover:text-[#064E58] transition-colors break-all"
              >
                opportunities@cynbit.in
              </a>
            </div>

            {/* Phone Row */}
            <div className="mt-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#EEF2F3] shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center justify-center shrink-0">
                <Phone size={18} strokeWidth={1.8} className="text-[#1A5F9E]" />
              </div>
              <div className="flex flex-col font-outfit text-[15px] sm:text-[16px] font-medium text-[#1F2A2C] leading-[28px]">
                <a href="tel:+918947962667" className="hover:text-[#064E58] transition-colors">
                  +91 89479 62667
                </a>
                <a href="tel:+917891209777" className="hover:text-[#064E58] transition-colors">
                  +91 78912 09777
                </a>
                <a href="tel:+918302337367" className="hover:text-[#064E58] transition-colors">
                  +91 83023 37367
                </a>
              </div>
            </div>
          </div>

          {/* Columns 2 & 3: Explore + Impact (side-by-side on tablet, stacked on mobile, direct grid items on lg+) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:contents">
            {/* Column 2: Explore */}
            <div className="lg:pt-2">
              <h2 className="font-jakarta text-[14px] font-bold uppercase tracking-[0.04em] text-[#064E58]">
                EXPLORE
              </h2>
              <ul className="mt-5 lg:mt-8 flex flex-col gap-3.5">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="font-jakarta text-[14px] font-normal leading-[22px] text-[#3A4A4D] hover:text-[#064E58] hover:translate-x-[2px] transition-all duration-200 inline-block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Impact */}
            <div className="lg:pt-2">
              <h2 className="font-jakarta text-[14px] font-bold uppercase tracking-[0.04em] text-[#064E58]">
                IMPACT
              </h2>
              <ul className="mt-5 lg:mt-8 flex flex-col gap-3.5">
                {IMPACT_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="font-jakarta text-[14px] font-normal leading-[22px] text-[#3A4A4D] hover:text-[#064E58] hover:translate-x-[2px] transition-all duration-200 inline-block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Stay Connected */}
          <div className="lg:pt-2 w-full max-w-[520px]">
            <h2 className="font-jakarta text-[14px] font-bold uppercase tracking-[0.04em] text-[#064E58]">
              STAY CONNECTED
            </h2>

            {/* Subscribe Card */}
            <div className="mt-5 lg:mt-6 w-full bg-[#F1F4F5] border border-white/80 rounded-[24px] sm:rounded-[30px] shadow-[0_8px_24px_rgba(6,78,88,0.08),inset_0_1px_0_#FFFFFF] p-5 sm:px-7 sm:py-6">
              <h3 className="font-outfit text-[18px] font-semibold text-[#111A1C] tracking-[-0.01em] leading-tight">
                Subscribe to our Briefing
              </h3>
              <p className="font-jakarta text-[14px] font-normal text-[#2F3C3F] mt-2.5 leading-relaxed">
                Join 25k+ architects receiving our weekly technical and strategic deep-dives.
              </p>
              <button
                type="button"
                onClick={handleNewsletterClick}
                className="group w-full h-[48px] rounded-full mt-5 bg-[#064E58] hover:bg-[#043C44] text-white font-jakarta text-[12px] font-extrabold tracking-[0.1em] uppercase shadow-[0_10px_22px_rgba(6,78,88,0.28)] transition-all duration-200 hover:-translate-y-[1px] flex items-center justify-center"
              >
                <span>JOIN THE NEWSLETTER</span>
                <ArrowRight
                  size={18}
                  strokeWidth={2}
                  className="ml-2.5 transition-transform duration-200 group-hover:translate-x-[4px]"
                />
              </button>
            </div>

            {/* Headquarters Card */}
            <div className="mt-4 lg:mt-5 w-full min-h-[76px] rounded-[24px] sm:rounded-[38px] bg-[#DDE9EA] border border-white/60 shadow-[0_6px_18px_rgba(6,78,88,0.10)] px-5 py-3.5 sm:py-3 sm:pl-7 sm:pr-6 flex items-center gap-4">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#111A1C"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" />
              </svg>
              <div className="flex flex-col">
                <span className="font-jakarta text-[10px] font-bold uppercase tracking-[0.28em] text-[#064E58]">
                  HEADQUARTERS
                </span>
                <span className="font-outfit text-[14px] font-semibold text-[#111A1C] mt-1">
                  32/115 Pratap Nagar, Jaipur
                </span>
                <span className="font-jakarta text-[11px] font-normal text-[#4A5A5D] mt-[1px]">
                  Rajasthan, 302033
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="w-full h-px bg-[#E8EEEF] mt-10 lg:mt-12" />

        {/* Bottom Bar */}
        <div className="min-h-[64px] py-4 lg:py-0 flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <p className="font-jakarta text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A9699]">
            © 2026 CYNBIT TECHNOLOGIES. ENGINEERED FOR OPTIMISM.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/terms"
              className="font-jakarta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A9699] hover:text-[#064E58] transition-colors"
            >
              TERMS
            </Link>
            <Link
              href="/privacy"
              className="font-jakarta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A9699] hover:text-[#064E58] transition-colors"
            >
              COOKIES
            </Link>
            <Link
              href="#top"
              className="font-jakarta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A9699] hover:text-[#064E58] transition-colors"
            >
              NAVIGATION
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
