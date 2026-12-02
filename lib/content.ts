export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  categorySlug: string
  publishedAt: string
  publishedLabel: string
  author: string
  readTime: string
  relatedServiceSlug: string
  relatedServiceLabel: string
  body: string[]
}

export interface CaseStudy {
  slug: string
  title: string
  clientLabel: string
  industry: string
  summary: string
  metricValue: string
  metricLabel: string
  verificationNote: string
  relatedServicePath: string
  relatedServiceLabel: string
  challenge: string
  architecture: string
  outcome: string
}

export const BLOG_CATEGORIES = [
  { name: 'All', slug: '' },
  { name: 'AI Automation', slug: 'ai-automation' },
  { name: 'Cloud Systems', slug: 'cloud-systems' },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'autonomous-ai-agents-enterprise-workflows',
    title: 'Designing Autonomous AI Agents for Enterprise Workflows',
    excerpt:
      'How deterministic validation, structured tool contracts, and human-in-the-loop checkpoints make LLM agents production-ready.',
    category: 'AI Automation',
    categorySlug: 'ai-automation',
    publishedAt: '2026-11-18',
    publishedLabel: 'November 18, 2026',
    author: 'Cynbit Engineering Team',
    readTime: '6 min read',
    relatedServiceSlug: '/services/ai-automation',
    relatedServiceLabel: 'Explore AI Automation Services',
    body: [
      'Moving from chat prototypes to autonomous enterprise workflows requires strict schema boundaries. Every agent action should be validated at runtime with Zod before touching downstream APIs or databases.',
      'In production deployments, we separate planning from execution: a lightweight classifier routes intent, deterministic handlers execute validated mutations, and audit logs record every step for observability.',
      'This architecture eliminates silent hallucinations while preserving fast response times across CRM, support, and internal operations pipelines.',
    ],
  },
  {
    slug: 'cloud-native-architecture-high-availability',
    title: 'Cloud-Native Architecture for High-Availability Platforms',
    excerpt:
      'Practical patterns for multi-region failover, edge caching, and zero-downtime deployments on AWS and Azure.',
    category: 'Cloud Systems',
    categorySlug: 'cloud-systems',
    publishedAt: '2026-10-29',
    publishedLabel: 'October 29, 2026',
    author: 'Cynbit Architecture Group',
    readTime: '5 min read',
    relatedServiceSlug: '/services',
    relatedServiceLabel: 'Explore Cloud Architecture Services',
    body: [
      'High availability starts with eliminating single points of failure at both the compute and data layers. Stateless Next.js workloads paired with regional read replicas keep p95 latency predictable.',
      'Automated health checks, immutable static asset caching, and strict security headers form the baseline of every production platform we deliver.',
    ],
  },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'wizhealth-ai-diagnostic-triage',
    title: 'WizHealth AI Diagnostic Triage & Workflow Platform',
    clientLabel: 'WizHealth (Healthcare Platform)',
    industry: 'Healthcare Technology',
    summary:
      'Structured patient intake and clinical triage workflows built with deterministic validation and role-based access control.',
    metricValue: '99.9%',
    metricLabel: 'Target SLA availability',
    verificationNote: 'Measurement period & monitoring method: To be verified by Cynbit.',
    relatedServicePath: '/services/ai-automation',
    relatedServiceLabel: 'AI Automation Architecture',
    challenge:
      'Unstructured intake forms caused manual triage delays and inconsistent clinical routing across departments.',
    architecture:
      'Implemented a guided intake pipeline with Zod-validated payloads, audit logging, and high-availability cloud deployment.',
    outcome:
      'Standardized intake data structure and reduced manual triage handoffs while maintaining strict privacy controls.',
  },
]

export const BITELEVATE_TRACKS = [
  'Full Stack Engineering (Next.js & TypeScript)',
  'Python Backend & API Systems',
  'AI & Vector Search Lab',
  'DevOps & Cloud Lab',
  'QA Automation & Testing',
  'UI/UX Product Design',
]

export const BITELEVATE_FAQS = [
  {
    question: 'What is the duration and format of BitElevate?',
    answer:
      'BitElevate is an 8-week (60-day) 100% remote software engineering internship program focused on real-world GitHub pull requests and code reviews.',
  },
  {
    question: 'What is the program fee and subsidy?',
    answer:
      'The subsidized program fee is INR 1,499 (a 62.5% subsidy off the standard INR 3,999 cohort fee).',
  },
  {
    question: 'Which engineering tracks are available?',
    answer:
      'Learners can choose from Full Stack Engineering, Python Backend, AI & Vector Search, DevOps & Cloud Lab, QA Automation, or UI/UX Design.',
  },
]

