import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import PageShell from '@/components/PageShell'
import JsonLd from '@/components/seo/JsonLd'
import { BLOG_POSTS } from '@/lib/content'
import { buildPageMetadata, getBreadcrumbSchema, SITE_NAME, SITE_URL } from '@/lib/seo'

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug)
  if (!post) return {}
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
    authors: [post.author],
  })
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: `${SITE_URL}/opengraph-image`,
    inLanguage: 'en-IN',
  }

  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleSchema,
        ]}
      />

      <article className="max-w-[820px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-jakarta text-xs font-bold uppercase tracking-wider text-[#064E58] hover:underline"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to all articles</span>
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-jakarta text-[#6B7A7D]">
            <span className="px-3 py-1 rounded-full bg-[#E1EEF0] text-[#064E58] font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
            <span aria-hidden="true">•</span>
            <span>By {post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="font-outfit text-3xl sm:text-5xl font-bold tracking-tight text-[#111A1C] leading-tight">
            {post.title}
          </h1>
          <p className="font-jakarta text-lg text-[#3A4A4D] leading-relaxed">{post.excerpt}</p>
        </header>

        <div className="space-y-5 font-jakarta text-base text-[#1F2A2C] leading-relaxed border-t border-[#E8EEEF] pt-8">
          {post.body.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <aside className="bg-[#E1EEF0]/60 border border-[#A8CFD4] rounded-3xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-outfit text-lg font-semibold text-[#064E58]">
              Applying these patterns in production?
            </p>
            <p className="font-jakarta text-sm text-[#3A4A4D]">
              Learn how {SITE_NAME} builds validated enterprise systems.
            </p>
          </div>
          <Link
            href={post.relatedServiceSlug}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#064E58] text-white font-jakarta text-xs font-bold uppercase tracking-wider shrink-0 hover:bg-[#043C44] transition-colors"
          >
            <span>{post.relatedServiceLabel}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </aside>
      </article>
    </PageShell>
  )
}

