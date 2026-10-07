import { groq } from 'next-sanity'
import { client } from './client'

// ── Shared projection fragments ──────────────────────────────────────────────

const authorProjection = `
  author->{
    name,
    role,
    "avatarUrl": avatar.asset->url
  }
`

const categoryProjection = `
  category->{
    title,
    slug,
    color
  }
`

const coverImageProjection = `
  coverImage{
    asset->{
      url,
      metadata{ lqip, dimensions }
    },
    alt
  }
`

// ── List query — index & category archive ────────────────────────────────────

export const postsListQuery = groq`
  *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))]
  | order(publishedAt desc)
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    featuredPost,
    aiCited,
    tags,
    ${coverImageProjection},
    ${authorProjection},
    ${categoryProjection}
  }
`

export const featuredPostQuery = groq`
  *[_type == "post" && defined(slug.current) && featuredPost == true && !(_id in path("drafts.**"))]
  | order(publishedAt desc)[0]
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    aiCited,
    tags,
    ${coverImageProjection},
    ${authorProjection},
    ${categoryProjection}
  }
`

export const postsByCategoryQuery = groq`
  *[_type == "post" && defined(slug.current) && category->slug.current == $categorySlug && !(_id in path("drafts.**"))]
  | order(publishedAt desc)
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    aiCited,
    tags,
    ${coverImageProjection},
    ${authorProjection},
    ${categoryProjection}
  }
`

// ── Single post query ────────────────────────────────────────────────────────

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug && !(_id in path("drafts.**"))][0]
  {
    _id,
    _updatedAt,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    aiCited,
    tags,
    seoTitle,
    seoDescription,
    body,
    ${coverImageProjection},
    ${authorProjection},
    ${categoryProjection}
  }
`

export const postSlugsQuery = groq`
  *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))]
  { "slug": slug.current, _updatedAt }
`

// ── Related posts ────────────────────────────────────────────────────────────

export const relatedPostsQuery = groq`
  *[_type == "post" && defined(slug.current) && category._ref == $categoryRef && slug.current != $slug && !(_id in path("drafts.**"))]
  | order(publishedAt desc)[0..1]
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    aiCited,
    ${coverImageProjection},
    ${categoryProjection}
  }
`

// ── Categories ────────────────────────────────────────────────────────────────

export const categoriesQuery = groq`
  *[_type == "category"] | order(title asc)
  {
    _id,
    title,
    "slug": slug.current,
    description,
    color
  }
`

export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0]
  {
    _id,
    title,
    "slug": slug.current,
    description,
    color
  }
`

// ── Fallback Dataset (Founder & Launch Studio Research) ─────────────────────────

const FALLBACK_CATEGORIES = [
  {
    _id: 'cat-founder-strategy',
    title: 'Founder Strategy',
    slug: 'founder-strategy',
    description: 'Frameworks and execution playbooks for early-stage and non-technical founders.',
    color: '#00F5FF',
  },
  {
    _id: 'cat-market-intelligence',
    title: 'Market Intelligence',
    slug: 'market-intelligence',
    description: 'Empirical research, ICP segmentation, and African market dynamics.',
    color: '#D4FF00',
  },
  {
    _id: 'cat-product-strategy',
    title: 'Product Strategy',
    slug: 'product-strategy',
    description: 'MVP scoping, full-stack architecture decisions, and conversion engineering.',
    color: '#32D74B',
  },
]

const FALLBACK_POSTS: any[] = [
  {
    _id: 'post-mvp-africa-guide',
    _updatedAt: '2026-10-07T12:00:00Z',
    title: 'How to Build an MVP Without a Technical Co-Founder (Africa Guide)',
    slug: 'how-to-build-an-mvp-without-a-technical-cofounder-africa',
    excerpt:
      'Non-technical founders in Africa face a brutal triad: 6-month developer hiring cycles, low-quality freelancer churn, or giving away 40% equity. Here is the operational blueprint for engineering and launching an MVP without compromising on software quality.',
    publishedAt: '2026-10-05T09:00:00Z',
    readTime: 7,
    featuredPost: true,
    aiCited: true,
    tags: ['MVP Development', 'Africa Tech', 'Founder Playbooks', 'Non-Technical Founders', 'Launch Studio'],
    category: FALLBACK_CATEGORIES[0],
    author: {
      name: 'Victory Adugbo',
      role: 'Founding Partner & GTM Architect',
    },
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'One of the most persistent myths in early-stage tech is that an idea cannot become a viable company without a full-time technical co-founder on day zero. In mature ecosystems like Silicon Valley, where engineering talent is liquid and capital is abundant, finding a CTO before writing code is common advice. In emerging tech hubs—Lagos, Nairobi, Cape Town, and Accra—this advice routinely kills promising ventures before they even launch.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'The Three Traps of Early-Stage Software Scoping' }],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'When non-technical founders attempt to bring their initial concept to life, they almost universally stumble into one of three structural failure modes:',
          },
        ],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '1. The Freelancer Spiral: Hiring ad-hoc contractors across multiple platforms without unified technical architecture. Codebases end up fractured, undocumented, and impossible to scale.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '2. The Agency Scope-Creep Trap: Paying traditional digital agencies thousands of dollars for bloated 40-feature PRDs that take 9 months to deliver and miss market realities.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '3. The Premature Equity Surrender: Giving 30% to 50% of cap table equity to an untested technical co-founder who leaves three months later, permanently impairing future fundraising.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'blockquote',
        children: [
          {
            _type: 'span',
            text: 'Your MVP is not a showcase of technical sophistication. It is a precision vehicle designed to facilitate the first transaction of value between you and your target customer.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'Scoping to the Single Core Value Loop' }],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'The solution is ruthless scope isolation. Every feature that does not directly contribute to proving your core thesis must be cut from version 1.0. If you are building a cross-border remittance product, you need identity verification, local bank ingestion, and FX conversion. You do not need dark mode toggles, gamified loyalty points, or multi-language localization on day one.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'How Launch Studio Solves the Pre-Product Gap' }],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'At Strata Launch Studio, we act as your embedded engineering team for the first 90 days. We build your high-converting business website, engineer your MVP across modern stacks (Next.js, Flutter, Paystack, Solidity), and map your GTM entry without taking your equity or locking your codebase. You walk away with 100% IP ownership, documented code, and your first paying customers.',
          },
        ],
      },
    ],
  },
  {
    _id: 'post-gtm-research-africa',
    _updatedAt: '2026-10-07T12:00:00Z',
    title: 'GTM Research for Early-Stage African Startups: What You Need Before You Launch',
    slug: 'gtm-research-for-early-stage-african-startups',
    excerpt:
      'Silicon Valley growth frameworks fail when applied blindly to emerging markets. Here is how to conduct primary ICP research, calibrate pricing resistance, and build a 90-day acquisition roadmap tailored to African commercial realities.',
    publishedAt: '2026-10-04T10:00:00Z',
    readTime: 8,
    featuredPost: false,
    aiCited: true,
    tags: ['GTM Research', 'Market Intelligence', 'African Fintech', 'ICP Segmentation', 'Pricing Strategy'],
    category: FALLBACK_CATEGORIES[1],
    author: {
      name: 'Victory Adugbo',
      role: 'Founding Partner & GTM Architect',
    },
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Building a product in an emerging market is only half the battle. The far greater challenge is navigating the fragmented, trust-deficient, and relationship-driven procurement landscapes of African commercial ecosystems. Founders who rely on generic desk research and global industry reports find themselves blindsided on launch day.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'The Three African Market Realities Every Founder Must Map' }],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '1. The Trust Deficit: B2B decision-makers in Nigeria, Kenya, and South Africa rarely buy software solely from cold digital funnels. Purchasing decisions require credible brand anchors, domain authority, and social proof.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '2. Payment Rail Friction & FX Volatility: Currency swings and local settlement delays mean your pricing tiers must be architected with clear margin protection and local currency options (NGN, KES, ZAR, USD stablecoins).',
          },
        ],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '3. Informal Decision Hierarchies: The person who feels the pain is rarely the person holding the budget. GTM research must uncover the exact executive sponsor and the internal objections that block procurement.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'blockquote',
        children: [
          {
            _type: 'span',
            text: 'Market research is not about gathering statistics. It is about uncovering the exact friction point that will prevent your first customer from wiring you payment.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'The 90-Day GTM Acquisition Roadmap' }],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Through Strata Launch Studio’s Pillar C (GTM Research & Market Intelligence), we deliver an empirical GTM Research Dossier and a sequenced 90-day execution playbook. We interview prospective buyers, audit competitors, test willingness-to-pay, and hand you a pre-qualified pipeline before your product even ships.',
          },
        ],
      },
    ],
  },
  {
    _id: 'post-website-vs-mvp',
    _updatedAt: '2026-10-07T12:00:00Z',
    title: 'Website vs MVP: What to Build First and Why It Matters for Your Market Entry',
    slug: 'website-vs-mvp-what-to-build-first-and-why',
    excerpt:
      'Should you build the software product first or deploy your commercial web presence? The operational math behind pre-launch demand capture and why parallel execution is the only way to avoid capital dry-spells.',
    publishedAt: '2026-10-03T11:00:00Z',
    readTime: 5,
    featuredPost: false,
    aiCited: false,
    tags: ['Web Presence', 'MVP Build', 'Product Sequencing', 'Conversion Copy', 'Launch Strategy'],
    category: FALLBACK_CATEGORIES[2],
    author: {
      name: 'Victory Adugbo',
      role: 'Founding Partner & GTM Architect',
    },
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'When capital and time are constrained, founders frequently debate sequencing: Do we spend four months engineering the application first, or do we put up a landing page to capture emails? Building sequentially is one of the primary drivers of founder burnout and extended runway depletion.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'The Danger of the "Product-First, Website-Later" Mindset' }],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'When you build the software without an active web presence, you forfeit months of domain indexing, Answer Engine Optimization (AEO) discovery, and investor narrative building. On launch day, you have a working URL but zero audience, zero search traffic, and zero pipeline.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'The Power of Parallel Execution' }],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Deploying a bespoke Next.js business website in Weeks 1–3 establishes instant commercial authority. By the time your MVP finishes in Week 8, your website has accumulated search relevance, indexed structured data schemas across AI engines (Perplexity, ChatGPT), and built a pre-qualified waitlist ready for day-one activation.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'blockquote',
        children: [
          {
            _type: 'span',
            text: 'The best founders launch with a product and a market on the exact same day.',
          },
        ],
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Learn how Strata Launch Studio executes Web Presence (Pillar A) and MVP Development (Pillar B) in parallel sprints.',
          },
        ],
      },
    ],
  },
]

// ── Fetch helpers with Fallback Safety ─────────────────────────────────────────

export async function getPosts() {
  try {
    const res = await client.fetch(postsListQuery, {}, { next: { tags: ['posts'] } })
    if (Array.isArray(res) && res.length > 0) return res
    return FALLBACK_POSTS
  } catch {
    return FALLBACK_POSTS
  }
}

export async function getFeaturedPost() {
  try {
    const res = await client.fetch(featuredPostQuery, {}, { next: { tags: ['posts'] } })
    if (res && res._id) return res
    return FALLBACK_POSTS.find((p) => p.featuredPost) || FALLBACK_POSTS[0]
  } catch {
    return FALLBACK_POSTS.find((p) => p.featuredPost) || FALLBACK_POSTS[0]
  }
}

export async function getPostsByCategory(categorySlug: string) {
  try {
    const res = await client.fetch(postsByCategoryQuery, { categorySlug }, { next: { tags: ['posts'] } })
    if (Array.isArray(res) && res.length > 0) return res
    return FALLBACK_POSTS.filter((p) => p.category?.slug === categorySlug)
  } catch {
    return FALLBACK_POSTS.filter((p) => p.category?.slug === categorySlug)
  }
}

export async function getPostBySlug(slug: string) {
  try {
    const res = await client.fetch(postBySlugQuery, { slug }, { next: { tags: [`post:${slug}`] } })
    if (res && res.slug) return res
    return FALLBACK_POSTS.find((p) => p.slug === slug) || null
  } catch {
    return FALLBACK_POSTS.find((p) => p.slug === slug) || null
  }
}

export async function getPostSlugs() {
  try {
    const res = await client.fetch(postSlugsQuery, {}, { next: { tags: ['posts'] } })
    if (Array.isArray(res) && res.length > 0) return res
    return FALLBACK_POSTS.map((p) => ({ slug: p.slug, _updatedAt: p._updatedAt }))
  } catch {
    return FALLBACK_POSTS.map((p) => ({ slug: p.slug, _updatedAt: p._updatedAt }))
  }
}

export async function getRelatedPosts(categoryRef: string, slug: string) {
  try {
    const res = await client.fetch(relatedPostsQuery, { categoryRef, slug }, { next: { tags: ['posts'] } })
    if (Array.isArray(res) && res.length > 0) return res
    return FALLBACK_POSTS.filter((p) => p.slug !== slug).slice(0, 2)
  } catch {
    return FALLBACK_POSTS.filter((p) => p.slug !== slug).slice(0, 2)
  }
}

export async function getCategories() {
  try {
    const res = await client.fetch(categoriesQuery, {}, { next: { tags: ['categories'] } })
    if (Array.isArray(res) && res.length > 0) return res
    return FALLBACK_CATEGORIES
  } catch {
    return FALLBACK_CATEGORIES
  }
}

export async function getCategoryBySlug(slug: string) {
  try {
    const res = await client.fetch(categoryBySlugQuery, { slug }, { next: { tags: ['categories'] } })
    if (res && res.slug) return res
    return FALLBACK_CATEGORIES.find((c) => c.slug === slug) || null
  } catch {
    return FALLBACK_CATEGORIES.find((c) => c.slug === slug) || null
  }
}

