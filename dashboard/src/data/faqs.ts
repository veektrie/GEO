/**
 * Master Canonical FAQ Registry
 * Document Scope: Unified commercial Q&A database spanning Launch Studio,
 * GTM engineering, signal-based outbound, and supporting systems.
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
      'I work with the technical founder, or the first GTM hire, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP. The product works, and the pipeline leaks. That path starts with the GTM teardown (written review, fee and timing confirmed on request), moving into the Diagnostic Audit (two to three weeks, fee quoted on request), then the GTM Build (eight to thirteen weeks, fixed fee quoted after the audit), and optionally the Fractional GTM Engineer retainer (monthly fee quoted on request, fixed three-month term). For pre-product founders, the Launch Package covers: a bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, a market intelligence dossier, and a ninety-day Africa-first acquisition roadmap delivered in four to six weeks for a fixed fee quoted on request at zero percent equity.',
    keywords: [
      'launch studio vs gtm engineering',
      'startup mvp development',
      'venture studio build sprint',
      'gtm engineering practice',
      'early stage startup vs growth stage',
    ],
  },
  {
    id: 'connection-to-aeo-engine',
    category: 'aeo-platform',
    featured: true,
    question: 'How do Launch Package and GTM Engineering relate to Strata’s AEO pipeline?',
    answer:
      'The supporting AEO pipeline runs in sequence: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, and Headless CMS Deployment, plus automated internal link maintenance. I deploy the pipeline and measure citation lift on your site inside GTM Build, which includes ninety days of managed AEO operation before full client ownership at Day 91 (with no separate software fee). The Launch Package includes the AEO structured data graph on the website, not the managed engine; a Launch client who wants the managed engine takes the GTM path after a validated MVP.',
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
    question: 'How does the transition work between Launch Package and GTM Engineering?',
    answer:
      'Every engagement enters through the GTM teardown, which routes either to the Diagnostic Audit or, for pre-product founders, to the Launch Package.',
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
      'Marketing agencies optimize for campaign activity, ad impressions, and vanity leads. Dev shops write code against tickets without commercial strategy. GTM Engineering treats revenue as an interconnected system. I align positioning, ICP qualification, pricing tiers, CRM pipelines, outbound cadences, and customer expansion into a single repeatable engine. I build infrastructure that your team owns permanently.',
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
      'The Diagnostic Audit is a fixed-scope engagement completed in two to three weeks, with the fee quoted on request. I conduct a forensic audit across pipeline velocity, win/loss patterns, ICP fit scoring, pricing calibration, and activation leakage. Benchmarked against named competitors, the deliverable is a prioritized friction ledger identifying the exact system bottlenecks blocking revenue growth.',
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
      'Every GTM Engineering engagement maps against Strata’s proprietary sequence: Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, and Revenue. I systematically resolve bottlenecks upstream (such as positioning mismatch or mispriced tiers) before scaling outbound acquisition, preventing capital leakage.',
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
      'GTM Engineering follows a defined path: 1. GTM teardown (written review naming the most visible structural leaks, fee and timing confirmed on request); 2. Diagnostic Audit (two to three weeks, fee quoted on request, delivering a prioritised friction ledger); 3. GTM Build (exact fixed fee quoted in the audit; eight to thirteen weeks across Category Positioning, RevOps Automation, and supporting AEO with ninety days of managed operation and full operational ownership handover); and 4. Fractional GTM Engineer (monthly fee quoted on request; fixed three-month term, renewable only by a new written agreement, available only after a Build).',
    keywords: [
      'fractional gtm engineer retainer',
      'gtm build',
      'diagnostic audit',
      'gtm teardown',
    ],
  },
  {
    id: 'gtm-empirical-benchmarks',
    category: 'gtm-engineering',
    featured: false,
    question: 'Does Strata publish client work or proof before an engagement?',
    answer:
      'Strata publishes public distribution teardowns at /teardowns built strictly from public material, showing how I diagnose positioning, pricing, CRM plumbing, and acquisition before writing a proposal. None of those teardowns is a paid client engagement. A Diagnostic Audit produces no before-and-after numbers because an audit does not change the system. Named Client Results only publish after a GTM Build completes and the client signs off on the exact wording.',
    keywords: [
      'public distribution teardowns',
      'client results publication standard',
      'gtm diagnostic evidence',
      'before and after client results',
    ],
  },
  {
    id: 'gtm-crm-revops-stack',
    category: 'gtm-engineering',
    featured: false,
    question: 'What CRM and data enrichment infrastructure does Strata architect?',
    answer:
      'I re-architect HubSpot CRM schemas, lifecycle stage progression rules, and lead qualification scoring. I integrate automated enrichment pipelines using Clay, Apollo, and Apify, orchestrated with Make and webhook endpoints, ensuring real-time attribution from first touch to closed revenue.',
    keywords: [
      'hubspot crm schema architecture',
      'clay apollo enrichment pipeline',
      'hubspot revops setup',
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
      'No. Launch Studio is built for non-technical and pre-product founders. I handle website architecture, commercial copywriting, AEO structured data, CMS integration, market intelligence, and the ninety-day acquisition roadmap, while you focus on customer relationships and executive governance.',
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
      'I engineer production-grade applications across modern architectures: Web applications in Next.js, React, TypeScript, and Node.js; mobile apps in Flutter and React Native (iOS and Android); backends in Supabase, PostgreSQL, Redis, and Firebase; fintech integrations with Paystack, Flutterwave, Stripe, and NIBSS virtual accounts; and supporting automation where a build needs it.',
    keywords: [
      'nextjs flutter react native agency',
      'supabase postgresql mvp build',
      'paystack flutterwave stripe integration',
      'supporting automation',
    ],
  },
  {
    id: 'launch-studio-timeline',
    category: 'launch-studio',
    featured: false,
    question: 'What is the delivery timeline for the Launch Package?',
    answer:
      'The Launch Package is delivered in four to six weeks for a recommended fixed fee quoted on request at zero percent equity, compared against accelerators taking seven to fifteen percent at pre-seed. It includes a bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code and domain ownership handoff, a market intelligence dossier, and a ninety-day Africa-first acquisition roadmap.',
    keywords: [
      'launch package timeline',
      'pre-product launch sprint',
      'zero equity launch studio',
      'website and gtm dossier',
    ],
  },
  // [PENDING VICTORY APPROVAL]
  {
    id: 'launch-studio-first-100-customers',
    category: 'launch-studio',
    featured: false,
    question: 'How does the Launch Package support initial customer acquisition?',
    answer:
      'For pre-product founders, the Launch Package (four to six weeks, fixed fee quoted on request, at 0% equity) includes a bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100% code and domain ownership handoff, a market intelligence dossier, and a ninety-day Africa-first acquisition roadmap. I build that launch foundation and hand over the complete roadmap for early distribution. Once you have a validated MVP and want ongoing GTM systems, you take the GTM teardown, then the Diagnostic Audit, and then the GTM Build.',
    keywords: [
      'launch package acquisition roadmap',
      'pre-product launch package',
      'ninety-day africa-first acquisition roadmap',
      'launch package to gtm build path',
    ],
  },
  {
    id: 'launch-studio-geographic-scope',
    category: 'launch-studio',
    featured: false,
    question: 'Is Launch Studio limited to African startups or do you work globally?',
    answer:
      'Geography is not a filter: Strata works across Africa, Europe, the UK, and North America. Annual revenue is not a cutoff. I possess deep operational experience in African markets (Nigeria, Kenya, South Africa, and regional settlement corridors) alongside founders in B2B SaaS, fintech and payments, and AI across the UK, Europe, and North America.',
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
      'Yes. As documented in the African Settlement Reference Build (/services/launch-studio/archetypes/fintech-cross-border), I engineer double-entry PostgreSQL ledgers with zero balance variance, integrate NIBSS instant payment virtual accounts, automate Tier-3 KYC verification, and connect payment rails across Paystack, Flutterwave, and cross-border stablecoin corridors.',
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
      'As detailed in the Enterprise AI Reference Blueprint (/services/launch-studio/archetypes/enterprise-ai-rag), I deploy hierarchical Abstract Syntax Tree (AST) document chunking with PostgreSQL pgvector hybrid search. An adversarial verification loop checks every synthesized response against original document embeddings before rendering, eliminating generative hallucination in legal and financial contexts.',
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
      'Web3 work is background experience, not the current practice. The current practice is B2B SaaS and fintech GTM engineering: outbound systems, enrichment, deliverability and HubSpot RevOps.',
    keywords: [
      'web3 background',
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
      'Content deployments keep a timestamped record of what was published and when, so claims can be checked against the source material. Provenance is handled with ordinary version history and records, with plain records.',
    keywords: [
      'content provenance records',
      'blockchain timestamped seo',
      'deployment records',
      'authorship records',
    ],
  },

  // ── Commercials, Pricing & Qualification ──────────────────────────────────
  // [PENDING VICTORY APPROVAL]
  {
    id: 'pricing-structure-overview',
    category: 'pricing-commercials',
    featured: true,
    question: 'How is pricing structured across Strata’s engagements?',
    answer:
      'Pricing covers five engagements in order: 1. GTM teardown (written review, fee and timing confirmed on request); 2. Diagnostic Audit (two to three weeks, fee quoted on request); 3. GTM Build (exact fixed fee quoted in the audit; eight to thirteen weeks, including ninety days of managed AEO operation with full client ownership at Day 91 and no separate software fee); 4. Fractional GTM Engineer (monthly fee quoted on request; fixed three-month term, renewable only by a new written agreement, available only after a Build); and 5. Launch Package (fixed fee quoted on request; four to six weeks, zero percent equity for pre-product founders).',
    keywords: [
      'strata pricing',
      'gtm diagnostic cost',
      'gtm build pricing',
      'launch package cost',
    ],
  },
  // [PENDING VICTORY APPROVAL]
  {
    id: 'why-no-free-plan',
    category: 'pricing-commercials',
    featured: false,
    question: 'Why is there no free plan for the Strata platform?',
    answer:
      'The AEO Engine is no longer sold as standalone software, so there is no standalone software tier to trial. The entry point is the GTM teardown, with fee and timing confirmed on request.',
    keywords: [
      'why no free plan',
      'strata platform cost',
      'gtm teardown',
      'b2b infrastructure pricing',
    ],
  },
  {
    id: 'growth-architect-vs-foundation-node',
    category: 'pricing-commercials',
    featured: false,
    question: 'Is the AEO engine sold as separate software tiers?',
    answer:
      'No. Standalone software tiers are no longer offered, and no separate software fee exists. AEO deployment is bundled as supporting proof inside the GTM Build (exact fixed fee quoted in the audit; eight to thirteen weeks), including ninety days of managed operation. After ninety days, you own the deployed assets (schema, content, CMS integrations, and engine configuration) and operate them paying your own API costs, or continue on the Fractional GTM Engineer retainer (monthly fee quoted on request; fixed three-month term, renewable only by a new written agreement).',
    keywords: [
      'aeo engine bundled in gtm build',
      'day 91 asset ownership',
      'no separate software fee',
      'aeo pipeline',
    ],
  },
  {
    id: 'compute-credits-explained',
    category: 'pricing-commercials',
    featured: false,
    question: 'How are ongoing AEO pipeline API and compute costs handled?',
    answer:
      'During the first ninety days of managed operation included in a GTM Build (fixed fee quoted after the audit), Strata operates the AEO pipeline deployment. From Day 91 onward, you own the deployed assets (schema, content, CMS integrations, and engine configuration) and operate them paying your own API costs, or continue managed operation on the Fractional GTM Engineer retainer (monthly fee quoted on request; fixed three-month term, renewable only by a new written agreement). No separate software fee exists.',
    keywords: [
      'aeo api costs day 91',
      'gtm build managed operation',
      'deployed asset ownership',
      'pipeline operation',
    ],
  },
  {
    id: 'competitor-vampire-mode',
    category: 'aeo-platform',
    featured: false,
    question: 'What is Competitor Vampire Mode and how does it operate?',
    answer:
      'Vampire Mode is Strata’s continuous competitive intelligence pipeline. Headless browsers ingest and map your competitors’ entire domain architecture. This raw text is analyzed by the model cluster to identify semantic gaps, structural weaknesses, and high-intent opportunities. When a competitor publishes new content, Strata detects it, parses the strategic context, and queues an authoritative counter-brief for your approval.',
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
    question: 'How is client data routed and isolated during AEO and GTM deployments?',
    answer:
      'All deployed schema, content, CMS integrations, and engine configurations are owned by the client and isolated to the client environment. Once handed over after the ninety-day managed operation window in a GTM Build, the client operates the pipeline directly on its own infrastructure and API accounts with zero separate software fees or multi-tenant lock-in.',
    keywords: [
      'client data isolation',
      'deployed aeo ownership',
      'cms integration isolation',
      'institutional data sovereignty',
    ],
  },
  {
    id: 'qualification-who-we-build-for-reject',
    category: 'pricing-commercials',
    featured: true,
    question: 'Who is Strata for, and who is this not for?',
    answer:
      'I work with the technical founder, or the first GTM hire, at a Seed to Series B B2B SaaS, fintech and payments, or AI company with a validated MVP. The product works, and the pipeline leaks. Pre-product founders start with the Launch Package. Geography is not a filter: Strata works across Africa, Europe, the UK, and North America. Annual revenue is not a cutoff. Who this is not for: (1) Teams that only want one-off campaign execution. (2) Founders not willing to change processes on the basis of evidence. (3) Pre-product companies from GTM Engineering. Pre-product founders belong in the Launch Package, not in GTM Engineering. (4) Funded enterprises entering new jurisdictions. (5) Buyers who want standalone AEO software. (6) Companies outside Seed to Series B with a validated MVP (pre-seed with an MVP, Series C or later, or enterprise). (7) B2B companies outside SaaS, fintech and payments, and AI.',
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
