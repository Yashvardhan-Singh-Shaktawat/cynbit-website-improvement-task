'use client'

import { Bot, Code2, Cloud, TrendingUp } from 'lucide-react'

const highlights = [
  {
    icon: Bot,
    title: 'AI Automation',
    subtitle: 'LLM & Autonomous Agents',
  },
  {
    icon: Code2,
    title: 'Software Dev',
    subtitle: 'Enterprise Web & Mobile',
  },
  {
    icon: Cloud,
    title: 'Cloud Systems',
    subtitle: 'AWS, Azure & High Availability',
  },
  {
    icon: TrendingUp,
    title: 'Technical SEO',
    subtitle: 'Organic Growth Architecture',
  },
]

const marqueeItems = [...highlights, ...highlights, ...highlights, ...highlights]

export default function TickerSection() {
  return (
    <section className="border-y border-outline-variant/15 bg-white py-5 overflow-hidden">
      <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="ticker-track flex w-max items-center">
          {marqueeItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={`${item.title}-${idx}`}
                className="group flex items-center gap-3.5 px-10 cursor-default select-none transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EEF2F3] text-[#8A9699] group-hover:bg-[#E1EEF0] group-hover:text-[#064E58] flex items-center justify-center shrink-0 transition-colors duration-300">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6B7A7D] group-hover:text-[#064E58] transition-colors duration-300">
                    {item.title}
                  </p>
                  <p className="text-[11px] font-medium text-[#8A9699] group-hover:text-[#3A4A4D] transition-colors duration-300">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
