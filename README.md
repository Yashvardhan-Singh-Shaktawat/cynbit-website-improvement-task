# Cynbit Technologies — Technical, SEO & UI Improvement

**Author:** Yashvardhan Singh Shaktawat  
**Repository:** https://github.com/Yashvardhan-Singh-Shaktawat/cynbit-website-improvement-task  
**Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Zod, Lucide React

## Overview
A reference implementation and technical/SEO overhaul for `cynbit.in` covering `/`, `/services`, `/services/ai-automation`, `/products`, `/contact`, `/blog` (+ article pages), `/case-studies` (+ detail page), `/bitelevate`, `/internship`, `/privacy`, and `/terms`.

### Key Improvements
- **Metadata & Open Graph (`lib/seo.ts`, `app/opengraph-image.tsx`)**: Single `title.template` (no duplicated brand), per-page canonical URLs, accurate per-page `og:url`, concise `<160` char descriptions, and dynamic 1200×630 PNG OG image generation.
- **Structured Data (`components/seo/JsonLd.tsx`)**: `Organization`, `ProfessionalService`, `WebSite`, `BreadcrumbList`, `BlogPosting`, `Course` + `Offer`, `SoftwareApplication`, `FAQPage`, and `ContactPage`.
- **Crawl & Consolidation (`app/robots.ts`, `app/sitemap.ts`)**: Clean `robots.txt` + `sitemap.xml`, `/internship` canonicalized to `/bitelevate` (`noindex, follow`), fixed blog pagination (no `?page=0`), and slug-based category filters.
- **Security Headers & Performance (`next.config.js`)**: `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, `Content-Security-Policy-Report-Only`, `poweredByHeader: false`, `next/font` (`Outfit`, `Plus Jakarta Sans`, `Inter`), and immutable static asset caching.
- **Validated Forms & Accessibility**: `<html lang="en-IN">`, skip-to-main link, Zod-validated `/api/leads` and `/api/applications` with consent checkboxes, honeypot fields, rate limiting, and `aria-live` feedback.
- **UI Refinements**: Custom Cynbit Navbar (`Outfit` + `Plus Jakarta Sans`), compact Footer, hero background-blended video, and hover-pausing sliding marquee `TickerSection`.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts
- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — ESLint check
- `npx tsc --noEmit` — TypeScript check

## Verification & Reports
Baseline ("before") measurements from `https://cynbit.in` are stored in `reports/before/`, and production build ("after") measurements are stored in `reports/after/`. Full methodology and metrics are documented in [TECHNICAL_REPORT.md](./TECHNICAL_REPORT.md).
