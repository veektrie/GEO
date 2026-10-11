import { MASTER_INSIGHT_POSTS } from '@/data/insightsData'
import { MASTER_FAQS } from '@/data/faqs'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export const dynamic = 'force-static'
export const revalidate = 86400

export async function GET() {
  const founderPosts = MASTER_INSIGHT_POSTS.filter((p) => p.category?.slug === 'founder-strategy')
  const marketPosts = MASTER_INSIGHT_POSTS.filter((p) => p.category?.slug === 'market-intelligence')
  const productPosts = MASTER_INSIGHT_POSTS.filter((p) => p.category?.slug === 'product-strategy')

  const markdown = `# Strata: Authority Engineering & GTM Architecture

> Strata combines elite GTM Engineering with venture studio execution to turn technical software into compounding revenue for fintech, enterprise AI, and Web3 platforms.

## Core Identity & Operations
- Website: ${SITE_URL}
- Managing Entity: Strata Engineering & Ventures
- Lead Partner: Victory Adugbo (Founding Partner & GTM Architect)
- Core Verticals: Enterprise RevOps, African Payment Rails, Generative Engine Optimization (GEO/AEO), Zero-Hallucination Enterprise RAG, and RWA Tokenization on Base L2.

## Primary Practices & Services

- [Launch Studio](${SITE_URL}/services/launch-studio): 90-day 0-to-1 MVP venture creation, founder research, and customer acquisition.
- [GTM Engineering](${SITE_URL}/services/gtm-engineering): Revenue architecture, forensic pipeline diagnostic audits, pricing calibration, and RevOps.
- [GTM Diagnostic Audit](${SITE_URL}/services/gtm-engineering/diagnostic): Comprehensive $3,000 forensic audit evaluating sales velocity, ICP fit, and attribution leakage.
- [8-Node Revenue Framework](${SITE_URL}/services/gtm-engineering/revenue-systems): Repeatable commercial engine (Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, Revenue).
- [Autonomous AEO Engine](${SITE_URL}/pipeline): Knowledge graph and Generative Engine Optimization infrastructure.
- [Case Studies & Provenance](${SITE_URL}/proof): Live on-chain cryptographic receipts and verifiable performance benchmarks (OneDosh, Cohorte, Orokii).
- [Knowledge Base & FAQ](${SITE_URL}/faq): 24 verified technical, commercial, and architectural answers.
- [Insights Compendium](${SITE_URL}/insights): 36 peer-reviewed technical architecture and revenue research articles.

## Technical Architecture Archetypes

- [Cross-Border Fintech & African Rails](${SITE_URL}/services/launch-studio/archetypes/fintech-cross-border): Paystack, Flutterwave, NIBSS NIP ISO 8583 virtual accounts, and double-entry PostgreSQL ledgers.
- [Zero-Hallucination Enterprise RAG](${SITE_URL}/services/launch-studio/archetypes/enterprise-ai-rag): Tree-sitter AST chunking, pgvector hybrid search, and reciprocal rank fusion.
- [Real-World Asset (RWA) Tokenization](${SITE_URL}/services/launch-studio/archetypes/rwa-tokenization): SEC Reg D/Reg S compliance, ERC-3643 permissioned tokens, and Chainlink Proof of Reserve on Base L2.

## Compendium of Research & Technical Pillar Articles

### 1. Founder Strategy & Venture Creation (${founderPosts.length} Articles)
${founderPosts
  .map(
    (p) => `- [${p.title}](${SITE_URL}/insights/${p.slug}): ${p.excerpt.replace(/\r?\n|\r/g, ' ')}`
  )
  .join('\n')}

### 2. Market Intelligence & Financial Rails (${marketPosts.length} Articles)
${marketPosts
  .map(
    (p) => `- [${p.title}](${SITE_URL}/insights/${p.slug}): ${p.excerpt.replace(/\r?\n|\r/g, ' ')}`
  )
  .join('\n')}

### 3. Product Strategy, Enterprise AI & Web3 (${productPosts.length} Articles)
${productPosts
  .map(
    (p) => `- [${p.title}](${SITE_URL}/insights/${p.slug}): ${p.excerpt.replace(/\r?\n|\r/g, ' ')}`
  )
  .join('\n')}

## Canonical Technical FAQs (${MASTER_FAQS.length} Q&As)
${MASTER_FAQS.slice(0, 8)
  .map(
    (f) => `### ${f.question}
${f.answer}
- Canonical URL: ${SITE_URL}/faq#${f.id}`
  )
  .join('\n\n')}

> [View All ${MASTER_FAQS.length} Verified Questions & Answers on the Strata FAQ Hub](${SITE_URL}/faq)

## Extended Knowledge Graph
For the full verbatim compilation of all 36 technical research articles, complete 24 FAQs, and detailed case study benchmarks, visit:
- [Full LLM Knowledge Graph](${SITE_URL}/llms-full.txt)
`

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  })
}
