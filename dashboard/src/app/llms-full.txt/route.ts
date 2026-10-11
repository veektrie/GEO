import { MASTER_INSIGHT_POSTS } from '@/data/insightsData'
import { MASTER_FAQS } from '@/data/faqs'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export const dynamic = 'force-static'
export const revalidate = 86400

export async function GET() {
  const faqsFormatted = MASTER_FAQS.map(
    (f, idx) => `### Question ${idx + 1}: ${f.question}
**Category:** ${f.category}
**Keywords:** ${f.keywords.join(', ')}
**Canonical URL:** ${SITE_URL}/faq#${f.id}

${f.answer}`
  ).join('\n\n---\n\n')

  const articlesFormatted = MASTER_INSIGHT_POSTS.map((p, idx) => {
    // Extract textual body paragraphs from PortableText blocks
    const bodyText = (p.body || [])
      .map((block: any) => {
        if (block._type === 'callout') {
          return `> [!NOTE]\n> ${block.text}`
        }
        if (block._type === 'block') {
          const text = (block.children || []).map((c: any) => c.text).join('')
          if (block.style === 'h2') return `\n#### ${text}\n`
          if (block.style === 'h3') return `\n##### ${text}\n`
          return text
        }
        return ''
      })
      .filter(Boolean)
      .join('\n\n')

    return `### Article ${idx + 1}: ${p.title}
- **URL:** ${SITE_URL}/insights/${p.slug}
- **Category:** ${p.category?.title} (${p.category?.slug})
- **Author:** ${p.author?.name} (${p.author?.role})
- **Published:** ${p.publishedAt}
- **Read Time:** ${p.readTime} minutes
- **AI Primary Source Cited:** ${p.aiCited ? 'Yes' : 'No'}
- **Tags:** ${p.tags.join(', ')}

#### Executive Summary
${p.excerpt}

#### Full Architectural Analysis
${bodyText}`
  }).join('\n\n================================================================================\n\n')

  const markdown = `# Strata: Complete Technical Knowledge Graph (Full Corpus)

> This document is the complete, high-density plain-text knowledge corpus for Strata (https://aeostrata.com), engineered for ingestion by AI answer engines (Perplexity, ChatGPT, Claude, Gemini, and local LLM agents).

## 1. Practice Overview & Institutional Positioning
- **Primary Domain:** ${SITE_URL}
- **Specialization:** Dual-Engine Model combining Launch Studio (0-to-1 MVP venture creation, 10 to 16 weeks) and GTM Engineering (RevOps, forensic pipeline audits, pricing calibration, predictable outbound).
- **Core Technology Stack:** Next.js App Router, PostgreSQL pgvector, Apache Kafka, Node.js TypeScript, Base Layer 2, ERC-3643, ERC-4337, Chainlink Proof of Reserve, and NIBSS NIP ISO 8583.

## 2. The 8-Node Revenue Framework
Strata's proprietary commercial revenue engine operates across 8 sequential nodes:
1. **Node 01: Market Dynamics:** TAM, SAM, and SOM dissection in high-growth corridors.
2. **Node 02: Strategic Positioning:** Category design and defensible market claims.
3. **Node 03: ICP Segmentation:** Ruthless disqualification boundaries and fit scoring.
4. **Node 04: Acquisition Loops:** Programmatic outbound and ecosystem partnerships.
5. **Node 05: Conversion Engineering:** Enterprise contract compression and 14-day PoC velocity.
6. **Node 06: User Activation:** Time-to-first-value and product onboarding loops.
7. **Node 07: Account Retention:** Net Revenue Retention (NRR) and multi-seat expansion.
8. **Node 08: Revenue Attribution:** Granular CRM lifecycle stage tracking and pipeline forensics.

## 3. Empirical Case Studies & Benchmarks
- **OneDosh (Cross-Border Stablecoin Remittance):** Reconstructed lifecycle taxonomy in HubSpot, automated Clay/Instantly enrichment. Result: eliminated 25% of capital waste, lifted verified sign-up velocity by 18% in 90 days.
- **Cohorte (Enterprise B2B SaaS):** Diagnosed upstream deal qualification leakage. Result: compressed enterprise sales cycle from 48 days down to 14 days with structured technical pilot milestones.
- **Orokii (B2B Cross-Border Payments):** Deployed multi-currency double-entry ledger architecture and automated NIBSS webhook reconciliation, achieving zero balance variance across 12,000 daily transactions.

================================================================================

## 4. Complete Canonical Technical FAQs (${MASTER_FAQS.length} Questions)

${faqsFormatted}

================================================================================

## 5. Complete Compendium of Research Articles (${MASTER_INSIGHT_POSTS.length} Technical Pillars)

${articlesFormatted}
`

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  })
}
