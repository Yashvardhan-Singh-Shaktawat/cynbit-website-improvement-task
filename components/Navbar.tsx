'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  Briefcase,
  ChevronDown,
  Globe,
  Menu,
  ScrollText,
  Users,
  X,
  Cpu,
  Layers,
  Calculator,
  Sparkles,
} from 'lucide-react'

type DropdownKey = 'company' | 'expertise' | 'bitelevate' | null

const COMPANY_ITEMS = [
  {
    title: 'Our Story',
    subtitle: 'The vision behind Cynbit.',
    href: 'https://cynbit.in/story',
    external: true,
    icon: ScrollText,
  },
  {
    title: 'Our Team',
    subtitle: 'Meet the architects.',
    href: 'https://cynbit.in/team',
    external: true,
    icon: Users,
  },
  {
    title: 'Careers',
    subtitle: 'Join the revolution.',
    href: 'https://cynbit.in/careers',
    external: true,
    icon: Briefcase,
  },
  {
    title: 'Social Impact',
    subtitle: 'Our global footprint.',
    href: 'https://cynbit.in/impact',
    external: true,
    icon: Globe,
  },
]

const EXPERTISE_ITEMS = [
  {
    title: 'Services',
    subtitle: 'AI agents & custom platforms.',
    href: '/services',
    external: false,
    icon: Cpu,
  },
  {
    title: 'Products',
    subtitle: 'Studio, TenantEase & Revio.',
    href: '/products',
    external: false,
    icon: Layers,
  },
  {
    title: 'Case Studies',
    subtitle: 'Production architecture outcomes.',
    href: '/case-studies',
    external: false,
    icon: Calculator,
  },
]

const BITELEVATE_ITEMS = [
  {
    title: 'BitElevate Platform',
    subtitle: '8-week remote engineering cohort.',
    href: '/bitelevate',
    external: false,
    icon: Sparkles,
  },
]

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null)
  const [activeCompanyIndex, setActiveCompanyIndex] = useState<number>(0)
  const [activeExpertiseIndex, setActiveExpertiseIndex] = useState<number>(0)
  const [activeBitelevateIndex, setActiveBitelevateIndex] = useState<number>(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>('company')

  const navRef = useRef<HTMLElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const handleMouseEnter = (key: Exclude<DropdownKey, null>) => {
    clearCloseTimer()
    setOpenDropdown(key)
    if (key === 'company') setActiveCompanyIndex(0)
    if (key === 'expertise') setActiveExpertiseIndex(0)
    if (key === 'bitelevate') setActiveBitelevateIndex(0)
  }

  const handleMouseLeave = () => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 150)
  }

  const handleToggleClick = (key: Exclude<DropdownKey, null>) => {
    clearCloseTimer()
    setOpenDropdown((prev) => {
      const next = prev === key ? null : key
      if (next === 'company') setActiveCompanyIndex(0)
      if (next === 'expertise') setActiveExpertiseIndex(0)
      if (next === 'bitelevate') setActiveBitelevateIndex(0)
      return next
    })
  }

  const handleJoinUsClick = () => {
    setOpenDropdown(null)
    setMobileMenuOpen(false)
    window.dispatchEvent(new CustomEvent('cynbit-open-chat'))
  }

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
        setMobileMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('touchstart', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      clearCloseTimer()
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('touchstart', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header
      ref={navRef}
      style={
        {
          '--teal-900': '#064E58',
          '--teal-700': '#0B6270',
          '--teal-300': '#6FA9B1',
          '--teal-100': '#E1EEF0',
          '--teal-border': '#A8CFD4',
          '--ink': '#111A1C',
          '--muted': '#6B7A7D',
          '--peach': '#FDDDB0',
        } as React.CSSProperties
      }
      className="sticky top-0 z-50 w-full h-[68px] bg-white/85 backdrop-blur-md shadow-[0_2px_12px_rgba(6,78,88,0.08)]"
    >
      <div className="w-full h-full px-5 lg:px-8 flex items-center justify-between">
        {/* Left: Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label="Cynbit Home"
        >
          <Image
            src="/logo.svg"
            alt="Cynbit"
            width={92}
            height={38}
            priority
            className="w-[92px] h-[38px] object-contain"
          />
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9 font-jakarta"
        >
          {/* COMPANY Dropdown */}
          <div
            className="relative h-[68px] flex items-center"
            onMouseEnter={() => handleMouseEnter('company')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => handleToggleClick('company')}
              aria-expanded={openDropdown === 'company'}
              aria-haspopup="true"
              className="flex items-center uppercase text-[12px] font-bold tracking-[0.18em] text-[#064E58] transition-colors focus:outline-none"
            >
              <span>COMPANY</span>
              <ChevronDown
                size={13}
                strokeWidth={2.5}
                className={`ml-1.5 transition-transform duration-200 ease-in-out ${
                  openDropdown === 'company' ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>

            {/* COMPANY Dropdown Card */}
            <div
              role="menu"
              className={`absolute top-[calc(100%-4px)] -left-4 w-[290px] bg-white rounded-[28px] p-2 shadow-[0_20px_60px_rgba(6,78,88,0.18),0_0_0_5px_rgba(255,255,255,0.6)] transition-all duration-200 ease-out origin-top ${
                openDropdown === 'company'
                  ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                  : 'opacity-0 -translate-y-[8px] scale-[0.98] pointer-events-none'
              }`}
            >
              <div className="flex flex-col">
                {COMPANY_ITEMS.map((item, idx) => {
                  const Icon = item.icon
                  const isActive = activeCompanyIndex === idx
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      role="menuitem"
                      onMouseEnter={() => setActiveCompanyIndex(idx)}
                      onClick={() => setOpenDropdown(null)}
                      className={`min-h-[62px] px-4 py-3 flex items-center gap-3.5 rounded-[22px] border transition-all duration-200 ${
                        isActive
                          ? 'bg-[#E1EEF0] border-[#A8CFD4] shadow-[inset_0_1px_2px_rgba(6,78,88,0.08)]'
                          : 'bg-transparent border-transparent hover:bg-[#E1EEF0] hover:border-[#A8CFD4]'
                      }`}
                    >
                      <Icon
                        size={20}
                        strokeWidth={isActive ? 2.2 : 1.8}
                        className={`shrink-0 transition-colors duration-200 ${
                          isActive ? 'text-[#064E58]' : 'text-[#6FA9B1]'
                        }`}
                      />
                      <div className="flex flex-col">
                        <span
                          className={`font-outfit text-[15px] font-medium leading-tight transition-colors duration-200 ${
                            isActive ? 'text-[#064E58]' : 'text-[#111A1C]'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="font-jakarta text-[12px] font-normal text-[#6B7A7D] mt-[2px] leading-snug">
                          {item.subtitle}
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          {/* EXPERTISE Dropdown */}
          <div
            className="relative h-[68px] flex items-center"
            onMouseEnter={() => handleMouseEnter('expertise')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => handleToggleClick('expertise')}
              aria-expanded={openDropdown === 'expertise'}
              aria-haspopup="true"
              className="flex items-center uppercase text-[12px] font-bold tracking-[0.18em] text-[#064E58] transition-colors focus:outline-none"
            >
              <span>EXPERTISE</span>
              <ChevronDown
                size={13}
                strokeWidth={2.5}
                className={`ml-1.5 transition-transform duration-200 ease-in-out ${
                  openDropdown === 'expertise' ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>

            <div
              role="menu"
              className={`absolute top-[calc(100%-4px)] -left-4 w-[290px] bg-white rounded-[28px] p-2 shadow-[0_20px_60px_rgba(6,78,88,0.18),0_0_0_5px_rgba(255,255,255,0.6)] transition-all duration-200 ease-out origin-top ${
                openDropdown === 'expertise'
                  ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                  : 'opacity-0 -translate-y-[8px] scale-[0.98] pointer-events-none'
              }`}
            >
              <div className="flex flex-col">
                {EXPERTISE_ITEMS.map((item, idx) => {
                  const Icon = item.icon
                  const isActive = activeExpertiseIndex === idx
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      role="menuitem"
                      onMouseEnter={() => setActiveExpertiseIndex(idx)}
                      onClick={() => setOpenDropdown(null)}
                      className={`min-h-[62px] px-4 py-3 flex items-center gap-3.5 rounded-[22px] border transition-all duration-200 ${
                        isActive
                          ? 'bg-[#E1EEF0] border-[#A8CFD4] shadow-[inset_0_1px_2px_rgba(6,78,88,0.08)]'
                          : 'bg-transparent border-transparent hover:bg-[#E1EEF0] hover:border-[#A8CFD4]'
                      }`}
                    >
                      <Icon
                        size={20}
                        strokeWidth={isActive ? 2.2 : 1.8}
                        className={`shrink-0 transition-colors duration-200 ${
                          isActive ? 'text-[#064E58]' : 'text-[#6FA9B1]'
                        }`}
                      />
                      <div className="flex flex-col">
                        <span
                          className={`font-outfit text-[15px] font-medium leading-tight transition-colors duration-200 ${
                            isActive ? 'text-[#064E58]' : 'text-[#111A1C]'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="font-jakarta text-[12px] font-normal text-[#6B7A7D] mt-[2px] leading-snug">
                          {item.subtitle}
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          {/* BITELEVATE Dropdown */}
          <div
            className="relative h-[68px] flex items-center"
            onMouseEnter={() => handleMouseEnter('bitelevate')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => handleToggleClick('bitelevate')}
              aria-expanded={openDropdown === 'bitelevate'}
              aria-haspopup="true"
              className="flex items-center uppercase text-[12px] font-bold tracking-[0.18em] text-[#064E58] transition-colors focus:outline-none"
            >
              <span>BITELEVATE</span>
              <ChevronDown
                size={13}
                strokeWidth={2.5}
                className={`ml-1.5 transition-transform duration-200 ease-in-out ${
                  openDropdown === 'bitelevate' ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>

            <div
              role="menu"
              className={`absolute top-[calc(100%-4px)] -left-4 w-[290px] bg-white rounded-[28px] p-2 shadow-[0_20px_60px_rgba(6,78,88,0.18),0_0_0_5px_rgba(255,255,255,0.6)] transition-all duration-200 ease-out origin-top ${
                openDropdown === 'bitelevate'
                  ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                  : 'opacity-0 -translate-y-[8px] scale-[0.98] pointer-events-none'
              }`}
            >
              <div className="flex flex-col">
                {BITELEVATE_ITEMS.map((item, idx) => {
                  const Icon = item.icon
                  const isActive = activeBitelevateIndex === idx
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onMouseEnter={() => setActiveBitelevateIndex(idx)}
                      onClick={() => setOpenDropdown(null)}
                      className={`min-h-[62px] px-4 py-3 flex items-center gap-3.5 rounded-[22px] border transition-all duration-200 ${
                        isActive
                          ? 'bg-[#E1EEF0] border-[#A8CFD4] shadow-[inset_0_1px_2px_rgba(6,78,88,0.08)]'
                          : 'bg-transparent border-transparent hover:bg-[#E1EEF0] hover:border-[#A8CFD4]'
                      }`}
                    >
                      <Icon
                        size={20}
                        strokeWidth={isActive ? 2.2 : 1.8}
                        className={`shrink-0 transition-colors duration-200 ${
                          isActive ? 'text-[#064E58]' : 'text-[#6FA9B1]'
                        }`}
                      />
                      <div className="flex flex-col">
                        <span
                          className={`font-outfit text-[15px] font-medium leading-tight transition-colors duration-200 ${
                            isActive ? 'text-[#064E58]' : 'text-[#111A1C]'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="font-jakarta text-[12px] font-normal text-[#6B7A7D] mt-[2px] leading-snug">
                          {item.subtitle}
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          {/* BLOG */}
          <Link
            href="/blog"
            className="translate-y-[1px] uppercase text-[12px] font-bold tracking-[0.18em] text-[#064E58] hover:text-[#0B6270] transition-colors"
          >
            BLOG
          </Link>

          {/* CONTACT */}
          <Link
            href="/contact"
            className="translate-y-[1px] uppercase text-[12px] font-bold tracking-[0.18em] text-[#064E58] hover:text-[#0B6270] transition-colors"
          >
            CONTACT
          </Link>
        </nav>

        {/* Right: CTA Button */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleJoinUsClick}
            className="w-[112px] h-[38px] rounded-full bg-[#064E58] hover:bg-[#043C44] text-white font-jakarta text-[12px] font-extrabold tracking-[0.08em] uppercase shadow-[0_8px_20px_rgba(6,78,88,0.3)] transition-all duration-200 hover:-translate-y-[1px] flex items-center justify-center"
          >
            JOIN US
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="lg:hidden p-2 rounded-xl text-[#064E58] hover:bg-[#E1EEF0] transition-colors"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Full-Width Accordion Menu (<1024px) */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-white/95 backdrop-blur-md border-t border-[#A8CFD4]/40 shadow-[0_20px_60px_rgba(6,78,88,0.18)] px-6 py-5 space-y-2 max-h-[calc(100vh-100px)] overflow-y-auto">
          {/* COMPANY Accordion */}
          <div className="border-b border-[#A8CFD4]/30 pb-2">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion((prev) => (prev === 'company' ? null : 'company'))
              }
              className="w-full py-3 flex items-center justify-between font-jakarta text-[14px] font-bold uppercase tracking-[0.22em] text-[#064E58]"
            >
              <span>COMPANY</span>
              <ChevronDown
                size={14}
                strokeWidth={2.5}
                className={`transition-transform duration-200 ${
                  mobileAccordion === 'company' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'company' && (
              <div className="pt-1 pb-2 space-y-1.5">
                {COMPANY_ITEMS.map((item, idx) => {
                  const Icon = item.icon
                  const isFirst = idx === 0
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`w-full px-5 py-4 flex items-center gap-4 rounded-[24px] border transition-colors ${
                        isFirst
                          ? 'bg-[#E1EEF0] border-[#A8CFD4]'
                          : 'bg-transparent border-transparent hover:bg-[#E1EEF0] hover:border-[#A8CFD4]'
                      }`}
                    >
                      <Icon
                        size={24}
                        className={isFirst ? 'text-[#064E58]' : 'text-[#6FA9B1]'}
                      />
                      <div>
                        <div className="font-outfit text-[16px] font-medium text-[#064E58]">
                          {item.title}
                        </div>
                        <div className="font-jakarta text-[12px] text-[#6B7A7D]">
                          {item.subtitle}
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          {/* EXPERTISE Accordion */}
          <div className="border-b border-[#A8CFD4]/30 pb-2">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion((prev) => (prev === 'expertise' ? null : 'expertise'))
              }
              className="w-full py-3 flex items-center justify-between font-jakarta text-[14px] font-bold uppercase tracking-[0.22em] text-[#064E58]"
            >
              <span>EXPERTISE</span>
              <ChevronDown
                size={14}
                strokeWidth={2.5}
                className={`transition-transform duration-200 ${
                  mobileAccordion === 'expertise' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'expertise' && (
              <div className="pt-1 pb-2 space-y-1.5">
                {EXPERTISE_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full px-5 py-4 flex items-center gap-4 rounded-[24px] hover:bg-[#E1EEF0] transition-colors"
                    >
                      <Icon size={24} className="text-[#6FA9B1]" />
                      <div>
                        <div className="font-outfit text-[16px] font-medium text-[#111A1C]">
                          {item.title}
                        </div>
                        <div className="font-jakarta text-[12px] text-[#6B7A7D]">
                          {item.subtitle}
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          {/* BITELEVATE Accordion */}
          <div className="border-b border-[#A8CFD4]/30 pb-2">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion((prev) => (prev === 'bitelevate' ? null : 'bitelevate'))
              }
              className="w-full py-3 flex items-center justify-between font-jakarta text-[14px] font-bold uppercase tracking-[0.22em] text-[#064E58]"
            >
              <span>BITELEVATE</span>
              <ChevronDown
                size={14}
                strokeWidth={2.5}
                className={`transition-transform duration-200 ${
                  mobileAccordion === 'bitelevate' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'bitelevate' && (
              <div className="pt-1 pb-2 space-y-1.5">
                {BITELEVATE_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full px-5 py-4 flex items-center gap-4 rounded-[24px] hover:bg-[#E1EEF0] transition-colors"
                    >
                      <Icon size={24} className="text-[#6FA9B1]" />
                      <div>
                        <div className="font-outfit text-[16px] font-medium text-[#111A1C]">
                          {item.title}
                        </div>
                        <div className="font-jakarta text-[12px] text-[#6B7A7D]">
                          {item.subtitle}
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          {/* BLOG & CONTACT */}
          <Link
            href="https://cynbit.in/blog"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-3 font-jakarta text-[14px] font-bold uppercase tracking-[0.22em] text-[#064E58]"
          >
            BLOG
          </Link>
          <Link
            href="#estimator"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-3 font-jakarta text-[14px] font-bold uppercase tracking-[0.22em] text-[#064E58]"
          >
            CONTACT
          </Link>

          {/* Mobile JOIN US CTA */}
          <div className="pt-3">
            <button
              type="button"
              onClick={handleJoinUsClick}
              className="w-full h-[48px] rounded-full bg-[#064E58] hover:bg-[#043C44] text-white font-jakarta text-[14px] font-extrabold tracking-[0.08em] uppercase shadow-[0_10px_25px_rgba(6,78,88,0.35)] transition-all duration-200 flex items-center justify-center"
            >
              JOIN US
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
