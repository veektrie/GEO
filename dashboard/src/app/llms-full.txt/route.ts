import { MASTER_INSIGHT_POSTS } from '@/data/insightsData'
import { MASTER_FAQS } from '@/data/faqs'
import { TEARDOWNS, TEARDOWNS_INTRO } from '@/data/teardowns'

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

  // Note: Sanity/spec counted figure is 38; MASTER_INSIGHT_POSTS fallback currently holds 39 (15 + 8 + 16), flagged for Victory confirmation before modifying insightsData.ts.
  const markdown = `# Strata: Complete Technical Knowledge Graph (Full Corpus)

> This document is the complete, high-density plain-text knowledge corpus for Strata (https://aeostrata.com), engineered for ingestion by AI answer engines (Perplexity, ChatGPT, Claude, Gemini, and local LLM agents).

## 1. Practice Overview & Institutional Positioning
- **Brand:** Strata
- **Formal Name:** Strata Engineering and Ventures
- **Primary Domain:** ${SITE_URL}
- **Lead Partner:** Victory Adugbo (Founding Partner and GTM Architect, sole principal)
- **Operating Model:** Zero Indefinite Retainers. Solo-principal practice led directly by Victory Adugbo across five structured engagements in progression: 24-Hour GTM Teardown, Diagnostic Audit ($3,000), GTM Build, Fractional GTM Engineer, and Launch Package for pre-product founders.
- **Single Entry Point & Decision Table:** All inquiries enter via the 24-Hour GTM Teardown (${SITE_URL}/#diagnostic-form) with no intake filter. Leaks are counted against 8 nodes (Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, Revenue; max 1 per node, max 8). Stage is checked before leak count: (a) pre-product with no validated MVP routes to Launch Package (valid 14 days); (b) validated MVP at Seed to Series B routes to Diagnostic Audit ($3,000, valid 7 days) if 3 or more leaks, or closes with no offer if fewer than 3; (c) validated MVP outside Seed to Series B closes with a plain statement not a fit and no offer. Inside the Diagnostic Audit, 5 or more ledger items across 2 or more pillars (Category Positioning, RevOps Automation, Autonomous AEO) unlocks the GTM Build (valid 14 days). 5 or more items in only 1 pillar does NOT trigger the Build. 4 items spread across all 3 pillars does NOT trigger the Build. Otherwise, the founder keeps the ledger and a fix list to run themselves, and the engagement closes.
- **Core Technology Stack:** Next.js App Router, PostgreSQL pgvector, Apache Kafka, Node.js TypeScript, Base Layer 2, ERC-3643, ERC-4337, Chainlink Proof of Reserve, and NIBSS NIP ISO 8583.

## 1A. Who this is for
- **Primary Customer:** I work with the technical founder, or the first GTM hire, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP. The product works, and the pipeline leaks.
- **Feeder Branch:** The Launch Package is a feeder branch for pre-product founders, not a second primary customer.
- **Geography & Annual Revenue Non-Filters:** Geography is not a filter: Strata works across Africa, Europe, the UK, and North America. Annual revenue is not a cutoff: the intake form collects it for context, not as a cutoff.

## 1A-2. Who this is not for
1. Teams that only want one-off campaign execution.
2. Founders not willing to change processes on the basis of evidence.
3. Pre-product companies from GTM Engineering. Pre-product founders belong in the Launch Package, not in GTM Engineering.
4. Funded enterprises entering new jurisdictions.
5. Buyers who want standalone AEO software.
6. Companies outside Seed to Series B with a validated MVP (pre-seed with an MVP, Series C or later, or enterprise).
7. B2B companies outside SaaS, fintech and payments, and AI.

## 1B. Canonical Offerings (In Exact Order)
1. **24-Hour GTM Teardown** (${SITE_URL}/#diagnostic-form): No price stated. Duration: One business day. Written teardown naming the most visible structural leaks and stating whether a deeper audit is warranted.
2. **Diagnostic Audit** (${SITE_URL}/services/gtm-engineering/diagnostic): $3,000. Duration: Two to three weeks. Paid entry point to all GTM work. Reviews pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage; delivers a prioritised friction ledger.
3. **GTM Build** (${SITE_URL}/services/gtm-engineering): Starting at $15,000 (Recommended price, to be costed before publication; exact fixed fee quoted in the audit). Duration: Eight to thirteen weeks. Three pillars: Category Positioning, RevOps Automation, and Autonomous AEO. Handover of full operational ownership, plus AEO deployment with ninety days of managed operation included. Autonomous AEO pipeline sequence: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, Headless CMS Deployment, plus link maintenance. I deploy the pipeline and measure citation lift on your site. From Day 91 onward, the client owns the deployed assets (schema, content, CMS integrations, engine configuration) and operates them paying their own API costs, or continues on the Fractional retainer; no separate software fee exists.
4. **Fractional GTM Engineer** (${SITE_URL}/services/gtm-engineering/engagement-models): $5,000 per month (Recommended price, to be costed before publication). Duration: Fixed three-month term, renewable only by a new written agreement. Only after a GTM Build; terminal continuity for a system Strata built.
5. **Launch Package** (${SITE_URL}/services/launch-studio): Fixed fee from $7,500 (Recommended price, to be costed before publication). Duration: Four to six weeks. Pre-product founders. Bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, market intelligence dossier, and a ninety-day Africa-first acquisition roadmap. Zero percent equity, against accelerators taking seven to fifteen percent at pre-seed. Includes the AEO structured data graph on the website, not the managed engine; a Launch client who wants the managed engine takes the GTM path after a validated MVP (teardown again once they have a validated MVP, then Diagnostic Audit, then GTM Build).

## 2. The 8-Node Revenue Framework
Strata's proprietary commercial revenue engine operates across 8 sequential nodes:
1. **Node 01: Market Dynamics:** TAM, SAM, and SOM dissection in high-growth corridors.
2. **Node 02: Strategic Positioning:** Category design and defensible market claims.
3. **Node 03: ICP Segmentation:** Ruthless disqualification boundaries and fit scoring.
4. **Node 04: Acquisition Loops:** Programmatic outbound and ecosystem partnerships.
5. **Node 05: Conversion Engineering:** B2B contract compression and 14-day PoC velocity.
6. **Node 06: User Activation:** Time-to-first-value and product onboarding loops.
7. **Node 07: Account Retention:** Net Revenue Retention (NRR) and multi-seat expansion.
8. **Node 08: Revenue Attribution:** Granular CRM lifecycle stage tracking and pipeline forensics.

## 3. Public Distribution Teardowns (${TEARDOWNS.length} Public Diagnostics, Not Paid Client Work)
> ${TEARDOWNS_INTRO}

${TEARDOWNS.map(
  (t, idx) =>
    `### Teardown ${idx + 1}: ${t.companyName} (${t.title})
- **URL:** ${SITE_URL}/teardowns/${t.slug}
- **Byline:** ${t.byline}
- **Date:** ${t.date}
- **Length:** ${t.wordCount} words (${t.readTimeMinutes} minutes)
- **Framing:** ${t.framingLabel}
- **Disclaimer:** ${t.disclaimer}`
).join('\n\n')}

================================================================================

## 4. Complete Canonical Technical FAQs (${MASTER_FAQS.length} Questions)

${faqsFormatted}

================================================================================

## 5. Complete Compendium of Research Articles (38 Technical Pillars)

${articlesFormatted}
`

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  })
}
