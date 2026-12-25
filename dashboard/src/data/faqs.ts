/**
 * Master FAQ registry. Outbound-led, team voice, no prices,
 * no turnaround promise, teardown never called free, no em dashes.
 * FAQPage schema is generated from this same source so schema text
 * is identical to visible text.
 */

export type FAQCategory =
  | 'gtm-engineering'
  | 'data-enrichment'
  | 'deliverability'
  | 'revops-measurement'
  | 'teardown-engagements'
  | 'aeo-seo'

export interface FAQItem {
  id: string
  question: string
  answer: string
  category: FAQCategory
  keywords: string[]
  featured?: boolean
}

export const FAQ_CATEGORY_LABELS: Record<FAQCategory, string> = {
  'gtm-engineering': 'GTM engineering and signal-based outbound',
  'data-enrichment': 'Data, enrichment and Clay',
  deliverability: 'Deliverability and sending infrastructure',
  'revops-measurement': 'HubSpot, RevOps and measurement',
  'teardown-engagements': 'Teardown, engagements and fit',
  'aeo-seo': 'AEO and SEO',
}

export const MASTER_FAQS: FAQItem[] = [
  {
    id: "what-is-gtm-engineering",
    category: "gtm-engineering",
    featured: true,
    question: "What is GTM engineering?",
    answer: "GTM engineering is building the systems that turn target accounts into pipeline: ICP and TAM, buying signals, enrichment, sending infrastructure, CRM wiring and experiment measurement. We treat outbound as a commercial system with owners and metrics, not a sequence of one-off campaigns. The output is qualified pipeline at a measured cost per qualified account.",
    keywords: ["what", "engineering"],
  },
  {
    id: "what-is-signal-based-outbound",
    category: "gtm-engineering",
    featured: true,
    question: "What is signal-based outbound?",
    answer: "Signal-based outbound triggers outreach from observable buying signals instead of static list criteria. Hiring, funding, leadership change, technographic shift and intent activity tell us an account has a reason to talk now. We score signals before copy is written, so personalisation references a real event, not a template swap.",
    keywords: ["what", "signal", "based", "outbound"],
  },
  {
    id: "which-buying-signals-matter-most-for-b2b-saas-fintech-and-pa",
    category: "gtm-engineering",
    question: "Which buying signals matter most for B2B SaaS, fintech and payments teams?",
    answer: "The strongest signals combine timing and fit: relevant hiring, funding, new leadership, competitor technology removal, expansion into a new market, and repeated intent activity from one account. Single signals are weak. We stack signals against ICP fit and tier accounts before any list reaches a sequencer.",
    keywords: ["which", "buying", "signals", "matter", "most"],
  },
  {
    id: "how-do-we-define-icp-and-tam-before-outbound-starts",
    category: "gtm-engineering",
    question: "How do we define ICP and TAM before outbound starts?",
    answer: "We define ICP from company profile, buyer persona, trigger event, pain, outcome and proof point, then map TAM and tier accounts by fit and signal strength. Spend goes to accounts with a reason to talk now. Accounts outside ICP are suppressed, even when contact data is easy to buy.",
    keywords: ["define", "before", "outbound", "starts"],
  },
  {
    id: "how-is-gtm-engineering-different-from-a-marketing-agency-or-",
    category: "gtm-engineering",
    question: "How is GTM engineering different from a marketing agency or an SDR team?",
    answer: "A GTM engineering practice builds and owns the pipeline system end to end: data, signals, enrichment, deliverability, sequencers, HubSpot and measurement. Agencies often sell activity and SDR teams sell headcount. We sell a measured system, with weak variants killed fast and results written down either way.",
    keywords: ["engineering", "different", "from", "marketing", "agency"],
  },
  {
    id: "what-is-a-clay-enrichment-waterfall",
    category: "data-enrichment",
    question: "What is a Clay enrichment waterfall?",
    answer: "A Clay enrichment waterfall tries data providers in order until a field is found and verified, instead of trusting one source. We use Clay and Apollo waterfalls for decision-makers, technographics and signals, with dedupe, suppression and email verification before any record reaches Smartlead or Instantly. Unverified pattern guesses stay empty.",
    keywords: ["what", "clay", "enrichment", "waterfall"],
  },
  {
    id: "why-does-email-verification-matter-before-cold-outbound",
    category: "data-enrichment",
    question: "Why does email verification matter before cold outbound?",
    answer: "Email verification protects sender reputation by removing invalid addresses before they bounce. High bounce rates damage domain health and push later campaigns into spam. We verify every address, suppress existing customers and unsubscribes, and fail closed on missing fields. A held lead is cheaper than a wrong-person send.",
    keywords: ["does", "email", "verification", "matter", "before"],
  },
  {
    id: "how-do-we-stop-personalisation-from-inventing-facts",
    category: "data-enrichment",
    question: "How do we stop personalisation from inventing facts?",
    answer: "We validate every draft against its source row before a human sees it. A first line that invents a signal, a date, a number or a verified email fails the check and does not send. Personalisation must reference evidence in the enriched record, with the signal named and dated where available.",
    keywords: ["stop", "personalisation", "from", "inventing", "facts"],
  },
  {
    id: "what-is-spf-dkim-and-dmarc-in-cold-email",
    category: "deliverability",
    question: "What is SPF, DKIM and DMARC in cold email?",
    answer: "SPF lists servers allowed to send for a domain, DKIM signs messages so receivers can verify they were not altered, and DMARC tells receivers what to do when authentication fails. We configure all three on every sending domain before volume starts. Authentication is revenue protection, not a technical extra.",
    keywords: ["what", "dkim", "dmarc", "cold", "email"],
  },
  {
    id: "why-use-secondary-domains-for-outbound-instead-of-the-main-c",
    category: "deliverability",
    question: "Why use secondary domains for outbound instead of the main company domain?",
    answer: "Secondary sending domains protect the main domain that carries customer, investor and operational email. We set up separate domains and mailboxes for outbound, authenticate each one, warm inboxes gradually, and cap volume per inbox. If a sending domain is damaged, the core business domain stays clean.",
    keywords: ["secondary", "domains", "outbound", "instead", "main"],
  },
  {
    id: "how-long-does-inbox-warm-up-take-before-cold-email-sends",
    category: "deliverability",
    question: "How long does inbox warm-up take before cold email sends?",
    answer: "Warm-up is gradual: new inboxes start at low daily volume and increase over weeks while engagement signals build. We do not launch volume on cold infrastructure. Exact ramp depends on domain history, mailbox provider and bounce and complaint thresholds, which we monitor before scaling any campaign.",
    keywords: ["long", "does", "inbox", "warm", "take"],
  },
  {
    id: "smartlead-or-instantly-which-sequencer-do-we-use",
    category: "deliverability",
    question: "Smartlead or Instantly: which sequencer do we use?",
    answer: "We run both Smartlead and Instantly, chosen by campaign shape, inbox count, reply handling needs and reporting requirements. The sequencer is not the strategy. Targeting, verified data, authenticated domains and HubSpot attribution decide results, and both tools sit inside that system with bounce and complaint controls.",
    keywords: ["smartlead", "instantly", "which", "sequencer"],
  },
  {
    id: "how-does-hubspot-fit-into-an-outbound-system",
    category: "revops-measurement",
    question: "How does HubSpot fit into an outbound system?",
    answer: "HubSpot is the system of record: lifecycle stages, scoring, routing, owner assignment, SLA alerts, sequence attribution and pipeline reporting. Smartlead and Instantly hold sending activity. We wire replies, meetings and opportunities back to the signal and segment that created them, so spend decisions use pipeline evidence.",
    keywords: ["does", "hubspot", "into", "outbound", "system"],
  },
  {
    id: "what-happens-when-a-prospect-replies",
    category: "revops-measurement",
    question: "What happens when a prospect replies?",
    answer: "Replies are classified, routed to the right owner in HubSpot, and tracked against SLA clocks. Positive replies become meetings with account context attached. Negative replies, unsubscribes and wrong-person responses update suppression immediately. No reply should sit in a sequencer inbox without an owner and a next step.",
    keywords: ["what", "happens", "when", "prospect", "replies"],
  },
  {
    id: "what-is-cost-per-qualified-account-and-why-measure-it",
    category: "revops-measurement",
    question: "What is cost per qualified account and why measure it?",
    answer: "Cost per qualified account is total outbound cost divided by accounts that meet ICP, signal and engagement criteria. We measure it alongside positive reply rate, qualified meetings booked and pipeline created. It stops teams celebrating cheap volume that never becomes revenue and shows which segments deserve more spend.",
    keywords: ["what", "cost", "qualified", "account", "measure"],
  },
  {
    id: "which-metrics-prove-outbound-is-working",
    category: "revops-measurement",
    question: "Which metrics prove outbound is working?",
    answer: "We judge outbound on positive reply rate, qualified meetings booked, cost per qualified account and pipeline created, with bounce rate and spam complaints as guardrails. Open rate alone proves little. Every experiment across segment, signal, offer and angle is documented, and weak variants are killed fast.",
    keywords: ["which", "metrics", "prove", "outbound", "working"],
  },
  {
    id: "what-is-a-gtm-teardown-and-what-does-it-cover",
    category: "teardown-engagements",
    featured: true,
    question: "What is a GTM teardown and what does it cover?",
    answer: "A GTM teardown is a written review of where pipeline leaks: targeting, signals, data quality, sending infrastructure, personalisation, reply handling and HubSpot wiring. We name the leaks in priority order and state the fix for each. Request a teardown through the site. It is scoped after a fit check, with written findings in priority order. It names the leaks. It does not promise meetings or revenue, because honest diagnosis comes before any commitment.",
    keywords: ["what", "teardown", "what", "does", "cover"],
  },
  {
    id: "what-do-we-need-from-a-team-to-run-a-teardown",
    category: "teardown-engagements",
    question: "What do we need from a team to run a teardown?",
    answer: "We need the company website, what the team sells, who it sells to, current pipeline motion, and the biggest suspected leak. A company email is required so the queue stays with real operators. Access to live tools is not required for the first written review.",
    keywords: ["what", "need", "from", "team", "teardown"],
  },
  {
    id: "what-engagement-models-does-strata-offer",
    category: "teardown-engagements",
    featured: true,
    question: "What engagement models does Strata offer?",
    answer: "Engagements run in sequence: GTM Teardown, GTM Architecture Plan, Diagnostic, GTM Build, then Fractional GTM Engineering where ongoing operation is needed. Scope and duration are stated in writing before work starts. The Diagnostic is $3,000 one time. Every other offering is scoped and priced after a fit check, because honest pricing needs the leak map first. Every stage has a written scope, owner and handover, so you can stop after any stage and keep the work. No indefinite retainer, no rented activity.",
    keywords: ["what", "engagement", "models", "does", "strata"],
  },
  {
    id: "who-is-strata-for-and-who-is-it-not-for",
    category: "teardown-engagements",
    featured: true,
    question: "Who is Strata for and who is it not for?",
    answer: "Strata is for B2B SaaS, fintech and cross-border payments teams with a validated product and a pipeline leak. It is not for pre-product ideas looking for validation, teams wanting guaranteed meetings, or anyone asking for spam volume. If the product works and pipeline leaks, that is the conversation. Fit is checked before scope is quoted, and we say no plainly when the leak is product, pricing or sales capacity rather than outbound.",
    keywords: ["strata"],
  },
  {
    id: "does-strata-publish-client-work-or-proof",
    category: "teardown-engagements",
    question: "Does Strata publish client work or proof?",
    answer: "We publish systems, articles and labelled dummy artefacts that show logic without exposing client data. Teardowns are described honestly as case studies where permission exists, never dressed as paid engagements they were not. Honest proof beats inflated proof, and client names appear only with consent. What you can inspect today: 37+ teardowns completed with 11 published, 368 tests across five public proof repos, and eight published GTM articles.",
    keywords: ["does", "strata", "publish", "client", "work"],
  },
  {
    id: "who-owns-the-data-domains-and-accounts-after-an-engagement",
    category: "teardown-engagements",
    question: "Who owns the data, domains and accounts after an engagement?",
    answer: "The client owns its data, sending domains, mailboxes, sequencer accounts and HubSpot records. We document waterfalls, routing rules, suppression logic and experiment results so the next operator can run the system without archaeology. No hostage infrastructure, no black box that only we can operate.",
    keywords: ["owns", "data", "domains", "accounts", "after"],
  },
  {
    id: "how-is-client-data-handled-during-outbound-work",
    category: "teardown-engagements",
    question: "How is client data handled during outbound work?",
    answer: "Client data stays in client-owned tools wherever possible, with access limited to the systems needed for the engagement. Suppression lists, unsubscribes and existing-customer records are respected across every campaign. We do not resell lists, reuse one client data for another, or send to contacts outside agreed ICP and suppression rules. Lists and copy are approved before launch, and compliance checks are part of the system, not an afterthought.",
    keywords: ["client", "data", "handled", "during", "outbound"],
  },
  {
    id: "what-is-answer-engine-optimization-and-how-does-it-differ-fr",
    category: "aeo-seo",
    question: "What is answer engine optimization and how does it differ from SEO?",
    answer: "Answer engine optimization structures content so AI answer engines can extract and cite accurate answers, while SEO optimises pages to rank in search results. We use AEO as supporting proof inside GTM work: clear questions, direct answers, structured data and topical depth. Outbound remains the headline practice.",
    keywords: ["what", "answer", "engine", "optimization", "does"],
  },
  {
    id: "can-faq-pages-help-ai-engines-cite-a-company-accurately",
    category: "aeo-seo",
    question: "Can FAQ pages help AI engines cite a company accurately?",
    answer: "Yes, when questions mirror real buyer phrasing and answers lead with a direct, self-contained statement. We group FAQs by topic, keep answers concise and specific, and mark them up with FAQPage schema matching the visible text. That gives retrieval systems clean boundaries and reduces invented summaries.",
    keywords: ["pages", "help", "engines", "cite", "company"],
  },
]

export function getFaqsByCategory(category: FAQCategory | 'all'): FAQItem[] {
  if (category === 'all') return MASTER_FAQS
  return MASTER_FAQS.filter((faq) => faq.category === category)
}

export function getFeaturedFaqs(): FAQItem[] {
  return MASTER_FAQS.filter((faq) => faq.featured)
}

export const GTM_ENGINEERING_FAQS: FAQItem[] = MASTER_FAQS.filter(
  (faq) => faq.category === 'gtm-engineering' || faq.category === 'data-enrichment' || faq.category === 'deliverability'
)

export const TEARDOWN_FAQS: FAQItem[] = MASTER_FAQS.filter(
  (faq) => faq.category === 'teardown-engagements'
)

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

// Backward-compatible exports for service pages. Launch Studio and
// pricing FAQ clusters were removed as redundant and off-positioning.
export const LAUNCH_STUDIO_FAQS: FAQItem[] = []
export const PRICING_PAGE_FAQS: FAQItem[] = TEARDOWN_FAQS
