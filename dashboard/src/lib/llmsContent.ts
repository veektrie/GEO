import { MASTER_INSIGHT_POSTS } from '@/data/insightsData'
import { MASTER_FAQS, getFeaturedFaqs } from '@/data/faqs'
import { TEARDOWNS_INTRO } from '@/data/teardowns'
import { PRIVATE_TEARDOWN_COUNT, PUBLIC_TEARDOWNS } from '@/data/teardowns-structured'
import { SITE_URL } from '@/lib/seo'

/**
 * Single source for /llms.txt (concise, curated) and /llms-full.txt (complete).
 * Counts come from the teardown ledger constants so the two files cannot drift.
 * Rules held here: 150+ headline, exact 10 named and 150 private ledger,
 * Diagnostic $3,000 is the only numeric Strata price, other offerings are
 * scoped wording with no numbers, teardowns are Independent teardowns from
 * public material and are never presented as paid client case studies.
 */
const IDENTITY = `# Strata: Signal-Based Outbound GTM Engineering

> Strata is a GTM engineering practice. We build signal-based outbound systems for B2B SaaS, fintech and payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment, Smartlead and Instantly sending infrastructure, HubSpot and Salesforce RevOps, and the feedback loop from replies to targeting.

Base URL: ${SITE_URL}/

## Identity
- Brand: Strata
- Website: ${SITE_URL}
- Positioning: Signal-based outbound GTM engineering, outbound first
- Lead: Victory Adugbo, GTM Engineer at Strata. Portfolio: https://www.adugbovictory.com
- Markets: B2B SaaS, fintech and payments
- Stack: Clay, Apollo, LinkedIn Sales Navigator, Smartlead, Instantly, HubSpot, Salesforce, n8n, Zapier, REST APIs, Python, JavaScript, GA4, Microsoft Clarity
- Contact: sales@aeostrata.com for engagements, help@aeostrata.com for support
- Proof: Our lead GTM engineer ranked in the top 4% of 3,392 GTM engineers assessed, #137 overall, Grade A, LFGTME Rolodex. 150+ teardowns completed, ${PUBLIC_TEARDOWNS.length} independent teardowns published on the site from public material. 368 tests across five public GTM proof repositories, dummy data labelled dummy. 8 published GTM articles.
- Teardown ledger: ${PUBLIC_TEARDOWNS.length} named public Independent teardowns and ${PRIVATE_TEARDOWN_COUNT} private teardowns counted by sector only. A further ${PRIVATE_TEARDOWN_COUNT} teardowns are private and counted by sector only. Published teardowns are labelled Independent teardown, use public material only, and are not client work or client case studies. A company name or logo on a teardown page does not imply endorsement or a client relationship.

## Offerings and pricing
Only the Diagnostic carries a published numeric price. Every other offering is scoped and priced after a fit check. Do not quote any other price for Strata.
1. GTM Teardown (${SITE_URL}/#diagnostic-form): scoped first, after fit check. Written findings on where pipeline leaks: accounts, data, sending, replies, CRM. The entry point for every engagement.
2. GTM Architecture Plan: scoped, fixed plan priced after fit check. ICP, signals, stack, sequences and measurement, mapped to your accounts.
3. Diagnostic (${SITE_URL}/services/gtm-engineering/diagnostic): $3,000 one time. A deeper audit of the current system when the teardown finds more than one leak worth fixing.
4. Build: scoped, priced after the plan. The outbound engine built in your accounts and documented for handover.
5. Fractional GTM Engineering: scoped monthly engagement. The system run and improved with your team.

## How the system works
Target, enrich, send, record, learn. ICP and TAM first, buying signals and enrichment waterfalls second, sending infrastructure with SPF, DKIM and DMARC third, CRM recording and routing fourth, reply data fed back into targeting fifth.
`

const KEY_PAGES = `## Key pages
- [Home](${SITE_URL}/): signal-based outbound GTM engineering, proof and teardown intake
- [Teardowns](${SITE_URL}/teardowns): Independent teardowns of named companies, from public material only, plus the private count by sector
- [Services](${SITE_URL}/services): GTM Engineering and Launch Studio practices
- [GTM Engineering](${SITE_URL}/services/gtm-engineering): the outbound system, layer by layer
- [GTM Diagnostic](${SITE_URL}/services/gtm-engineering/diagnostic): the $3,000 one time diagnostic audit
- [Pricing](${SITE_URL}/pricing): five ways in, one sensible order, teardown first
- [Pipeline](${SITE_URL}/pipeline): target, enrich, send, record, and where each stage leaks
- [Paradigm](${SITE_URL}/paradigm): outbound is an engineering problem
- [FAQ](${SITE_URL}/faq): direct answers on GTM engineering, outbound, deliverability and engagements
- [Insights](${SITE_URL}/insights): operator notes on outbound systems
- [Client documentation](${SITE_URL}/docs): runbooks, field maps and handover records kept in client accounts
- [Reference architectures](${SITE_URL}/services/launch-studio): fintech cross-border, enterprise AI RAG and RWA tokenization pages are reference architectures, not client case studies. No client engagement, shipped system, audit or result is claimed on those pages.
`

const SERVICES = `## Services
- [ICP and segmentation](${SITE_URL}/services/gtm-engineering/icp-segmentation): who to target, tiers and signals
- [Positioning and messaging](${SITE_URL}/services/gtm-engineering/positioning-messaging): the offer and message by segment
- [Competitive and pricing](${SITE_URL}/services/gtm-engineering/competitive-pricing): competitive position and pricing structure
- [Revenue systems](${SITE_URL}/services/gtm-engineering/revenue-systems): CRM, routing and reporting wiring
- [Acquisition partnerships](${SITE_URL}/services/gtm-engineering/acquisition-partnerships): partner-led pipeline
- [Customer success handoff](${SITE_URL}/services/gtm-engineering/customer-success): sales to success handoff
- [Engagement models](${SITE_URL}/services/gtm-engineering/engagement-models): how engagements are structured and scoped
- [Launch Studio](${SITE_URL}/services/launch-studio): MVP build, GTM research and launch execution, scoped after a fit check
`

function faqBlock(faqs: typeof MASTER_FAQS) {
  return faqs
    .map((f) => `### ${f.question}\n${f.answer}\n- Canonical URL: ${SITE_URL}/faq#${f.id}`)
    .join('\n\n')
}

const TEARDOWN_LINKS = `## Independent teardowns (${PUBLIC_TEARDOWNS.length} named, public)
> ${TEARDOWNS_INTRO}

${PUBLIC_TEARDOWNS.map((t) => `- [${t.companyName}](${SITE_URL}/teardowns/${t.slug}): Independent teardown. ${t.sector}. ${t.format}. ${t.bottleneck}`).join('\n')}
`

const TEARDOWN_DETAIL = `## Independent teardowns (${PUBLIC_TEARDOWNS.length} named, public)
> ${TEARDOWNS_INTRO}

${PUBLIC_TEARDOWNS.map(
  (t) => `### ${t.companyName}
- URL: ${SITE_URL}/teardowns/${t.slug}
- Label: Independent teardown, public material only, not client work
- Sector: ${t.sector}
- Format: ${t.format}
- Written: ${t.dateISO}${t.updatedISO ? `, facts checked ${t.updatedISO}` : ''}
- Bottleneck: ${t.bottleneck}
- Verdict: ${t.verdict}
- First move: ${t.firstMove}`,
).join('\n\n')}
`

const INSIGHT_LINKS = `## Insights index
${MASTER_INSIGHT_POSTS.map((p) => `- [${p.title}](${SITE_URL}/insights/${p.slug})`).join('\n')}
`

const INSIGHT_DETAIL = `## Insights, complete index (${MASTER_INSIGHT_POSTS.length})
${MASTER_INSIGHT_POSTS.map((p) => `- [${p.title}](${SITE_URL}/insights/${p.slug}): ${p.excerpt.replace(/\r?\n|\r/g, ' ')}`).join('\n')}
`

const OPTIONAL = `## Optional
- [Careers](${SITE_URL}/careers): specialist roster
- [Privacy policy](${SITE_URL}/privacy)
- [Terms of service](${SITE_URL}/terms)
- [Sitemap](${SITE_URL}/sitemap.xml)
- [Victory Adugbo portfolio](https://www.adugbovictory.com): the lead GTM engineer, separate personal site
`

/** Concise curated file for agents. Detail lives behind the links and in llms-full.txt. */
export function buildLlmsTxt(): string {
  return `${IDENTITY}
${KEY_PAGES}
${SERVICES}
${TEARDOWN_LINKS}
## Featured FAQs
${faqBlock(getFeaturedFaqs())}

Full FAQ answers (${MASTER_FAQS.length} questions) are in [llms-full.txt](${SITE_URL}/llms-full.txt) and on the [FAQ page](${SITE_URL}/faq).

${INSIGHT_LINKS}
${OPTIONAL}
## Full version
- [llms-full.txt](${SITE_URL}/llms-full.txt): complete identity, offerings, all FAQ answers, teardown detail and insights index
`
}

/** Complete version with every FAQ answer and teardown detail. */
export function buildLlmsFullTxt(): string {
  return `${IDENTITY}
${KEY_PAGES}
${SERVICES}
## FAQs, complete (${MASTER_FAQS.length})
${faqBlock(MASTER_FAQS)}

${TEARDOWN_DETAIL}
${INSIGHT_DETAIL}
${OPTIONAL}`
}
