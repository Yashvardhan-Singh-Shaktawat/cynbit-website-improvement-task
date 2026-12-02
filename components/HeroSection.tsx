'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  function handleStartDiscovery() {
    window.dispatchEvent(new CustomEvent('cynbit-open-chat'))
  }

  return (
    <section className="relative pt-6 pb-20 md:pt-8 md:pb-28 px-4 md:px-8 lg:px-12 overflow-hidden bg-surface">
      {/* Background radial gradient blurs matching cynbit.in */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[140px] -mr-[300px] -mt-[300px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[650px] h-[650px] bg-secondary/5 rounded-full blur-[120px] -ml-[250px] -mb-[250px] pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10 text-left">
        
        {/* Left Column: Heading and CTAs */}
        <div className="lg:col-span-6 space-y-8 text-on-surface">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-bold text-[11px] uppercase tracking-widest shadow-sm border border-tertiary/20 cursor-default">
              <span className="w-2 h-2 rounded-full bg-on-tertiary-fixed animate-ping" />
              The optimistic architect
            </div>
          </motion.div>

          {/* H1 Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter leading-[1.08] text-on-surface text-left"
          >
            Architecting the future with{' '}
            <span className="text-gradient-primary italic block mt-1">
              AI automation.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-base md:text-lg lg:text-xl text-on-surface-variant max-w-2xl leading-relaxed font-medium text-left"
          >
            Cynbit Technologies architects the digital future with{' '}
            <strong className="text-primary font-semibold">autonomous AI agents</strong>, custom
            software development, and scalable business platforms. Based in Jaipur, Rajasthan, we
            bridge the gap between technical precision and global business growth.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={handleStartDiscovery}
              className="btn-primary text-sm font-semibold tracking-wide uppercase px-7 py-3.5 shadow-lg shadow-primary/20"
            >
              Start discovery
              <ArrowRight size={16} />
            </button>
            <a
              href="https://cynbit.in/case-studies"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-sm font-semibold tracking-wide uppercase px-7 py-3.5"
            >
              View work
            </a>
          </motion.div>

          {/* Interactive Chat Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-2.5 pt-2 text-xs font-semibold text-primary"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            Try the new interactive AI project assistant in the bottom corner
          </motion.div>
        </div>

        {/* Right Column: Hero Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="lg:col-span-6 relative flex items-center justify-center"
        >
          <div className="relative w-full max-w-[780px] lg:scale-110">
            <video
              src="/videos/hero-video.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto block object-cover mix-blend-multiply [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
