import { TEARDOWNS, type TeardownEntry } from '@/data/teardowns'

/*
 * Structured fields for the teardowns library.
 *
 * Server only: this module imports the full teardown bodies. Client components
 * may import its types, never its values.
 *
 * Rules: sourced fields only. leakRail, scorecard and roadmap stay absent where
 * the source teardown has none. Conflicts in the public record are named, not
 * settled. No prices, no prepared-for names, no client relationship implied.
 */

export type TeardownCategory = 'payments' | 'ai' | 'gtm' | 'other'
export type DiagramType = 'rail' | 'bars' | 'grid' | 'funnel'
export type ScoreRating = 'Green' | 'Amber' | 'Red'

export interface TeardownLogo {
  src: string
  /** Rendered size in px. Always the source aspect ratio, never cropped. */
  width: number
  height: number
  /** Official mark is an icon without the name, so set the name beside it. */
  iconOnly?: boolean
}

export interface LeakStep {
  title: string
  text: string
  leak?: boolean
}

export interface ScoreRow {
  workstream: string
  rating: ScoreRating
  evidence: string
}

export interface RoadmapMove {
  title: string
  firstStep: string
  followOn: string
}

export interface StructuredTeardown {
  sector: string
  category: TeardownCategory
  /** Short diagnosis for cards and the verdict slab. */
  headline: string
  bottleneck: string
  verdict: string
  firstMove: string
  evidenceWorking: string[]
  evidenceLeaking: string[]
  /** Where the public record disagrees. Named, never settled. */
  conflicts: string[]
  dateISO: string
  /** Facts-checked date. Null where the source gives none. */
  updatedISO: string | null
  logo: TeardownLogo
  diagram: DiagramType
  featured: boolean
  facts?: { value: string; label: string }[]
  leakRail?: LeakStep[]
  scorecard?: ScoreRow[]
  roadmap?: RoadmapMove[]
}

export const TEARDOWN_LABEL = 'Independent teardown'
export const PRIVATE_TEARDOWN_LABEL = 'Private teardown, redacted'

/**
 * Private ledger total. Only the redacted entries below open as pages.
 * Recount 2 Jan 2027: 65 through 30 Dec 2026 plus 7 sent 31 Dec plus 39 delivered 1 Jan plus 39 delivered 2 Jan, hard bounces excluded.
 * Headline claim is 150+, the private total with a plus sign, matching the exact private ledger floor.
 */
export const PRIVATE_TEARDOWN_COUNT = 150

const STRUCTURED: Record<string, StructuredTeardown> = {
  heatmap: {
    sector: 'E-commerce analytics',
    category: 'ai',
    headline: 'Sharp wedge. Pipeline and retention to prove.',
    bottleneck:
      'Sharp revenue-per-element wedge. The work is predictable pipeline and retention against no-cost or low-floor alternatives.',
    verdict:
      'Clicks do not equal cash, and the scan proves it before any sales call. The work now is turning that sharp thesis into predictable pipeline and retention. Trial follow-up decides who converts and who churns silently.',
    firstMove:
      'Confirm pricing, trial length, leadership details and security position, then align them across the website, G2 and press mentions.',
    evidenceWorking: [
      'One idea everywhere: revenue per element, in every section.',
      'Concrete proof mechanics: live numbers and a specific promise of 15 minutes to first findings.',
      'The scan as lead magnet: store-specific findings before a call. Clear ICP pocket, 32 certified agencies.',
    ],
    evidenceLeaking: [
      'Mid-market basics missing: no pricing on the homepage, no visible team page, no security or SOC 2 mention found.',
      'Case studies show percentage lifts without showing how the lift was measured or isolated.',
      'Only Klaviyo and Attentive are live. HubSpot, Gorgias and others are listed as coming soon.',
    ],
    conflicts: [
      'Pricing: the pricing page, G2 and the July 2025 press release do not agree.',
      'Trial length: 14 days in one place, 30 days in another.',
      'Company profile: founding date, headquarters and leadership details differ across public sources.',
    ],
    dateISO: '2026-11-30',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/heatmap.svg', width: 40, height: 40, iconOnly: true },
    diagram: 'rail',
    featured: true,
    facts: [
      { value: '1', label: 'wedge: revenue per element' },
      { value: '15 min', label: 'to first findings, public promise' },
    ],
    leakRail: [
      { title: 'Scan proves value', text: 'Store-specific findings, before a call.' },
      { title: 'Trial promises speed', text: '15 minutes to first findings.' },
      {
        title: 'Signals go nowhere',
        text: 'Only Klaviyo and Attentive live. No CRM routing visible.',
        leak: true,
      },
      { title: 'Trials stall quietly', text: 'No follow-up play in the public flow.' },
      {
        title: 'Retention carries risk',
        text: 'Trial length conflicts in public: 14 vs 30 days. Named, not settled.',
      },
    ],
    scorecard: [
      {
        workstream: 'Positioning and lead magnet',
        rating: 'Green',
        evidence: 'One clear idea, repeated. The scan is a genuine lead magnet.',
      },
      {
        workstream: 'Public story and trust',
        rating: 'Red',
        evidence: 'Pricing, trial length and leadership details conflict across sources.',
      },
      {
        workstream: 'Proof and content',
        rating: 'Amber',
        evidence: 'Headline percentages without methodology. Blog leans on comparison posts.',
      },
      {
        workstream: 'Pricing and packaging',
        rating: 'Amber',
        evidence: 'Revenue caps give an expansion lever. MCP and API sit behind the top tier.',
      },
      {
        workstream: 'Integrations and CRM',
        rating: 'Red',
        evidence: 'Two live integrations. A/B testing relies on external tools.',
      },
      {
        workstream: 'Activation',
        rating: 'Amber',
        evidence: 'Strong scan and 15-minute promise, no CRM routing or trial nudges visible.',
      },
      {
        workstream: 'Outbound and retention',
        rating: 'Amber',
        evidence: 'Clear ICP pocket and 32 certified agencies, ready to be systematised.',
      },
    ],
    roadmap: [
      {
        title: 'Clean the public story',
        firstStep:
          'Confirm pricing, trial length, leadership and security position. Align the website, G2 and press mentions.',
        followOn: 'Add methodology to case studies. Widen the blog past comparison posts.',
      },
      {
        title: 'Wire signals to CRM',
        firstStep:
          'Own the HubSpot spec, define a healthy 48-hour trial, and rescue a trial that goes quiet for 3 days.',
        followOn: 'Run outbound to scanned stores that never started a trial. Add a churn health score.',
      },
      {
        title: 'Systematise the assets',
        firstStep:
          'Launch a first 50-store, scan-led outbound cohort. Score the 32 agency partners in the same pass.',
        followOn: 'Extend to the lookalike universe. Turn findings into a ranked test backlog.',
      },
    ],
  },
  'act101-ai': {
    sector: 'AI code quality infrastructure',
    category: 'ai',
    headline: 'Strong product. Distribution is the problem.',
    bottleneck: 'Strong product, distribution problem: enough of the right teams need to see it.',
    verdict:
      'The merge gate is the feature the go-to-market should be built around. The setup exists and the price structure is fair. Reach is missing, and nothing fires when a user gets value.',
    firstMove:
      'Make the act101 online scan the first thing a visitor is offered on the homepage, with a live example of a pull request comment and a Health Score.',
    evidenceWorking: [
      'Sharp positioning: "agentic debt" names the category, and the site says plainly who the product is not for.',
      'Measured proof: roughly 88 percent token savings on query operations, with method and raw numbers shown.',
      'A strong wedge: a GitHub-native health scanner that lands inside the pull request.',
    ],
    evidenceLeaking: [
      'Reach is thin: 10 GitHub stars, 2 watchers and 1 fork after 13 directory launches, as checked in December 2026.',
      'No social proof on the homepage, for a merge gate that is a trust decision.',
      'One page serves every buyer, and the GitHub Marketplace app is still listed as coming soon.',
    ],
    conflicts: [
      'Analyzer and token figures: the GitHub README says 33 analyzers and roughly 85 percent, the homepage says 42 and about 88 percent.',
      'Which tier opens the merge gate is an open question from the public pages.',
    ],
    dateISO: '2026-12-03',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/act101.svg', width: 72, height: 72 },
    diagram: 'bars',
    featured: true,
    roadmap: [
      {
        title: 'Make the scan the front door',
        firstStep:
          'Offer the scan first on the homepage, with a live pull request comment and Health Score example.',
        followOn: 'Ship the GitHub Marketplace app, even in a narrow form.',
      },
      {
        title: 'Build the eng-leader page',
        firstStep:
          'Write for the buyer who decides for a team: the gate in CI, rollout, first month and risk case.',
        followOn: 'Add one before-and-after proof asset from a real repository.',
      },
      {
        title: 'Run narrow, named outreach',
        firstStep:
          'List 50 teams visibly running agents in CI. Send each one its own score and a one-line invitation.',
        followOn: 'Once 10 teams run the gate, publish the before and after as the proof asset.',
      },
    ],
  },
  edemics: {
    sector: 'School management software, Nigeria',
    category: 'other',
    headline: 'Story sells itself. Almost no findable presence beyond schools.',
    bottleneck: 'Product story sells itself. Outside existing schools it has almost no findable presence.',
    verdict:
      'The parent timeline, the one-payment flow and the one-record architecture each land on a different person in the buying decision. What is missing is the evidence a buyer checks before the demo, and one number they can compare.',
    firstMove:
      'Publish a starting price anchor on the Basic plan card, per student per term, and keep the custom quote for the higher tiers.',
    evidenceWorking: [
      'Three buyer stories that need no sales call: parent timeline, one payment, one record.',
      "Demo-led conversion in the right shape: 30 minutes on the school's own fee structure and class list.",
      'Tiers map to school size, with a size selector on the homepage.',
    ],
    evidenceLeaking: [
      'No published price, while competitors publish per-student figures.',
      'No proof asset with a number. The success story section still carried placeholder wording when read.',
      'No low-friction entry, and no social, app store, press or directory presence found in search on 3 December 2026.',
    ],
    conflicts: [
      'About page stats rendered as 0 when read, beside a claim of 5,000-plus users. Treated as unverified, not a real zero.',
      'Whether a demo form submission actually books was not tested.',
      'Mobile apps are promised on one tier, but no app store listing was found. They may be published under a school name.',
    ],
    dateISO: '2026-12-03',
    updatedISO: null,
    logo: { src: '/teardowns/logos/edemics.svg', width: 128, height: 37 },
    diagram: 'grid',
    featured: true,
    roadmap: [
      {
        title: 'Publish a price anchor',
        firstStep: 'Put a starting figure or a typical range on the Basic card. Keep custom quotes above it.',
        followOn: 'Repeat the anchor on the homepage, the demo confirmation and the WhatsApp reply.',
      },
      {
        title: 'Ship one proof asset',
        firstStep:
          'Pick one named school. Record admission time, fee collection share and reconciliation hours, before and after.',
        followOn: 'Turn the same three numbers into the demo script.',
      },
      {
        title: 'Run narrow, named outreach',
        firstStep:
          'Verify 50 Lagos private schools with 300 to 800 students. Send the parent timeline in 60 seconds and offer a 7-day pilot.',
        followOn: 'Track contacted, started and converted weekly. Ask each pilot for one introduction.',
      },
    ],
  },
  moniepoint: {
    sector: 'Nigerian SME banking',
    category: 'payments',
    headline: 'Instant account first. KYC ladder decides the rest.',
    bottleneck: 'Instant account number first, with a five-level KYC ladder deciding what the account can do.',
    verdict:
      'Moniepoint chose activation over completeness, the right call when plenty of businesses start unregistered. The risk is the restriction moment: a merchant restricted mid-sale blames the bank, not the regulator. The fight is not at signup, it is at the first limit.',
    firstMove:
      'Reorder the page and FAQ so the instant account number and under-10-minute signup come first, with the document list collapsed under what you will need later.',
    evidenceWorking: [
      'Value before paperwork: an account number appears before a utility bill is asked for.',
      'Resume where you stopped, so a dropped signup is not a lost signup.',
      'In-app business registration turns a compliance wall into a product, and opens the top KYC levels.',
    ],
    evidenceLeaking: [
      'The FAQ front-loads the whole document list before any value is seen.',
      'No published fee page: the account page says no hidden charges, but lists none.',
      'Thin proof for the scale claimed: one homepage testimonial, with no business name.',
    ],
    conflicts: [
      'KYC ladder: the blog lays out five levels, while help centre articles describe Level 2 and Level 3 as if they were the whole story.',
      'Limits per level could not be read from the public page, so none are quoted.',
    ],
    dateISO: '2026-10-26',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/moniepoint.svg', width: 146, height: 48 },
    diagram: 'funnel',
    featured: false,
  },
  clay: {
    sector: 'GTM data and workflow platform',
    category: 'gtm',
    headline: 'Sell one workflow. The product is a toolbox.',
    bottleneck:
      'Sell one workflow when the product is a toolbox: first enriched table before the blank canvas scares users off.',
    verdict:
      'Clay picked depth and let education carry onboarding, right for GTM engineers. The cost lands on the non-technical buyer approving spend. The job now is making usage pricing predictable.',
    firstMove:
      'Load one role-matched template as the first workbook at signup: outbound for SDRs, CRM cleanup for RevOps, a hiring list for recruiters.',
    evidenceWorking: [
      'One onboarding framework, with every advanced feature framed as a layer on the same four steps.',
      'Waterfalls sit on the no-cost plan, and credits are charged only for data found.',
      'Named customers with numbers on the homepage, plus 70-plus workflow templates as a starting point.',
    ],
    evidenceLeaking: [
      'Pricing runs on two currencies, actions and data credits, plus fixed and variable AI pricing.',
      'Card and FAQ price figures disagreed when read, and the page never explained why.',
      'Sequencer inclusion on the no-cost plan and the provider count disagreed across pages.',
    ],
    conflicts: [
      'Plan prices and credits: the card and the FAQ showed different figures for the same plan. The gap looks like monthly versus annual billing, but the page did not say so.',
      'Provider count: 150-plus in some places, 200-plus on the homepage. Trial credits also differ between pages.',
    ],
    dateISO: '2026-10-27',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/clay.svg', width: 121, height: 38 },
    diagram: 'grid',
    featured: false,
  },
  paystack: {
    sector: 'Payments, Nigeria and Africa',
    category: 'payments',
    headline: 'Test mode first. Compliance second.',
    bottleneck: 'Test mode first, compliance second: keep the build moving while KYC catches up.',
    verdict:
      'Paystack bets the build pulls the merchant through compliance. Right bet: sunk effort is a strong retention tool. The cost is the gap between integrated and live, and that is where activation revenue is won or lost.',
    firstMove:
      'Add inline name matching across ID, BVN and payout account, so a mismatch blocks saving and names the field.',
    evidenceWorking: [
      'Test mode decouples engineering from compliance, so the integration is finished when approval lands.',
      'Unregistered sellers can start and upgrade later, and the full fee table is published.',
      'Named proof: logos, 200-plus testimonials and case studies, plus no-code routes.',
    ],
    evidenceLeaking: [
      'Name-match and SCUML traps surface late, after the merchant has already submitted.',
      'Test-mode pages and invoices do not carry into live mode, so the merchant rebuilds them.',
      'One checklist goes to one account, while developer and owner are often different people.',
    ],
    conflicts: [
      'Success rate: the homepage claims the highest in the market with no number beside it, so none is cited.',
      'Speed: a 30-minute promise sits beside a review time of up to 48 hours.',
      'Business count: the homepage figure and a third-party report differ.',
    ],
    dateISO: '2026-10-28',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/paystack.svg', width: 134, height: 25 },
    diagram: 'rail',
    featured: false,
  },
  glean: {
    sector: 'Enterprise AI search and agents',
    category: 'ai',
    headline: 'The demo sells predictability, not search.',
    bottleneck: 'The demo page sells predictability, not search: permission safety and forecastable AI spend.',
    verdict:
      'An enterprise AI buyer fears data reaching the wrong people, and model spend nobody can forecast. Glean answers the first with permission-aware access, and the second only in part. When cost is the objection, show the bill before the demo.',
    firstMove:
      'Ship a spend estimator before the demo form that returns a monthly credit range from the percentiles already in the rate card.',
    evidenceWorking: [
      'Permission-aware access sits next to the cost line, backed by SOC 2 Type II, ISO 27001, HIPAA and GDPR badges.',
      'Seats plus pooled credits, with search unlimited and admins able to switch premium models off.',
      'An unusually open rate card, with 50th and 90th percentiles per task.',
    ],
    evidenceLeaking: [
      'The rate card is transparent in credits and opaque in dollars. No pricing page, no trial found.',
      'The spread is wide: a standard agent run is about 7 credits at the median and about 114 at the 90th percentile.',
      'Only one door in. Every call to action is Get a demo.',
    ],
    conflicts: [
      'Headline statistics on hours saved, adoption and searches had no methodology on the page.',
      'Dollar prices for seats and credits, and the demo form fields, could not be verified.',
    ],
    dateISO: '2026-10-29',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/glean.svg', width: 119, height: 48 },
    diagram: 'bars',
    featured: false,
  },
  wise: {
    sector: 'International money account',
    category: 'payments',
    headline: 'KYC at the till, not the door.',
    bottleneck: 'KYC at the till, not the door: set up the transfer before verification.',
    verdict:
      'Most fintechs put KYC at the door. Wise lets you set up the transfer first, and a first bank payment can verify the sender. The fix is not less KYC. It is telling people earlier, in plain numbers, what a transfer will need and how long it will take.',
    firstMove:
      'Put the KYC forecast on the quote: ID only, ID plus proof of address, or ID plus source of funds, with one time estimate.',
    evidenceWorking: [
      'KYC is triggered by risk, not by signup, so small senders barely feel it.',
      'Payment as verification removes a step when names match.',
      'Plain pricing: one visible fee shown before payment, with the quote as the lead magnet.',
    ],
    evidenceLeaking: [
      'Timing ranges are wide: 10 minutes to a day, 1 to 2 working days, about 2 working days for large transfers.',
      'Homepage proof is aggregate, with no named customer logos or case studies found.',
      'Nigerian naira is listed as a currency you can only send money to, not from.',
    ],
    conflicts: [
      'Customer and volume figures come from different dates and different bases, so they are not merged.',
      'No live transfer or signup was tested. Actual review time was not verified.',
    ],
    dateISO: '2026-10-30',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/wise.svg', width: 44, height: 44, iconOnly: true },
    diagram: 'funnel',
    featured: false,
  },
  'smile-id': {
    sector: 'Identity verification, African markets',
    category: 'payments',
    headline: 'A sandbox that refuses real data is the pitch.',
    bottleneck:
      'A sandbox wall that refuses real data is the reliability pitch to engineers and compliance teams.',
    verdict:
      'Test identities return fixed outcomes, real data is refused in testing, and test identities are refused in production. That wins the engineer and answers the compliance team at once. The path to production needs to be just as clear.',
    firstMove:
      'Publish one production-readiness checklist: what is checked before production is enabled, plus a stated review window.',
    evidenceWorking: [
      'Deterministic sandbox outcomes let an engineer rehearse the whole matrix without real personal data.',
      'The ID availability check can be rehearsed online, interrupted, offline and with no data.',
      'Docs as lead magnet: markdown pages, an llms.txt index and an MCP server for agents.',
    ],
    evidenceLeaking: [
      'Production access gets one line: enable it through the dashboard. No criteria or timelines found.',
      'No published pricing, so modelling unit cost per country means a sales call.',
      'Proof thins out fast: one named case study could be verified.',
    ],
    conflicts: [
      'Case study figures are one customer’s reported results, not a general promise.',
      'The identity check count is a company claim, and is not independently verified.',
    ],
    dateISO: '2026-10-31',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/smile-id.svg', width: 150, height: 44 },
    diagram: 'grid',
    featured: false,
  },
  apollo: {
    sector: 'Sales intelligence and outbound',
    category: 'gtm',
    headline: 'One integration line does the upgrade work.',
    bottleneck: 'The Gmail-only integration line on the no-cost plan does the upgrade work.',
    verdict:
      'Apollo grows its no-cost base and monetises sending, credits and seats. The friction sits in mixed teams, agencies, and a first session that asks for setup before value. Keep every lever and move the value moment earlier.',
    firstMove:
      'Reorder the Day 1 checklist so a filtered ICP search ending in a saved list of 25 prospects comes first.',
    evidenceWorking: [
      'Trial fallback drops a team to the no-cost plan instead of locking it out, so lists are kept.',
      'Deliverability guidance comes before the first send.',
      'Gmail only on the no-cost plan is a clean wedge, and the Chrome extension works inside LinkedIn and Salesforce.',
    ],
    evidenceLeaking: [
      'Day one is setup before value: mailbox, signature, dialer and extension come before a first search.',
      'No-cost credits run out fast: 75 a month buys 75 emails or about 9 phone numbers.',
      'One plan per account means buying for the heaviest user, and agencies may miss the internal-use-only rule.',
    ],
    conflicts: [
      'Organization plan: a listed price in some reads, custom priced through sales in another.',
      'Database total: three different contact counts appear across Apollo’s own pages.',
      'The logged-in onboarding checklist could not be verified.',
    ],
    dateISO: '2026-11-01',
    updatedISO: '2026-12-05',
    logo: { src: '/teardowns/logos/apollo.svg', width: 129, height: 34 },
    diagram: 'bars',
    featured: false,
  },
}

export type PublicTeardown = TeardownEntry & StructuredTeardown & { format: 'Full-length' | 'Short' }

/** The named, public teardowns in display order. The self-analysis is not one of them. */
export const PUBLIC_TEARDOWNS: PublicTeardown[] = Object.entries(STRUCTURED).map(([slug, fields]) => {
  const entry = TEARDOWNS.find((item) => item.slug === slug)
  if (!entry || entry.kind === 'self-analysis') {
    throw new Error(`Structured teardown "${slug}" has no public entry in teardowns.ts`)
  }
  return { ...entry, ...fields, format: entry.kind === 'long-form' ? 'Full-length' : 'Short' }
})

for (const item of TEARDOWNS) {
  if (item.kind !== 'self-analysis' && !STRUCTURED[item.slug]) {
    throw new Error(`Teardown "${item.slug}" is missing structured fields`)
  }
}

export function getPublicTeardown(slug: string): PublicTeardown | undefined {
  return PUBLIC_TEARDOWNS.find((item) => item.slug === slug)
}

/** Next in order first, then others in the same category. Named teardowns only. */
export function getRelatedTeardowns(slug: string, limit = 3): PublicTeardown[] {
  const index = PUBLIC_TEARDOWNS.findIndex((item) => item.slug === slug)
  if (index === -1) return []
  const following = [...PUBLIC_TEARDOWNS.slice(index + 1), ...PUBLIC_TEARDOWNS.slice(0, index)]
  const [next, ...rest] = following
  const category = PUBLIC_TEARDOWNS[index].category
  return [
    next,
    ...rest.filter((item) => item.category === category),
    ...rest.filter((item) => item.category !== category),
  ].slice(0, limit)
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatTeardownDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${MONTHS[month - 1]} ${year}`
}

/*
 * Private teardowns: approved public copy only. Sector and bottleneck are the
 * only identity. Never add a name, logo, date, metric, place, customer,
 * integration or price here, and never list these in the sitemap or llms files.
 */
export interface PrivateTeardown {
  sectorSlug: string
  sector: string
  bottleneck: string
  evidence: string[]
  firstMove: string
  diagram: DiagramType
}

export const PRIVATE_METHOD_NOTE =
  'Built from public material, from outside the company. The bottleneck is a hypothesis with a counter-reading, and pipeline data would test it.'

export const PRIVATE_TEARDOWNS: PrivateTeardown[] = [
  {
    sectorSlug: 'ai-agent-workspace-platform-1',
    sector: 'AI agent workspace platform',
    bottleneck: 'Platform is clear. Which buyer and job lead the next sale is not.',
    evidence: [
      'Control is the strong story: budgets, approvals, and ownership of what agents produce answer the buyer fear directly.',
      'A self-serve entry offer and high-touch enterprise delivery sit side by side, with no visible ladder between them.',
      'Public praise spans many sectors, but proof a careful buyer can check, with a named result and a baseline, is thin.',
    ],
    firstMove:
      'Keep the platform broad and narrow the first sale to one buyer and one finished job, then publish proof that buyer can verify.',
    diagram: 'funnel',
  },
  {
    sectorSlug: 'ai-inference-infrastructure-1',
    sector: 'AI inference infrastructure',
    bottleneck: 'Volume story is strong. Homepage sells tokens first.',
    evidence: [
      'Unit pricing and a cost calculator are easy for a developer to check.',
      'Self-serve, dedicated, and on-premise paths each ask for a different buyer, yet the homepage leads with the smallest unit of sale.',
      'A high-volume buyer cannot build an internal case from unit price alone, because a named workload result with a baseline is not carrying the page.',
    ],
    firstMove:
      'Split the paths, lead the high-volume path with one workload result and its baseline, and keep unit pricing where developers expect it.',
    diagram: 'rail',
  },
  {
    sectorSlug: 'home-services-performance-pay-1',
    sector: 'Home services performance pay',
    bottleneck: 'Lead with what the owner kept, not only what technicians earned.',
    evidence: [
      'Headline proof is framed as money paid out to technicians, which an owner can read as cost.',
      'Named customer stories do carry the owner side, including ticket and retention style outcomes, but they sit behind the payout volume.',
      'A newer agent offer is early access by waitlist, and who qualifies or what to do while waiting is not clear in public.',
    ],
    firstMove:
      'Put owner return first, with payout cost beside ticket, margin, or retention, and split the waitlist so owners outside the first batch know what to do today.',
    diagram: 'rail',
  },
  {
    sectorSlug: 'lending-infrastructure-1',
    sector: 'Lending infrastructure',
    bottleneck: 'Lending rails are clear. Whether a new partner can qualify itself is not.',
    evidence: [
      'The regulated rails story is clear, covering the lending lifecycle on one platform without the partner building local operations.',
      'Fit is not testable in public: minimum workable volume, partner obligations, and what moves price are not stated.',
      'No named platform proof was found in public for a careful partner to check.',
    ],
    firstMove:
      'Publish a fit block above the contact route, covering whose licence applies, minimum workable volume, and price drivers, with no price list needed.',
    diagram: 'grid',
  },
  {
    sectorSlug: 'stablecoin-payments-1',
    sector: 'Stablecoin payments',
    bottleneck: 'Stablecoins should disappear. Diligence should not.',
    evidence: [
      'The settlement story is simple for the buyer: familiar currency in and out, with stablecoins underneath.',
      'The route in is partnership and enterprise conversation, with commercial terms negotiated rather than published.',
      'A finance buyer cannot finish the diligence check in public: which entity contracts, which licence or partner sits behind a route, and who holds funds on the way.',
    ],
    firstMove:
      'Pick one buyer type and one live route, then publish a one-page diligence brief that buyer can clear alone, while commercial terms stay in conversation.',
    diagram: 'rail',
  },
  {
    sectorSlug: 'pricing-and-billing-infrastructure-1',
    sector: 'Pricing and billing infrastructure',
    bottleneck: 'Which pricing event should trigger the first sales call, before buyers build it themselves.',
    evidence: [
      'Named, published customer proof exists, so the product claim is checkable.',
      'Early sales were founder-led, and the first repeatable sales motion is still being built.',
      'Signal timing is untested: a visible pricing change may land after engineering has already built the workaround, while repeated pricing changes may mark ongoing pain earlier.',
    ],
    firstMove:
      'Date each pricing event against the first call across won, lost, and stalled deals, then give the seller a timing rule, not just an account list.',
    diagram: 'rail',
  },
  {
    sectorSlug: 'hiring-and-recruiting-1',
    sector: 'Hiring and recruiting',
    bottleneck: 'What a client does in the first 30 days that predicts a second role.',
    evidence: [
      'The hybrid split is clear and credible: expert recruiters judge and close, agents handle coordination.',
      'The next constraint may sit after the first hire, not before the first call, because repeat behaviour is where the book grows.',
      'Rival explanations are still open: onboarding quality and recruiter coverage may explain repeat more than how fresh the first role was.',
    ],
    firstMove:
      'Study the existing book first, log first-month actions and onboarding steps, and compare repeat clients with one-role clients before the account playbook hardens.',
    diagram: 'funnel',
  },
  {
    sectorSlug: 'sme-software-connectors-1',
    sector: 'SME software connectors',
    bottleneck: 'Connector network is the asset. The next country is the sale.',
    evidence: [
      'Coverage is broad across finance software categories, and named proof exists beside it.',
      'Coverage is sold as a total, while the deal turns on one local ledger a vendor needs for its own customers.',
      'That single-connector fit is hard to test before a demo, and pricing is not published, so a vendor cannot weigh coverage against building.',
    ],
    firstMove:
      'Sell one market wedge at a time: one market, one missing ledger set, one regulatory deadline, and a hand-checked vendor list, after tagging past deals by first connector requested.',
    diagram: 'grid',
  },
  {
    sectorSlug: 'ai-customer-support-1',
    sector: 'AI customer support',
    bottleneck: 'A high resolution claim needs a first sector to land in.',
    evidence: [
      'Agents execute actions in connected systems, not only answers, which is the stronger claim.',
      'A very high autonomous resolution claim needs a definition a buyer can audit: what counts as resolved, over what window, and what counts as escalation.',
      'Breadth across many sectors is reported, but sector-level proof, retention, and expansion are not shown, so a support leader cannot find a company like theirs in the proof.',
    ],
    firstMove:
      'Compare resolution, retention, and expansion by sector, lead with the winning sector, and publish its ticket types, escalation reasons, and cost unit with the definition attached.',
    diagram: 'grid',
  },
]

export function getPrivateTeardown(sectorSlug: string): PrivateTeardown | undefined {
  return PRIVATE_TEARDOWNS.find((item) => item.sectorSlug === sectorSlug)
}

/**
 * Summary-only private rows: sector and bottleneck, no detail page.
 * With the nine redacted detail entries above, all 150 private teardowns
 * are displayed by sector. No names, logos, recipients, metrics, dates
 * or geography.
 */
export interface PrivateSummaryRow {
  sector: string
  bottleneck: string
}

export const PRIVATE_SUMMARY_ROWS: PrivateSummaryRow[] = [
  { sector: "Energy and commercial advisory", bottleneck: "Generalist positioning had to become named buyer routes for operators and scale-ups." },
  { sector: "AI agent infrastructure", bottleneck: "No chosen first buyer. Proof second." },
  { sector: "High-consideration consumer pipeline", bottleneck: "Strongest proof sits in one vertical. Whether it transfers is the test." },
  { sector: "AI post-training", bottleneck: "The pivot story still sells the old and new product at once." },
  { sector: "Product analytics and investigations", bottleneck: "Investigations are the product. Analytics framing undersells them." },
  { sector: "Analytics for data teams", bottleneck: "What it sells is clear. Who it sells to first is not." },
  { sector: "Messaging infrastructure for AI agents", bottleneck: "Developers have found it. Who pays for production is less clear." },
  { sector: "AI marketing for commerce brands", bottleneck: "Activation to paid is the first constraint to test, not pilot count." },
  { sector: "Sales operating system", bottleneck: "A cold prospect may file it as a notetaker." },
  { sector: "E-commerce shipping and payments platform", bottleneck: "Referrals carried trust. A new product needs a new carrier." },
  { sector: "Health technology", bottleneck: "Institutional proof is strong. Whether it transfers is the question." },
  { sector: "AI for private credit operations", bottleneck: "A countable market should make the next conversations countable too." },
  { sector: "Payments for merchants", bottleneck: "Named merchants show demand. Which trigger repeats is not visible." },
  { sector: "Professional services time capture", bottleneck: "Captured time is clear. Collected proof is the test." },
  { sector: "Banking technology", bottleneck: "Large-bank proof is real. Sequencing across markets is the problem." },
  { sector: "Restaurant technology", bottleneck: "Venue traction is real. The next order of magnitude needs a channel." },
  { sector: "Enterprise workforce intelligence", bottleneck: "Enterprise customers are reported, none named yet. Sell the trigger moment." },
  { sector: "Developer platform", bottleneck: "Active developers are reported. Production use is the sale." },
  { sector: "Rent and property payments", bottleneck: "Monthly rent is spreading. Who owns renewal is open." },
  { sector: "Browser-based 3D and spatial", bottleneck: "A city in a browser link. Repeat use is the sale." },
  { sector: "Payments and advertising", bottleneck: "Pay-per-sale makes it easy to try. Scaling needs proof of new sales." },
  { sector: "Warehousing and logistics", bottleneck: "If demand is strong, which request gets capacity first." },
  { sector: "Interior design software", bottleneck: "Designers found it. Which operator buys first is unclear." },
  { sector: "Enterprise AI deployment", bottleneck: "Channel access is real. The first deployment still needs one clear shape." },
  { sector: "Licensed payments", bottleneck: "Licensed capability is visible. Which buyer growth starts with is not." },
  { sector: "Healthcare technology", bottleneck: "Machines travel. Which buyer leads in each new market is unclear." },
  { sector: "AI workforce for hospital finance", bottleneck: "Not another dashboard. Who signs first is unclear." },
  { sector: "Business analytics", bottleneck: "Business teams ask the most questions. Who owns expansion is open." },
  { sector: "Medical AI data", bottleneck: "Two sides to sell, one founder calendar. Split the two pipelines." },
  { sector: "AI infrastructure, usage based", bottleneck: "Usage is surging. Which buyer repeats when sales arrives." },
  { sector: "Cash and treasury product", bottleneck: "Cash for everyone is the thesis. Which channel carries the next market is open." },
  { sector: "Energy access", bottleneck: "A named buyer bought in. Which sites earn the next capital is the test." },
  { sector: "Agent identity", bottleneck: "Identity is clear. The path from first agent to paid production is the part to prove." },
  { sector: "AI agents", bottleneck: "The agent claim is clear. Which vertical proves it first is not." },
  { sector: "Forecasting for institutions", bottleneck: "Forecasts travel. Which institution buys first, and through which route, is unclear." },
  { sector: "Clinical trial operations software", bottleneck: "Selling full-service trial execution needs reference-driven, timing-based pipeline, not volume outbound." },
  { sector: "Voice AI for field sales", bottleneck: "New enterprise sellers need one shared account map, or qualification varies by territory." },
  { sector: "AI business administration for small firms", bottleneck: "Direct small-firm acquisition and partner pipeline are two motions. Separate their economics before scaling both." },
  { sector: "Bank payments platform", bottleneck: "Strong volume proof needs segmentation by payment use case and fraud pain, not generic outbound." },
  { sector: "Agentic development platform", bottleneck: "The relaunch speaks to several buyer types at once. Expansion depends on spotting which accounts will grow usage." },
  { sector: "AI code review", bottleneck: "Low typical spend means growth needs large self-serve volume or a move to high-volume teams." },
  { sector: "Robotics software", bottleneck: "Many contracts are still in pilot. What turns a pilot into an annual licence is the test." },
  { sector: "Security operations", bottleneck: "Proof before commitment shifts risk to the vendor, so budget and engineer load may decide margin." },
  { sector: "Memory layer for AI agents", bottleneck: "A small set of high-volume agent products may need to carry revenue. Sign-ups do not show which accounts they are." },
  { sector: "Tokenised asset platform", bottleneck: "Four audiences carry different trust bars, and reported usage may not answer an issuer credibility check." },
  { sector: "Autonomous systems software", bottleneck: "Two verticals risk pilot sprawl. One beachhead and a repeatable pilot-to-contract path matter more." },
  { sector: "E-invoicing and tax compliance", bottleneck: "Mandate dates create demand. Interest must be sorted early by date, system, and budget owner." },
  { sector: "Payments and billing for software", bottleneck: "Self-serve pull looks strong. What qualifies a larger software account needs its own motion." },
  { sector: "Creator marketing platform", bottleneck: "Qualified brand buyers may be lost between a managed service promise and a software platform promise." },
  { sector: "Customer support automation", bottleneck: "Support opens the door. Who can buy the wider offer needs clearer separation." },
  { sector: "AI for industrial distribution", bottleneck: "Custom AI across many industrial categories may blur the ideal customer and first use case." },
  { sector: "Electronics design software", bottleneck: "Enterprise pipeline needs segmentation by design stack, board complexity, and verification pain." },
  { sector: "Aftersales claims and returns platform", bottleneck: "Qualified accounts need separation by claim volume, category, incumbent process, and budget owner." },
  { sector: "Ad signal and customer data infrastructure", bottleneck: "Partner referrals and inbound interest may leak if accounts are not qualified by spend, signal breakage, and stack." },
  { sector: "Stablecoin payment infrastructure", bottleneck: "Each corridor needs its own first buyer and partner qualification, or unlike buyers end up in one pipeline." },
  { sector: "Insurance loss control software", bottleneck: "Clearest proof is one carrier in property. How far it travels to other lines is the test." },
  { sector: "Website and advertising experimentation", bottleneck: "Growth leaders may stall at paid rollout because which segment reaches it fastest is not clear." },
  { sector: "AI software development platform", bottleneck: "Engineering leaders may stall at enterprise rollout because public proof may not show review effort or merge outcomes." },
  { sector: "AI code review and governance", bottleneck: "Partner-led interest may stall at qualification if it enters without an engineering sponsor." },
  { sector: "Financial operations for clinical research", bottleneck: "Site network leaders may stall at the first scoped rollout because trust, scope and price land in one decision." },
  { sector: "AI brand management", bottleneck: "Brand and agency leaders may stall at choosing a first paid entry because several buyer types share one offer without one named starting outcome." },
  { sector: "Governed AI agents for regulated enterprises", bottleneck: "Regulated enterprise buyers may stall at first production sign-off because each new use case may restart risk review." },
  { sector: "AI voice agents for small service businesses", bottleneck: "Owners may stall between signup and the first booked job if assisted onboarding sits behind a higher tier." },
  { sector: "AI content detection", bottleneck: "Institutional buyers may stall at paid rollout because each segment may face a different trust and procurement check." },
  { sector: "Outcome-priced customer experience agents", bottleneck: "Enterprise customer experience leaders may stall at first paid deployment because the billable outcome, baseline and expansion rule may not be visible." },
  { sector: "Vision AI for heavy industry operations", bottleneck: "Plant and operations leaders may stall at pilot approval because no first industry and use case pairing is named." },
  { sector: "Healthcare billing and collections automation", bottleneck: "Healthcare operators may stall at rollout to further sites because each specialty may bring its own software and rules." },
  { sector: "Enterprise AI transformation services", bottleneck: "Enterprise leaders may stall at choosing a first scoped engagement because no first industry wedge is named." },
  { sector: "AI relationship management for financial services", bottleneck: "Financial services leaders may stall at first paid deployment because one proof claim may cover several customer journeys." },
  { sector: "Payee verification for payments", bottleneck: "Bank and payment provider leaders may stall at sponsor approval because several buyer types and deadline triggers carry equal weight." },
  { sector: "Self-controlled AI infrastructure", bottleneck: "Early technical users may stall at joining the first cohort because individual and team use carry equal weight and no first group is named." },
  { sector: "Custom enterprise AI deployment", bottleneck: "Enterprise leaders may stall at first production because each custom deployment may reuse too little of the last one." },
  { sector: "Tender management software", bottleneck: "Capacity proof is clear. Win proof by sector is not, so demo to paid may stall. Hypothesis to test." },
  { sector: "AI customer experience agents", bottleneck: "Named enterprise proof holds. The first use case may not be bounded before annual commitment is priced. Hypothesis to test." },
  { sector: "Core banking platform", bottleneck: "A named design partner holds. Peer banks may wait to see live traffic before committing to a core migration. Hypothesis to test." },
  { sector: "Engineering workflow agents", bottleneck: "Named teams and a clear offer hold. Which first job earns trust fastest, by team size, is not ranked, so pilot expansion may stall. Hypothesis to test." },
  { sector: "AI visibility for brands", bottleneck: "Thesis and research hold. No public customer result was found, so larger brands may stall before enterprise approval. Hypothesis to test." },
  { sector: "Embedded capital and finance", bottleneck: "Named brands and a clear capital offer hold. Which platform type should start first is not named, so partners may stall picturing a first pilot. Hypothesis to test." },
  { sector: "Testing environments for AI agents", bottleneck: "Safe, resettable environments hold. Several use cases point to different owners, so agent teams may stall choosing a paid path. Hypothesis to test." },
  { sector: "AI agents for people operations", bottleneck: "Named enterprise proof holds. Whether proof, price or compliance slows deployment is unclear, so deals may stall before full rollout. Hypothesis to test." },
  { sector: "AI customer operations for financial services", bottleneck: "Named finance proof holds. Several bank types and first use cases at once may stall buyers before a first proposal. Hypothesis to test." },
  { sector: "AI ad creative for commerce brands", bottleneck: "Named brands and clear bands hold. How fast a brand in a category reaches a first winning ad is not shown, so demo to paid may stall. Hypothesis to test." },
  { sector: "Point of sale and payments for operators", bottleneck: "One platform across point of sale, payments and ordering holds. A quoted switch may need operations, finance and owner sign off, so pilots may stall. Hypothesis to test." },
  { sector: "Embedded small business financing", bottleneck: "Regulated, partner led lending holds. Signed partners may stall before going live if integration, offer and credit checks have no single owner. Hypothesis to test." },
  { sector: "AI search visibility for agencies", bottleneck: "Named brands and agencies hold. Pitch value may land before monthly client reporting value, so agency trials may stall before paid. Hypothesis to test." },
  { sector: "AI agents for finance operations", bottleneck: "Agents working inside existing finance systems hold. Which first workflow to scope, and the effort involved, may blur, so demo to pilot may stall. Hypothesis to test." },
  { sector: "Loan origination for credit unions", bottleneck: "Named outcomes and a clear transition offer hold. Core fit and conversion risk may still bind at the switch decision. Hypothesis to test." },
  { sector: "Investment access platform", bottleneck: "Qualified investors may stall between eligibility and first allocation if verification asks for trust before live deal value is visible." },
  { sector: "AI model access infrastructure", bottleneck: "Platform teams may stall between open source use and a paid licence if the governance trigger is visible inside accounts before it is visible to sales." },
  { sector: "Healthcare logistics automation", bottleneck: "Logistics leaders may stall between demo and rollout if autonomous action needs segment specific proof of action, override, and result." },
  { sector: "Buyer research for product marketing", bottleneck: "Product marketing leaders may stall between trial and paid rollout if the trial passes without a live decision to test buyer evidence on." },
  { sector: "Business finance and treasury platform", bottleneck: "Finance leaders may stall at the paid plan if several entry jobs compete and the next tier has no public price anchor." },
  { sector: "Currency and treasury platform", bottleneck: "Mid-market finance teams may stall in procurement if direct and bank routes enter with different owners and proof needs." },
  { sector: "AI training data curation", bottleneck: "Model teams may stall before first paid deployment if proof waits on a finished training run." },
  { sector: "Data query infrastructure", bottleneck: "Enterprise data teams may stall at enterprise pricing if production cost is hard to forecast at scale." },
  { sector: "Hospital workforce operations", bottleneck: "Health systems may stall at wider rollout if nursing and operations owners need separate proof for each service line." },
  { sector: "Commerce platform data", bottleneck: "New enterprise buyers may stall at the first paid market if they are asked to sign before they can see coverage history for that market." },
  { sector: "Fraud prevention for financial institutions", bottleneck: "Bank buyers may stall at pilot approval if public proof comes from another setting and does not yet show payments stopped or wrongly flagged." },
  { sector: "Law firm workflow software", bottleneck: "Larger law firms may stall between pilot and annual contract if users feel the value while someone else must approve the commitment." },
  { sector: "AI customer support for consumer brands", bottleneck: "Consumer brands may stall at a scoped pilot if the clearest public result is a cost cut rather than resolution proof for their own ticket types." },
  { sector: "Specialty care operations", bottleneck: "Community practices may stall at programme approval if visible proof comes from leading centres rather than practices with similar referral flow and economics." },
  { sector: "Pharmacy inventory trading", bottleneck: "Larger pharmacy operators may stall at the first trade if a single location can join easily but a group needs internal sign-off before trading." },
  { sector: "Industrial spare parts and maintenance software", bottleneck: "Rollout proof may not yet price the multi-plant business case by sector. Whether savings and uptime evidence transfers between sectors is the test." },
  { sector: "Commerce infrastructure for AI agents", bottleneck: "Channel reach may be broad, but category-level conversion proof may be hard for merchants to see before paid rollout." },
  { sector: "Agentic AI platform for technical organisations", bottleneck: "Proof may span many segments and deployment paths without showing which segment converts from pilot to annual deployment fastest." },
  { sector: "Account-to-account payments infrastructure", bottleneck: "Business payments proof may not answer the bank review and corridor proof regulated institutions need before a first cross-border corridor." },
  { sector: "Housing finance platform", bottleneck: "New partners may stall before a first disbursal if different partner types need different activation proof." },
  { sector: "Agentic customer growth for consumer brands", bottleneck: "Proof concentrated in one segment may not transfer by vertical, so pilot approval may need its own evidence." },
  { sector: "Embedded finance platform", bottleneck: "Signed clients may stall between signing and a live program where partner bank approval and compliance proof sit between the two." },
  { sector: "Compliance software for bank operations", bottleneck: "A convincing demo may not show that a buyer's own compliance team can approve the workflow, so signoff may be where deals stall." },
  { sector: "AI software for financial services", bottleneck: "Proof from a first deployment may not carry to a second use case where budget owners differ." },
  { sector: "AI agents for operations teams", bottleneck: "Teams may know the price of a usage unit but not how many units a finished job will use, which may stall paid team rollout." },
  { sector: "AI distribution for insurance", bottleneck: "A launched AI app may not earn a scaled budget until its quote quality and bind rate can be compared with existing channels." },
  { sector: "Certification and audit software", bottleneck: "Auditor interest may not show that AI-assisted findings will stand up to accreditation review, so paid pilots may stall." },
  { sector: "Spreadsheet AI analyst for professional services", bottleneck: "Firmwide rollout may stall where each firm needs its own methodology, security review, and sponsor before analysts can rely on the tool." },
  { sector: "Real estate deal modelling software", bottleneck: "Analyst trials may stall before team adoption if the approver lacks firm-level proof for live deals." },
  { sector: "Fraud and risk software for financial institutions", bottleneck: "Pilots may stall before production if risk, compliance, and integration approval take longer than proving the investigation gain." },
  { sector: "Agent traffic analytics for developer tools", bottleneck: "Demos may stall before paid use if the budget owner is unclear while the value of agent traffic is still being proved." },
  { sector: "Revenue planning and operations software", bottleneck: "Wider platform adoption may stall when each entry product keeps its own buyer and proof." },
  { sector: "Restaurant guest communications software", bottleneck: "First locations may not convert into group rollout if proof does not show how adoption varies by group size and existing systems." },
  { sector: "Payments fraud and chargeback software", bottleneck: "Enterprise commerce deals may stall after data review if baseline proof by vertical and volume is not shown." },
  { sector: "Creator campaign distribution", bottleneck: "First campaigns may not lead to repeat campaigns if reach proof is not matched by buyer outcomes by vertical." },
  { sector: "Enterprise procurement automation", bottleneck: "Procurement interest may stall before approved deployment if broad proof does not name the first approval path." },
  { sector: "AI model access for committed volume", bottleneck: "Self-serve usage may stall before committed volume if discount-led proof does not answer reliability and procurement checks." },
  { sector: "Talent data APIs for HR technology", bottleneck: "Expansion into matching may stall if parsing proof does not show matching outcomes by customer segment and existing systems." },
  { sector: "Warehouse robotics coordination software", bottleneck: "A second workflow may stall if proof from the first workflow does not answer the owner and success measure for each new use." },
  { sector: "Insurance underwriting and core software", bottleneck: "Expansion beyond underwriting may stall if existing proof does not answer migration risk by line of business." },
  { sector: "B2B company and people data APIs", bottleneck: "Evaluations may stall before production volume if broad coverage proof is not matched by outcome proof for each workflow." },
  { sector: "Interactive demo software", bottleneck: "Teams may stall between trial and paid rollout if demo engagement is easier to show than qualified meetings by use case." },
  { sector: "Field sales software", bottleneck: "Teams may stall after a first event pilot if outcome proof by event type and team size is hard to find." },
  { sector: "Advertising audience and measurement software", bottleneck: "Brands may stall between pilot and wider rollout if causal lift proof by customer segment is hard to find." },
  { sector: "Enterprise AI agents", bottleneck: "Function leaders may stall between a first workflow and paid expansion if each function needs its own proof." },
  { sector: "Healthcare operations automation", bottleneck: "Operations leaders may stall between a first voice workflow and wider rollout if activity volume does not show which workflow saves their team time." },
  { sector: "Cross-border payments for small firms", bottleneck: "Finance leads may stall between a first payment route trial and repeat volume if speed claims do not show which route works for their payments." },
  { sector: "Business onboarding and underwriting software", bottleneck: "Risk leaders may stall between a demo and a live onboarding flow if many products and segments each need their own proof." },
  { sector: "Property data and seller signals", bottleneck: "Buyers may stall between a first signal list and a paid subscription if seller intent proof differs by buyer segment." },
  { sector: "Customer experience operations", bottleneck: "Customer experience heads may stall between pilot and full rollout if implementation capacity is spread across many industries and use cases." },
  { sector: "Developer email infrastructure", bottleneck: "Platform teams may stall between self-serve use and an enterprise agreement if developer proof does not answer security, retention, and deliverability review." },
  { sector: "Consumer and audience intelligence", bottleneck: "Brand and agency teams may stall when expanding from one entry product to a wider platform if each product area keeps its own buyer and proof." },
  { sector: "Employee benefits administration", bottleneck: "HR leaders may stall at consolidating benefits on one platform if lifestyle benefit proof does not answer pre-tax administration and migration risk." },
  { sector: "AI search visibility software", bottleneck: "Marketing leaders may stall between self-serve tracking and an enterprise agreement if visibility proof does not yet show revenue outcomes in their category." },
]
