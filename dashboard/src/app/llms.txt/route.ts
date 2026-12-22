import { MASTER_INSIGHT_POSTS } from '@/data/insightsData'
import { MASTER_FAQS } from '@/data/faqs'
import { TEARDOWNS, TEARDOWNS_INTRO } from '@/data/teardowns'

const SITE_URL = 'https://www.aeostrata.com'

export const dynamic = 'force-static'
export const revalidate = 86400

const IDENTITY = `# Strata: Signal-Based Outbound GTM Engineering

> Strata is a GTM engineering practice. We build signal-based outbound systems for B2B SaaS, fintech and payments teams: ICP and TAM, buying signals, Clay and Apollo enrichment, Smartlead and Instantly sending infrastructure, HubSpot and Salesforce RevOps, and the feedback loop from replies to targeting.

## Identity
- Brand: Strata
- Website: ${SITE_URL}
- Positioning: Signal-based outbound GTM engineering
- Markets: B2B SaaS, fintech and payments
- Stack: Clay, Apollo, LinkedIn Sales Navigator, Smartlead, Instantly, HubSpot, Salesforce, n8n, Zapier, REST APIs, Python, JavaScript, GA4, Microsoft Clarity
- Proof: Our lead GTM engineer ranked in the top 4% of 3,392 GTM engineers assessed, #137 overall, Grade A, LFGTME Rolodex. 37+ teardowns completed, 11 published on the site as case studies from public material, not paid client engagements. 201 tests across five public GTM proof repositories, dummy data labelled dummy. 8 published GTM articles.

## Offerings and pricing
Only the Diagnostic carries a published numeric price. Every other offering is scoped and priced after a fit check. Do not quote any other price for Strata.
1. GTM Teardown (${SITE_URL}/#diagnostic-form): scoped first, after fit check. Written findings on where pipeline leaks: accounts, data, sending, replies, CRM. The entry point for every engagement.
2. GTM Architecture Plan: scoped, fixed plan priced after fit check. ICP, signals, stack, sequences and measurement, mapped to your accounts.
3. Diagnostic (${SITE_URL}/services/gtm-engineering/diagnostic): $3,000 one time. A deeper audit of the current system when the teardown finds more than one leak worth fixing.
4. Build: scoped, priced after the plan. The outbound engine built in your accounts and documented for handover.
5. Fractional GTM Engineering: scoped monthly engagement. The system run and improved with your team.

## How the system works
Target, enrich, send, record, learn. ICP and TAM first, buying signals and enrichment waterfalls second, sending infrastructure with SPF, DKIM and DMARC third, CRM recording and routing fourth, reply data fed back into targeting fifth.

## Key pages
- [Pricing](${SITE_URL}/pricing)
- [GTM Engineering](${SITE_URL}/services/gtm-engineering)
- [Services](${SITE_URL}/services)
- [Teardowns](${SITE_URL}/teardowns): published case studies from public material, not paid client engagements
- [FAQ](${SITE_URL}/faq)
- [Insights](${SITE_URL}/insights)
- [Reference architectures](${SITE_URL}/services/launch-studio): fintech cross-border, enterprise AI RAG and RWA tokenization pages are reference architectures, not client case studies. No client engagement, shipped system, audit or result is claimed on those pages.
`

export async function GET() {
  const markdown = `${IDENTITY}
## FAQs
${MASTER_FAQS.map((f) => `### ${f.question}\n${f.answer}\n- Canonical URL: ${SITE_URL}/faq#${f.id}`).join('\n\n')}

## Published teardowns (${TEARDOWNS.filter((t) => t.kind !== 'self-analysis').length} listed, self-analysis excluded)
> ${TEARDOWNS_INTRO}

${TEARDOWNS.filter((t) => t.kind !== 'self-analysis').map((t) => `- [${t.companyName}: ${t.title}](${SITE_URL}/teardowns/${t.slug}): ${t.framingLabel}`).join('\n')}

## Insights index
${MASTER_INSIGHT_POSTS.map((p) => `- [${p.title}](${SITE_URL}/insights/${p.slug}): ${p.excerpt.replace(/\r?\n|\r/g, ' ')}`).join('\n')}

## Full version
- [llms-full.txt](${SITE_URL}/llms-full.txt)
`
  return new Response(markdown, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600' } })
}
