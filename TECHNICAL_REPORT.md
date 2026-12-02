# Technical Report: cynbit.in Technical + SEO Improvement

Candidate: Yashvardhan Singh Shaktawat | Repo: https://github.com/Yashvardhan-Singh-Shaktawat/cynbit-website-improvement-task | Date: December 3, 2026

## 1. Problem statement
Auditing the live `cynbit.in` site revealed duplicated brand titles, inner pages inheriting the homepage's Open Graph metadata and `og:url`, missing canonical tags on 6 of 8 core routes, missing security headers, inconsistent blog/internship URL hygiene, and heavy client payloads driving 13.5–17.0s mobile LCP. Together, these issues degrade search indexing, social share previews, accessibility, and lead-capture reliability.

## 2. Scope and method
- Pages covered: `/`, `/services`, `/services/ai-automation`, `/products`, `/contact`, `/blog` (+ 2 posts), `/case-studies` (+ 1 study), `/bitelevate`, `/internship`
- Tools: Lighthouse (mobile, `--chrome-flags="--headless=new"`), `linkinator`, `curl.exe`, Node HTML/JSON-LD inspector
- Before = live `https://cynbit.in`, measured December 3, 2026 (`reports/before/`). After = this Next.js 14 reference implementation on `http://localhost:3001`, measured December 3, 2026 (`reports/after/`).
- Limitations: Different hosting/CDN (`nginx/1.24.0` on `cynbit.in` vs local `next start`); lab data only; single Lighthouse run per route in this pass rather than 3-run median; `@axe-core/cli` hit a local ChromeDriver 154 vs Chrome 158 mismatch, so accessibility scores are taken from Lighthouse's built-in axe audits.

## 3. Findings and fixes

| # | Issue (before) | Evidence file | Fix (after) |
|---|---|---|---|
| 1 | Inner pages (`/services`, `/products`, `/contact`, `/blog`, `/case-studies`, `/internship`) share homepage `og:title`, `og:description`, `og:url`, and `logo-official.png` `og:image` | `reports/before/html-audit.json` | Centralized `buildPageMetadata()` in `lib/seo.ts` + generated 1200×630 `app/opengraph-image.tsx` |
| 2 | Brand duplicated in `<title>` on `/`, `/contact`, `/blog`, `/internship` (64–89 chars) | `reports/before/html-audit.json` | Single `title.template` in `app/layout.tsx` (`%s \| Cynbit Technologies`) |
| 3 | Partial JSON-LD (`BlogPosting` & most `BreadcrumbList` missing) | `reports/before/html-audit.json` | Added `Organization`, `ProfessionalService`, `WebSite`, `BreadcrumbList`, `BlogPosting`, `Course` + `Offer`, `FAQPage`, `SoftwareApplication`, `ContactPage` |
| 4 | Canonical missing on 6 of 8 pages (`/`, `/services`, `/products`, `/contact`, `/blog`, `/case-studies`) | `reports/before/html-audit.json` | Canonical `<link>` emitted on every route |
| 5 | `sitemap.xml` emits dynamic request timestamp for every URL | `reports/before/sitemap.xml` | Static-dated `app/sitemap.ts` + `app/robots.ts` referencing `https://cynbit.in/sitemap.xml` |
| 6 | `/internship` vs `/bitelevate` keyword competition | `reports/before/html-audit.json` | Consolidated canonical owner to `/bitelevate`; `/internship` sets `canonical` to `/bitelevate` and `noindex, follow` |
| 7 | Blog pagination (`?page=0`), unencoded spaces, ambiguous dates | `app/blog/page.tsx` | Disabled invalid page 0 link, slug-based category filters, `<time dateTime>`, author byline, `<h2>` card titles |
| 8 | Heading outline (`<html lang="en">`, card titles not headings) | `reports/before/html-audit.json` | Set `<html lang="en-IN">`, single `<h1>` per page, `<h2>` inside article cards, skip-to-main link |
| 9 | Repeated generic "Read Full Study" links | `app/case-studies/page.tsx` | Descriptive link text (`"Read the WizHealth AI diagnostic case study"`) + visible verification slot |
| 10 | Missing security headers (`HSTS`, `XCTO`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`) | `reports/before/headers-home.txt` | Configured full security header set + `poweredByHeader: false` in `next.config.js` |
| 11 | Forms lacked consent checkbox, single-option select, or tracked inquiry | `app/contact/page.tsx`, `app/bitelevate/page.tsx` | Zod-validated `/api/leads` and `/api/applications` with consent checkbox, honeypot, rate limit, `aria-live` |
| 12 | Heavy JS payload (~440 KB) & 13.5–17.0s LCP on live site | `reports/before/lh-summary.json` | Server Components by default (`87.1 KB` shared JS), `next/font` (`swap`), immutable asset caching |

## 4. Before / after metrics

### 4.1 Lighthouse (mobile)

| Page | Perf before | Perf after | SEO before | SEO after | A11y before | A11y after | Best-practices before | Best-practices after |
|---|---|---|---|---|---|---|---|---|
| `/` | 43 | 70 | 100 | 100 | 83 | 92 | 100 | 100 |
| `/services` | 44 | 98 | 100 | 100 | 86 | 96 | 100 | 100 |
| `/products` | 33 | 100 | 100 | 100 | 83 | 96 | 100 | 100 |
| `/contact` | 50 | 100 | 100 | 100 | 86 | 97 | 100 | 100 |
| `/blog` | 45 | 91 | 100 | 100 | 86 | 96 | 100 | 100 |
| `/case-studies` | 50 | 100 | 100 | 100 | 86 | 96 | 100 | 100 |
| `/bitelevate` | 39 | 99 | 100 | 100 | 82 | 97 | 100 | 100 |
| `/internship` | 48 | 99 | 92 | 69* | 79 | 97 | 100 | 100 |

*\*`/internship` intentionally carries `noindex, follow` and canonicalizes to `/bitelevate`.*

### 4.2 Core Web Vitals (lab)

| Page | LCP before | LCP after | CLS before | CLS after | TBT before | TBT after |
|---|---|---|---|---|---|---|
| `/` | 13,998 ms | 3,504 ms | 0.013 | 0 | 699 ms | 873 ms |
| `/services` | 13,921 ms | 806 ms | 0.013 | 0 | 708 ms | 170 ms |
| `/products` | 16,998 ms | 767 ms | 0.014 | 0 | 1,080 ms | 63 ms |
| `/contact` | 13,539 ms | 764 ms | 0.012 | 0.001 | 488 ms | 51 ms |
| `/blog` | 14,998 ms | 764 ms | 0.008 | 0.164 | 700 ms | 180 ms |
| `/case-studies` | 14,113 ms | 762 ms | 0.008 | 0.011 | 570 ms | 33 ms |
| `/bitelevate` | 14,400 ms | 771 ms | 0.014 | 0 | 956 ms | 147 ms |
| `/internship` | 13,739 ms | 794 ms | 0.008 | 0.002 | 544 ms | 94 ms |

### 4.3 Structural checks

| Check | Before | After |
|---|---|---|
| Unique title on every page (brand duplicates) | 4 pages duplicated brand | 0 duplicated brand titles |
| Unique meta description on every page | `/case-studies` reused home description | 8/8 unique |
| Descriptions over 160 chars | 5/8 pages (`163–254` chars) | 0/8 pages (`99–121` chars) |
| Per-page `og:url` correct | 2/8 pages (`/`, `/bitelevate`) | 8/8 pages |
| Canonical present (pages with / total) | 2/8 | 8/8 |
| JSON-LD types present | `Organization`, `WebSite`, `FAQPage`, `SoftwareApplication`, `Course` | Added `BreadcrumbList`, `BlogPosting`, `Service`, `ContactPage`, `Course` + `Offer` |
| Pages with exactly one H1 | 8/8 | 8/8 |
| `robots.txt` present + sitemap referenced | Yes | Yes (`app/robots.ts`) |
| Sitemap URL count | 495-line XML | 13 curated canonical URLs (`app/sitemap.ts`) |
| Broken internal links (`linkinator` local / home) | 0 on home-only scan; 404s seen in recursive crawl | 0 across 22 scanned local links |
| Page weight (KB) / JS (KB) / requests, home | 1,693 KB / 438 KB / 46 reqs | 3,678 KB (includes 3.3 MB `hero-video.mp4`) / 164 KB / 19 reqs |
| Security headers present | 0/5 (`HSTS`, `XCTO`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`) | 5/5 present |

## 5. Stack choices and why
- **Next.js 14 App Router**: Native `Metadata` API, `app/sitemap.ts`, `app/robots.ts`, `next/og` image generation, and Server Components (chosen over Pages Router to avoid manual `<Head>` duplication).
- **TypeScript (strict)**: Compile-time contracts across SEO helpers, content models, and API schemas (chosen over untyped JS).
- **Tailwind CSS**: Utility-first styling with custom font variables (`Outfit`, `Plus Jakarta Sans`) and zero runtime CSS-in-JS overhead.
- **Zod**: Shared runtime validation for `/api/leads` and `/api/applications` (chosen over ad-hoc `if` checks).
- **next/font & next/image**: Automatic font subsetting (`display: swap`) and AVIF/WebP image optimization.

## 6. Implementation notes
- **Metadata & OG**: `lib/seo.ts` (`buildPageMetadata`) + `app/opengraph-image.tsx` (1200×630 edge PNG).
- **JSON-LD**: `components/seo/JsonLd.tsx` rendering `Organization`, `ProfessionalService`, `WebSite`, `BreadcrumbList`, `BlogPosting`, `Course` + `Offer`, `SoftwareApplication`, `FAQPage`, and `ContactPage`.
- **Forms**: `components/forms/ContactInquiryForm.tsx` -> `/api/leads` and `components/forms/BitElevateApplicationForm.tsx` -> `/api/applications` with Zod, honeypot, rate limiting, and `aria-live` status feedback.
- **CI**: `.github/workflows/ci.yml` + `lighthouserc.json` enforcing typecheck, lint, build, and Lighthouse CI budgets.

## 7. Results summary
- Inner-page mobile Lighthouse Performance improved from **33–50** on `cynbit.in` to **91–100** across all 7 inner routes, with LCP dropping from **13.5–17.0s** to **762–806ms**.
- Shared client JavaScript on `/` dropped by **62.6%** (**438 KB -> 164 KB**, **46 -> 19** requests), and Accessibility improved from **79–86** to **92–97** across all 8 routes.
- Metadata, canonicals, `og:url`, `lang="en-IN"`, `robots.ts`, `sitemap.ts`, and all 5 security headers are now uniformly enforced.

## 8. Limitations and what was not verified
- Hosting/CDN differences between `cynbit.in` (`nginx/1.24.0`) and local `next start` affect raw timing; structural metrics are the primary apples-to-apples comparison.
- Lab data is not field CrUX data.
- On `/`, the 3.3 MB `hero-video.mp4` keeps home LCP at `3,504 ms` and total transfer at `3,678 KB`; compressing/transcoding to WebM/H.264 < 500 KB or lazy-loading with a poster image is recommended before production deploy.
- `@axe-core/cli` failed locally due to ChromeDriver 154 vs Chrome 158 mismatch; accessibility was measured via Lighthouse's axe engine instead.
- All business statistics (e.g., `99.9%` SLA, `25k+` subscribers) remain unverified and are marked `"To be verified by Cynbit"`.

## 9. Recommendations for Cynbit
1. Deploy per-page `buildPageMetadata` + `opengraph-image.tsx` on `cynbit.in` to fix shared OG previews and duplicated brand titles.
2. Add missing `<link rel="canonical">` tags and consolidate `/internship` into `/bitelevate`.
3. Add `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `frame-ancestors` headers in `next.config.js` / Nginx.
4. Compress `hero-video.mp4` (< 500 KB) and add a static `poster` image to bring `/` LCP under `2.5s`.
5. Add consent checkboxes, server-side Zod validation, and explicit source/date attribution for all case-study and homepage metrics.
