import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/lib/content'
import { buildPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Engineering Blog & Technical Insights',
  description:
    'Articles on autonomous AI agents, cloud architecture, and web performance from Cynbit Technologies.',
  path: '/blog',
})

export default function BlogPage({
  searchParams,
}: {
  searchParams?: { category?: string; page?: string }
}) {
  const activeCategory = searchParams?.category ?? ''
  const currentPage = Math.max(1, Number(searchParams?.page ?? '1') || 1)

  const filteredPosts = activeCategory
    ? BLOG_POSTS.filter((p) => p.categorySlug === activeCategory)
    : BLOG_POSTS

  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />

      <section className="max-w-[1200px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="font-jakarta text-xs font-bold uppercase tracking-[0.2em] text-[#064E58]">
            Insights &amp; Ideas
          </p>
          <h1 className="font-outfit text-4xl sm:text-5xl font-bold tracking-tight text-[#111A1C]">
            Architecting knowledge.
          </h1>
          <p className="font-jakarta text-base sm:text-lg text-[#3A4A4D] leading-relaxed">
            Technical deep-dives on AI automation, cloud architecture, and digital product engineering.
          </p>
        </div>

        {/* Category Filters (slug-based, only non-empty categories) */}
        <nav aria-label="Blog categories" className="flex flex-wrap items-center gap-2.5">
          {BLOG_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug
            const href = cat.slug ? `/blog?category=${encodeURIComponent(cat.slug)}` : '/blog'
            return (
              <Link
                key={cat.name}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`px-4 py-2 rounded-full font-jakarta text-xs font-bold uppercase tracking-wider border transition-colors ${
                  isActive
                    ? 'bg-[#064E58] text-white border-[#064E58]'
                    : 'bg-white text-[#3A4A4D] border-[#E8EEEF] hover:border-[#064E58] hover:text-[#064E58]'
                }`}
              >
                {cat.name}
              </Link>
            )
          })}
        </nav>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-[28px] border border-[#E8EEEF] p-7 shadow-sm flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-jakarta text-[#6B7A7D]">
                  <span className="px-3 py-1 rounded-full bg-[#E1EEF0] text-[#064E58] font-bold uppercase tracking-wider text-[11px]">
                    {post.category}
                  </span>
                  <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
                  <span aria-hidden="true">•</span>
                  <span>{post.author}</span>
                </div>
                <h2 className="font-outfit text-2xl font-semibold text-[#111A1C] leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#064E58] transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="font-jakarta text-sm text-[#3A4A4D] leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#E8EEEF]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#064E58] hover:underline"
                >
                  <span>Read {post.title}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Fixed Pagination (no ?page=0 link on page 1) */}
        <nav aria-label="Blog pagination" className="flex items-center justify-center gap-3 pt-4">
          <span
            aria-disabled={currentPage <= 1}
            className="px-4 py-2 rounded-full border border-[#E8EEEF] text-xs font-jakarta font-semibold text-[#8A9699] cursor-not-allowed"
          >
            Previous
          </span>
          <Link
            href="/blog?page=1"
            aria-current={currentPage === 1 ? 'page' : undefined}
            className="w-9 h-9 rounded-full bg-[#064E58] text-white font-jakarta text-xs font-bold flex items-center justify-center"
          >
            1
          </Link>
          <span
            aria-disabled="true"
            className="px-4 py-2 rounded-full border border-[#E8EEEF] text-xs font-jakarta font-semibold text-[#8A9699] cursor-not-allowed"
          >
            Next
          </span>
        </nav>
      </section>
    </PageShell>
  )
}

