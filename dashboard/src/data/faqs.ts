/**
 * Master Canonical FAQ Registry
 * Document Scope: Unified commercial Q&A database spanning Launch Studio,
 * GTM Engineering, Autonomous AEO Engine, and Technical Architectures.
 *
 * Style Mandate: Clinical Luxury, high-authority minimalist.
 * Punctuation Protocol: Strict avoidance of em-dashes. Colons, parentheses,
 * commas, and periods only.
 */

export type FAQCategory =
  | 'launch-studio'
  | 'gtm-engineering'
  | 'aeo-platform'
  | 'pricing-commercials'
  | 'tech-architecture'

export interface FAQItem {
  id: string
  question: string
  answer: string
  category: FAQCategory
  keywords: string[]
  featured?: boolean
}

export const MASTER_FAQS: FAQItem[] = [
  // ── Practice Architecture & Dual-Engine Model ────────────────────────────
  {
    id: 'difference-studio-vs-gtm',
    category: 'launch-studio',
    featured: true,
    question: 'What is the exact difference between Launch Studio and GTM Engineering?',
    answer:
      'Launch Studio is our founding-team practice for idea-stage and pre-product founders. We build the production website, engineer the complete MVP across web, mobile, fintech, or Web3, conduct Africa-first GTM research, and execute initial customer acquisition within a 10 to 16-week window. GTM Engineering is for companies with an active product and historical pipeline data. We diagnose systemic revenue bottlenecks, rebuild CRM and RevOps infrastructure, calibrate pricing, and deploy predictable outbound and partnership loops.',
    keywords: [
      'launch studio vs gtm engineering',
      'startup mvp development',
      'venture studio 90 days',
      'gtm engineering practice',
      'early stage startup vs growth stage',
    ],
  },
  {
    id: 'connection-to-aeo-engine',
    category: 'aeo-platform',
    featured: true,
    question: 'How do Launch Studio and GTM Engineering relate to Strata’s core platform?',
    answer:
      'Strata’s core platform is an autonomous Answer Engine Optimization (AEO) and knowledge graph engine (/pipeline). Launch Studio builds products and launches them into the market; GTM Engineering structures the commercial revenue architecture to scale them. Both practices feed directly into Strata’s AEO data layer, ensuring client platforms surface as definitive, zero-click answers across AI discovery engines (Perplexity, ChatGPT, Claude, and Gemini).',
    keywords: [
      'answer engine optimization platform',
      'aeo knowledge graphs',
      'generative engine optimization b2b',
      'zero click ai discovery',
      'strata pipeline',
    ],
  },
  {
    id: 'studio-to-gtm-continuum',
    category: 'gtm-engineering',
    featured: false,
    question: 'How does the transition work between Launch Studio and GTM Engineering?',
    answer:
      'Founders who complete a Launch Studio engagement transition into GTM Engineering with zero context loss. Because our engineers built your codebase, database schemas, and early ICP positioning, our revenue team does not need weeks of discovery to begin scaling. We transition your product directly from initial 100 transacting customers into compounding enterprise revenue systems.',
    keywords: [
      'venture studio continuum',
      'mvp to enterprise scale',
      'gtm transition roadmap',
      'founder lifecycle',
    ],
  },

  // ── Practice One: GTM Engineering ─────────────────────────────────────────
  {
    id: 'gtm-vs-marketing-agency',
    category: 'gtm-engineering',
    featured: true,
    question: 'How does GTM Engineering differ from hiring a marketing agency or dev shop?',
    answer:
      'Marketing agencies optimize for campaign activity, ad impressions, and vanity leads. Dev shops write code against tickets without commercial strategy. GTM Engineering treats revenue as an interconnected system. We align positioning, ICP qualification, pricing tiers, CRM pipelines, outbound cadences, and customer expansion into a single repeatable engine. We build infrastructure that your team owns permanently.',
    keywords: [
      'gtm engineering vs marketing agency',
      'b2b revenue systems architecture',
      'revops consultancy',
      'fractional gtm engineer',
    ],
  },
  {
    id: 'diagnostic-audit-scope-cost',
    category: 'gtm-engineering',
    featured: true,
    question: 'What is included in the GTM Diagnostic Audit, and what does it cost?',
    answer:
      'The Diagnostic Audit is a fixed-scope engagement priced at $3,000 USD completed in two to three weeks. We conduct a forensic audit across pipeline velocity, win/loss patterns, ICP fit scoring, pricing calibration, and activation leakage. Benchmarked against named competitors, the deliverable is a prioritized friction ledger identifying the exact system bottlenecks blocking revenue growth.',
    keywords: [
      'gtm diagnostic audit cost',
      '3000 usd revenue audit',
      'pipeline friction audit',
      'b2b sales cycle diagnosis',
      'pricing calibration audit',
    ],
  },
  {
    id: 'gtm-8-node-framework',
    category: 'gtm-engineering',
    featured: false,
    question: 'What is the 8-Node System Framework deployed during GTM Engineering?',
    answer:
      'Every GTM Engineering engagement maps against Strata’s proprietary sequence: Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, and Revenue. We systematically resolve bottlenecks upstream (such as positioning mismatch or mispriced tiers) before scaling outbound acquisition, preventing capital leakage.',
    keywords: [
      '8 node system framework',
      'gtm architecture sequence',
      'b2b go to market framework',
      'revenue engine nodes',
    ],
  },
  {
    id: 'gtm-engagement-models',
    category: 'gtm-engineering',
    featured: false,
    question: 'What commercial engagement models does GTM Engineering support?',
    answer:
      'All engagements enter through the Diagnostic Audit ($3,000 USD). Based on the friction ledger, clients choose from three structures: 1. Project-Based Build (8 to 13 weeks for a phased rebuild of positioning, pricing, CRM, and outbound); 2. Fractional GTM Engineer (monthly retainer for ongoing hands-on systems leadership); or 3. Embedded Revenue Lead (6 to 12-month full-time placement with pipeline accountability).',
    keywords: [
      'fractional gtm engineer retainer',
      'project based gtm build',
      'embedded revenue lead',
      'b2b revops pricing',
    ],
  },
  {
    id: 'gtm-empirical-benchmarks',
    category: 'gtm-engineering',
    featured: false,
    question: 'What empirical performance benchmarks does Strata deliver for GTM clients?',
    answer:
      'Across our published case studies in cross-border payments, digital assets, and enterprise AI (including OneDosh, Orokii, and Cohorte), Strata has delivered a 25% reduction in capital waste through clean cohort attribution, a 30% compression in enterprise sales cycle duration, a 3.5% sustained cold outbound reply rate from technical C-suite buyers, and 20% year-over-year acquisition growth.',
    keywords: [
      'gtm performance benchmarks',
      'enterprise sales cycle compression',
      'c suite outbound reply rates',
      'capital waste reduction attribution',
    ],
  },
  {
    id: 'gtm-crm-revops-stack',
    category: 'gtm-engineering',
    featured: false,
    question: 'What CRM and data enrichment infrastructure does Strata architect?',
    answer:
      'We re-architect HubSpot and Salesforce CRM schemas, lifecycle stage progression rules, and lead qualification scoring. We integrate automated enrichment pipelines using Clay, Apollo, and Apify, orchestrated with Make and webhook endpoints, ensuring real-time attribution from first touch to closed revenue.',
    keywords: [
      'hubspot crm schema architecture',
      'clay apollo enrichment pipeline',
      'salesforce revops setup',
      'b2b outbound automation',
    ],
  },

  // ── Practice Two: Launch Studio ───────────────────────────────────────────
  {
    id: 'launch-studio-non-technical-founders',
    category: 'launch-studio',
    featured: true,
    question: 'Do I need a technical background or a technical co-founder to work with Launch Studio?',
    answer:
      'No. Launch Studio is specifically built to serve as your complete technical and commercial founding team. We handle architecture, software engineering, database design, API integrations, and cloud deployments. You focus on market relationships and executive governance.',
    keywords: [
      'non technical founder studio',
      'hire technical founding team',
      'mvp development for solo founders',
      'fractional cto and product team',
    ],
  },
  {
    id: 'launch-studio-ip-ownership',
    category: 'pricing-commercials',
    featured: true,
    question: 'Do founders retain 100% intellectual property (IP) and code ownership in Launch Studio?',
    answer:
      'Yes, completely. All source code repositories, deployment pipelines, cloud configurations, design systems, and documentation are transferred 100% to the founder upon milestone completion. Strata takes zero equity and retains zero intellectual property rights.',
    keywords: [
      'venture studio equity model',
      '100 percent ip transfer mvp',
      'zero equity venture studio',
      'startup code ownership',
    ],
  },
  {
    id: 'launch-studio-tech-stack',
    category: 'tech-architecture',
    featured: true,
    question: 'What technology stack and frameworks does Launch Studio build on?',
    answer:
      'We engineer production-grade applications across modern architectures: Web applications in Next.js, React, TypeScript, and Node.js; mobile apps in Flutter and React Native (iOS and Android); backends in Supabase, PostgreSQL, Redis, and Firebase; fintech integrations with Paystack, Flutterwave, Stripe, and NIBSS virtual accounts; and on-chain systems in Solidity on Base L2.',
    keywords: [
      'nextjs flutter react native agency',
      'supabase postgresql mvp build',
      'paystack flutterwave stripe integration',
      'base l2 solidity smart contracts',
    ],
  },
  {
    id: 'launch-studio-timeline',
    category: 'launch-studio',
    featured: false,
    question: 'What is the delivery timeline for Launch Studio engagements?',
    answer:
      'Engagement timelines depend on the selected commercial tier: Tier 1 (Web Presence Sprint) takes 2 to 4 weeks; Tier 2 (Launch Package with GTM Research) takes 4 to 6 weeks; Tier 3 (Full Studio Engagement covering Web, MVP, GTM Research, and First 100 Customers) takes 10 to 16 weeks. We execute engineering and market research in parallel sprints, achieving market readiness three times faster than fragmented teams.',
    keywords: [
      'mvp development timeline',
      'startup launch in 90 days',
      'parallel sprint software development',
      'web presence sprint timeline',
    ],
  },
  {
    id: 'launch-studio-first-100-customers',
    category: 'launch-studio',
    featured: false,
    question: 'How does Launch Studio help acquire our first 100 customers?',
    answer:
      'In Pillar D (Launch Execution), we build the customer acquisition system alongside the product. This includes high-converting waitlist loops, automated outbound campaigns targeted at high-intent buyers, founder authority positioning, and ecosystem distribution partnerships. We track users through onboarding until the first 100 transacting or activated accounts are verified.',
    keywords: [
      'how to get first 100 customers',
      'b2b startup waitlist system',
      'early customer acquisition outbound',
      'launch execution playbook',
    ],
  },
  {
    id: 'launch-studio-geographic-scope',
    category: 'launch-studio',
    featured: false,
    question: 'Is Launch Studio limited to African startups or do you work globally?',
    answer:
      'Strata operates globally. We possess deep operational experience in African markets (Nigeria, Kenya, South Africa, and regional settlement corridors), making us an ideal partner for foreign ventures launching into Africa, as well as African founders building global products across the UK, Europe, and North America.',
    keywords: [
      'african startup venture studio',
      'nigeria fintech mvp development',
      'kenya tech venture studio',
      'cross border uk africa startups',
    ],
  },

  // ── Technical Architectures & Specialized Rails ───────────────────────────
  {
    id: 'fintech-ledger-architecture',
    category: 'tech-architecture',
    featured: false,
    question: 'Can Strata build automated multi-currency ledgers and African payment rails?',
    answer:
      'Yes. As documented in our African Settlement Reference Build (/services/launch-studio/archetypes/fintech-cross-border), we engineer immutable double-entry PostgreSQL ledgers with zero balance variance, integrate NIBSS instant payment virtual accounts, automate Tier-3 KYC verification, and connect payment rails across Paystack, Flutterwave, and cross-border stablecoin corridors.',
    keywords: [
      'double entry ledger postgresql',
      'nibss virtual account integration',
      'african settlement payment rails',
      'fintech architecture nigeria',
    ],
  },
  {
    id: 'enterprise-ai-rag-architecture',
    category: 'tech-architecture',
    featured: false,
    question: 'How does Strata engineer enterprise AI applications without hallucination risks?',
    answer:
      'As detailed in our Enterprise AI Reference Blueprint (/services/launch-studio/archetypes/enterprise-ai-rag), we deploy hierarchical Abstract Syntax Tree (AST) document chunking with PostgreSQL pgvector hybrid search. An adversarial verification loop checks every synthesized response against original document embeddings before rendering, eliminating generative hallucination in legal and financial contexts.',
    keywords: [
      'enterprise rag pgvector hybrid search',
      'zero hallucination ai architecture',
      'ast document ingestion pipeline',
      'postgresql pgvector embeddings',
    ],
  },
  {
    id: 'web3-base-l2-rwa-architecture',
    category: 'tech-architecture',
    featured: false,
    question: 'What capabilities does Strata have in Web3 and Real-World Asset (RWA) tokenization?',
    answer:
      'Our on-chain engineering focuses on Base L2 and Ethereum ecosystems. We architect permissioned ERC-3643 and ERC-1400 security token contracts, Chainlink Proof-of-Reserve oracle attestations, and ERC-4337 account abstraction portals, allowing institutional investors to interact with yield-bearing assets using standard bank rails and smart contracts.',
    keywords: [
      'base l2 rwa tokenization',
      'erc 3643 institutional smart contracts',
      'chainlink proof of reserve',
      'web3 asset tokenization studio',
    ],
  },

  // ── AEO & Search Engine Optimization ──────────────────────────────────────
  {
    id: 'aeo-vs-traditional-seo',
    category: 'aeo-platform',
    featured: true,
    question: 'What is Answer Engine Optimization (AEO), and how does it differ from traditional SEO?',
    answer:
      'Traditional SEO targets keyword density and backlinks to rank in Google’s ten blue links. Answer Engine Optimization (AEO) structures your technical architecture, product specifications, and positioning claims into machine-readable semantic knowledge graphs. When conversational AI models and answer engines (Perplexity, ChatGPT, Claude, and Gemini) synthesize responses to high-intent buyer queries, your platform is cited as the definitive, zero-click baseline answer.',
    keywords: [
      'what is answer engine optimization',
      'aeo vs seo comparison',
      'perplexity search ranking optimization',
      'chatgpt citation seo',
      'generative engine optimization geo',
    ],
  },
  {
    id: 'blockchain-data-provenance-aeo',
    category: 'aeo-platform',
    featured: false,
    question: 'Why does Strata anchor deployment records to Base (Ethereum Layer 2)?',
    answer:
      'Every content deployment and architectural schema is cryptographically hashed and anchored to Base L2. This provides an immutable, timestamped record proving authorship and existence at a specific block height. For institutional Web3 protocols, RWA issuers, and financial infrastructure layers, this provides indisputable data provenance when search agents and regulators audit technical claims.',
    keywords: [
      'cryptographic content verification',
      'blockchain timestamped seo',
      'base l2 data provenance',
      'immutable author verification',
    ],
  },

  // ── Commercials, Pricing & Qualification ──────────────────────────────────
  {
    id: 'pricing-structure-overview',
    category: 'pricing-commercials',
    featured: true,
    question: 'How is pricing structured across Strata’s software platform and service practices?',
    answer:
      'Pricing is structured cleanly by engagement type: 1. GTM Engineering starts with the standardized $3,000 USD Diagnostic Audit, followed by transparent project-based or monthly retainer tiers; 2. Launch Studio engagements are scoped per project across Tiers 1 through 4 depending on platform requirements (web, mobile, or smart contracts); 3. The autonomous AEO software platform is available via tiered monthly compute plans (Foundation Node at $1,500/mo and Growth Architect at $3,800/mo).',
    keywords: [
      'strata pricing tiers',
      'gtm diagnostic cost',
      'growth architect pricing',
      'launch studio engagement cost',
    ],
  },
  {
    id: 'why-no-free-plan',
    category: 'pricing-commercials',
    featured: false,
    question: 'Why is there no free plan for the Strata platform?',
    answer:
      'Every autonomous action carries a direct compute expense (deep research, vector embeddings, and cryptographic blockchain anchoring). A free tier would force paying clients to subsidize infrastructure for non-converting users, degrading service performance. More importantly, zero-price entry psychologically devalues the authority the engine is built to establish. Strata offers structured, credit-bound trials to serious operators; we do not subsidize passive footprint.',
    keywords: [
      'why no free plan',
      'strata platform cost',
      'compute expense trial',
      'b2b infrastructure pricing',
    ],
  },
  {
    id: 'growth-architect-vs-foundation-node',
    category: 'pricing-commercials',
    featured: false,
    question: 'What is the difference between Growth Architect and Foundation Node pricing?',
    answer:
      'Growth Architect ($3,800/mo) is our flagship operational blueprint: 50 active deployments, 150,000 compute credits, real-time blockchain verification, and continuous Competitor Vampire Mode for aggressive market expansion. Foundation Node ($1,500/mo) is a controlled footprint for single-domain presence: 15 deployments, 35,000 credits, and monthly batch verification. A single deployment consumes approximately 2,120 credits across research, generation, editor critique, and on-chain anchoring.',
    keywords: [
      'growth architect vs foundation node',
      '3800 vs 1500 monthly plan',
      'deployment credit consumption',
      'continuous crawl budget',
    ],
  },
  {
    id: 'compute-credits-explained',
    category: 'pricing-commercials',
    featured: false,
    question: 'What are Compute Credits and how are they consumed?',
    answer:
      'Every account receives a monthly allocation calibrated to deployment volume. A full autonomous run (research, generation, editor critique, and L2 anchoring) consumes roughly 2,120 credits. Once your allocation is exhausted, the engine pauses. You can purchase additional credit packs directly from your dashboard starting at $25 for 2,500 credits. Growth Architect accounts can enable automatic top-ups to charge the card on file when the balance falls below 10%.',
    keywords: [
      'compute credits allocation',
      '2120 credits deployment cost',
      'credit top up packs',
      'autonomous pipeline compute',
    ],
  },
  {
    id: 'competitor-vampire-mode',
    category: 'aeo-platform',
    featured: false,
    question: 'What is Competitor Vampire Mode and how does it operate?',
    answer:
      'Vampire Mode is Strata’s continuous competitive intelligence pipeline. Headless browsers ingest and map your competitors’ entire domain architecture. This raw text is analyzed by our model cluster to identify semantic gaps, structural weaknesses, and high-intent opportunities. When a competitor publishes new content, Strata detects it, parses the strategic context, and queues an authoritative counter-brief for your approval.',
    keywords: [
      'competitor vampire mode',
      'competitive intelligence pipeline',
      'semantic gap extraction',
      'counter brief automation',
    ],
  },
  {
    id: 'master-architect-private-cloud',
    category: 'pricing-commercials',
    featured: false,
    question: 'How does Master Architect private cloud data routing work?',
    answer:
      'Standard tiers route LLM queries through secure public APIs. The Master Architect tier deploys completely isolated infrastructure via AWS Bedrock or Google Cloud Vertex AI. Your data (competitor strategies, code bases, and financial projections) never touches a public endpoint. This architecture is designed for SOC2 compliance, RWA tokenization protocols, and institutional privacy requirements.',
    keywords: [
      'private cloud routing llm',
      'aws bedrock vertex ai isolated',
      'soc2 compliant aeo',
      'institutional data sovereignty',
    ],
  },
  {
    id: 'qualification-who-we-build-for-reject',
    category: 'pricing-commercials',
    featured: true,
    question: 'Who does Strata build for, and who do you reject?',
    answer:
      'We work with founders, technical operators, and executive teams across B2B SaaS, fintech, cross-border payments, decentralized infrastructure (Web3/RWA), and enterprise AI who value clinical engineering over marketing hype. We reject pre-product teams seeking one-off paid ad runs with no underlying systems, founders with undefined concepts, and teams requesting speculative, unpaid agency work.',
    keywords: [
      'strata client qualification',
      'who strata builds for',
      'b2b venture criteria',
      'fintech web3 clients',
    ],
  },
]

// ─── Query Helper Functions ──────────────────────────────────────────────────

/**
 * Filter FAQs by category. If category is 'all', returns all entries.
 */
export function getFaqsByCategory(category: FAQCategory | 'all'): FAQItem[] {
  if (category === 'all') return MASTER_FAQS
  return MASTER_FAQS.filter((faq) => faq.category === category)
}

/**
 * Retrieve featured FAQs for high-level summaries and homepages.
 */
export function getFeaturedFaqs(): FAQItem[] {
  return MASTER_FAQS.filter((faq) => faq.featured)
}

/**
 * Filter FAQs specifically for GTM Engineering page.
 */
export const GTM_ENGINEERING_FAQS: FAQItem[] = MASTER_FAQS.filter(
  (faq) =>
    faq.category === 'gtm-engineering' ||
    faq.id === 'difference-studio-vs-gtm' ||
    faq.id === 'connection-to-aeo-engine' ||
    faq.id === 'qualification-who-we-build-for-reject'
)

/**
 * Filter FAQs specifically for Launch Studio page.
 */
export const LAUNCH_STUDIO_FAQS: FAQItem[] = MASTER_FAQS.filter(
  (faq) =>
    faq.category === 'launch-studio' ||
    faq.category === 'tech-architecture' ||
    faq.id === 'launch-studio-ip-ownership' ||
    faq.id === 'difference-studio-vs-gtm'
)

/**
 * Filter FAQs specifically for Pricing page.
 */
export const PRICING_PAGE_FAQS: FAQItem[] = MASTER_FAQS.filter(
  (faq) =>
    faq.category === 'pricing-commercials' ||
    faq.id === 'diagnostic-audit-scope-cost' ||
    faq.id === 'difference-studio-vs-gtm' ||
    faq.id === 'blockchain-data-provenance-aeo'
)

/**
 * Generate Schema.org FAQPage structured data object for SEO / AEO crawlers.
 */
export function generateFaqSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
