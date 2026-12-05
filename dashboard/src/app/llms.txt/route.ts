import { MASTER_INSIGHT_POSTS } from '@/data/insightsData'
import { MASTER_FAQS } from '@/data/faqs'
import { TEARDOWNS, TEARDOWNS_INTRO } from '@/data/teardowns'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeostrata.com'

export const dynamic = 'force-static'
export const revalidate = 86400

export async function GET() {
  const founderPosts = MASTER_INSIGHT_POSTS.filter((p) => p.category?.slug === 'founder-strategy')
  const marketPosts = MASTER_INSIGHT_POSTS.filter((p) => p.category?.slug === 'market-intelligence')
  const productPosts = MASTER_INSIGHT_POSTS.filter((p) => p.category?.slug === 'product-strategy')

  const markdown = `# Strata: Authority Engineering & GTM Architecture

> Strata Engineering and Ventures (operating as Strata at ${SITE_URL}) is led by sole principal Victory Adugbo (Founding Partner and GTM Architect), wiring GTM Engineering, RevOps, and Autonomous AEO.

## Core Identity & Operations
- Website: ${SITE_URL}
- Managing Entity: Strata Engineering and Ventures
- Lead Partner: Victory Adugbo (Founding Partner and GTM Architect, sole principal)
- Core Verticals: Seed to Series B B2B SaaS, Fintech and Payments, and AI with a validated MVP; Autonomous AEO (Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, Headless CMS Deployment, plus link maintenance).

## Who this is for

- **Primary Customer:** I work with the technical founder, or the first GTM hire, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP. The product works, and the pipeline leaks.
- **Feeder Branch:** The Launch Package is a feeder branch for pre-product founders, not a second primary customer.
- **Geography & Annual Revenue Non-Filters:** Geography is not a filter: Strata works across Africa, Europe, the UK, and North America. Annual revenue is not a cutoff: the intake form collects it for context, not as a cutoff.

## Who this is not for

1. Teams that only want one-off campaign execution.
2. Founders not willing to change processes on the basis of evidence.
3. Pre-product companies from GTM Engineering. Pre-product founders belong in the Launch Package, not in GTM Engineering.
4. Funded enterprises entering new jurisdictions.
5. Buyers who want standalone AEO software.
6. Companies outside Seed to Series B with a validated MVP (pre-seed with an MVP, Series C or later, or enterprise).
7. B2B companies outside SaaS, fintech and payments, and AI.

## Single Entry Point & Decision Table Summary

- **Single Entry Point:** Every engagement begins through the **24-Hour GTM Teardown** at ${SITE_URL}/#diagnostic-form. The intake form collects company website or domain, full name, work email, role, company stage, annual revenue, and main region without filtering anyone out at intake.
- **Eight Nodes & Counting Rule:** Teardowns are scored against eight nodes (Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, Revenue). One leak is one named gap against one node, counted at most once per node (maximum eight).
- **Decision Table (Stage Checked Before Leak Count):**
  - Rule (a): Pre-product with no validated MVP -> Launch Package (from $7,500, Recommended price, to be costed before publication, four to six weeks, valid 14 days, regardless of leak count).
  - Rule (b): Validated MVP and Seed to Series B -> 3 or more leaks -> Diagnostic Audit ($3,000, two to three weeks, valid 7 days); fewer than 3 leaks -> plain statement that no audit is warranted and close with no offer.
  - Rule (c): Validated MVP outside Seed to Series B (pre-seed with an MVP, Series C or later, or enterprise) -> plain statement not a fit for current menu, no offer.
- **Audit-to-Build Five-Item Rule:** Ledger items are tagged to Category Positioning, RevOps Automation, or Autonomous AEO. Five or more items across two or more pillars triggers the GTM Build offer (valid 14 days). 5 or more items in only 1 pillar does NOT trigger the Build. 4 items spread across all 3 pillars does NOT trigger the Build. Otherwise, the founder keeps the ledger and a fix list to run themselves, and the engagement closes.

## Canonical Offerings (In Order)

1. **24-Hour GTM Teardown** (${SITE_URL}/#diagnostic-form): No price stated. Duration: One business day. Written teardown naming the most visible structural leaks across Strata's eight nodes and stating whether a deeper audit is warranted.
2. **Diagnostic Audit** (${SITE_URL}/services/gtm-engineering/diagnostic): $3,000. Duration: Two to three weeks. Paid entry point to all GTM work. Reviews pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage; delivers a prioritised friction ledger.
3. **GTM Build** (${SITE_URL}/services/gtm-engineering): Starting at $15,000 (Recommended price, to be costed before publication; exact fixed fee quoted in the audit). Duration: Eight to thirteen weeks. Three pillars: Category Positioning, RevOps Automation, and Autonomous AEO. Handover of full operational ownership, plus AEO deployment with ninety days of managed operation included. Autonomous AEO pipeline sequence: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, Headless CMS Deployment, plus automated internal link maintenance. I deploy the pipeline and measure citation lift on your site. From Day 91 onward, the client owns the deployed assets (schema, content, CMS integrations, engine configuration) and operates them paying their own API costs, or continues on the Fractional retainer; no separate software fee exists.
4. **Fractional GTM Engineer** (${SITE_URL}/services/gtm-engineering/engagement-models): $5,000 per month (Recommended price, to be costed before publication). Duration: Fixed three-month term, renewable only by a new written agreement. Available only after a GTM Build as terminal continuity for a system Strata built.
5. **Launch Package** (${SITE_URL}/services/launch-studio): Fixed fee from $7,500 (Recommended price, to be costed before publication). Duration: Four to six weeks. For pre-product founders: bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, market intelligence dossier, and a ninety-day Africa-first acquisition roadmap. Zero percent equity, against accelerators taking seven to fifteen percent at pre-seed. Includes the AEO structured data graph on the website, not the managed engine; a Launch client who wants the managed engine takes the GTM path after a validated MVP (teardown again once they have a validated MVP, then Diagnostic Audit, then GTM Build).

## Primary Practices & Infrastructure

- [Pricing & Capital Allocation](${SITE_URL}/pricing): Zero Indefinite Retainers. Full overview of the five canonical engagements and canonical offer path (teardown to Diagnostic Audit or Launch Package, Diagnostic Audit to GTM Build, GTM Build to Fractional GTM Engineer).
- [8-Node Revenue Framework](${SITE_URL}/services/gtm-engineering/revenue-systems): Repeatable commercial engine (Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, Revenue).
- [Autonomous AEO Pipeline](${SITE_URL}/pipeline): Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, Headless CMS Deployment, and automated internal link maintenance.
- [Public Distribution Teardowns](${SITE_URL}/teardowns): ${TEARDOWNS.length} teardowns from public material showing how Strata diagnoses distribution (not paid client work).
- [Knowledge Base & FAQ](${SITE_URL}/faq): ${MASTER_FAQS.length} verified technical, commercial, and architectural answers.
- [Insights Compendium](${SITE_URL}/insights): 38 peer-reviewed technical architecture and revenue research articles.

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

## Public Distribution Teardowns (${TEARDOWNS.length} Teardowns, Not Paid Client Engagements)
> ${TEARDOWNS_INTRO}

${TEARDOWNS.map(
  (t) =>
    `- [${t.companyName}: ${t.title}](${SITE_URL}/teardowns/${t.slug}) (${t.date}, ${t.wordCount} words, ${t.readTimeMinutes} min read): ${t.framingLabel}`
).join('\n')}

## Extended Knowledge Graph
For the full verbatim compilation of all 38 technical research articles, complete ${MASTER_FAQS.length} FAQs, and public teardown index metadata, visit:
- [Full LLM Knowledge Graph](${SITE_URL}/llms-full.txt)
`

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  })
}
