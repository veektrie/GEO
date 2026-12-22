import type { Metadata } from 'next'
import styles from '@/app/privacy/legal.module.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of aeostrata.com and signal-based outbound GTM engineering engagements with Strata. Signed written agreements control where they differ.",
  alternates: { canonical: 'https://www.aeostrata.com/terms' },
}

type Block = { type: 'p'; text: string } | { type: 'list'; items: string[] }
type Section = { id: string; title: string; blocks: Block[] }

/*
 * Detailed collapsible legal page, current standing 22 Dec 2026.
 * Strata evolved from an autonomous content authority engine platform into a
 * signal-based outbound GTM engineering practice. Sections use native
 * details/summary, first section open, all text in the DOM for search,
 * answer engines and find-in-page. Unknown legal specifics are deferred to
 * the signed written agreement rather than invented on this page.
 */
const SECTIONS: Section[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    blocks: [
      { type: 'p', text: "Strata is a signal-based outbound GTM engineering practice operated by Strata Engineering and Ventures, operating as Strata at aeostrata.com, sole principal Victory Adugbo. We design, build and hand over outbound systems for B2B SaaS, fintech and payments teams with a validated product." },
      { type: 'p', text: "We have evolved. Strata is not an autonomous content authority engine, and we do not offer a public self-serve software platform, dashboard accounts or a subscription. Nothing on this website is an offer of software access." },
      { type: 'p', text: "Contact: adugbovictory@aeostrata.com. Legal and commercial specifics for an engagement, including contracting details, are set in the signed written agreement for that engagement." },
    ],
  },
  {
    id: "what-we-do",
    title: "What we do, and scope boundaries",
    blocks: [
      { type: 'p', text: "We build outbound as one system: target, enrich, send, record. Targeting and buying signals, enrichment and verification, sending infrastructure with authentication, and HubSpot or your CRM as the system of record, with a named owner and clock on every reply." },
      { type: 'p', text: "Scope, deliverables, timeline and fees for paid work are agreed in a written proposal or statement of work before work starts. That signed document controls where it differs from this page." },
      { type: 'p', text: "Unless a signed statement of work expressly says otherwise, our services do not include legal, tax, accounting or regulatory advice, acting as sender of record on Strata-owned domains, supplying prospect lists as a data broker, managing your sales team or closing deals, or operating your CRM as a managed service after handover." },
    ],
  },
  {
    id: "offers",
    title: "Offers",
    blocks: [
      { type: 'list', items: ["GTM Teardown: our entry point assessment, based on materials you provide and public material. Intake is five fields with a company email address. Scope and timing are agreed in writing per teardown, and no turnaround time is promised on this website.", "GTM Architecture Plan: a scoped plan for your outbound system, as described in the written agreement.", "Diagnostic: a scoped diagnostic engagement for a one time fee of $3,000, the only numeric price on this website. Scope and deliverables are confirmed in writing before work starts.", "GTM Build: a scoped implementation engagement to design, build and hand over outbound systems in your own accounts.", "Fractional GTM Engineering: scoped engineering support on a fixed term agreed in writing. No indefinite retainer."] },
      { type: 'p', text: "Except for the Diagnostic fee, every engagement is scoped and priced in writing after we understand the system and the leak. No price, timeline, deliverable, volume or result is binding unless stated in a signed written agreement. Estimates in proposals, teardowns, calls or website copy are planning figures, not commitments." },
    ],
  },
  {
    id: "fit-and-formation",
    title: "Fit check and engagement formation",
    blocks: [
      { type: 'p', text: "Submitting a website form, including a teardown request, does not create a client relationship and does not oblige Strata to accept work. Acceptance is at our discretion based on fit and capacity. We decline work that is not a fit, including pre-product teams, outreach that would be unlawful, and work we cannot deliver to standard." },
      { type: 'p', text: "An engagement starts only under a signed written agreement or statement of work. Written findings from a teardown are yours to act on in-house or with us. There is no lock-in to our accounts." },
    ],
  },
  {
    id: "client-responsibilities",
    title: "Client responsibilities",
    blocks: [
      { type: 'list', items: ["Provide accurate information and timely access to the people, data, domains and accounts reasonably needed.", "Keep ownership and control of your data, domains and third-party tool accounts. We build in accounts you own unless the statement of work states otherwise.", "Confirm you have the right to provide any data you share, including prospect and customer data, and that your instructions comply with applicable law.", "Approve target lists, targeting criteria, copy, sender identity, sending domains and sending volume in writing before launch, and approve material changes before they are sent.", "Maintain suppression, unsubscribe and do-not-contact handling in your systems, and honour opt-outs promptly.", "Name a decision maker who can approve scope, lists and copy without delay. Delay from missing access, data or approval extends timelines accordingly."] },
    ],
  },
  {
    id: "outbound-compliance",
    title: "Outbound compliance",
    blocks: [
      { type: 'p', text: "We build systems to support compliant outbound: verified data, authentication checks including SPF, DKIM and DMARC, suppression handling, clear sender identity and a working opt-out. Lists and copy are approved before launch, with compliance checks included in scope." },
      { type: 'p', text: "Rules differ by market and channel. You remain responsible for your products, claims, pricing, customer contracts, and for having a lawful basis to contact your prospects in each market you target. We flag compliance and deliverability risks we identify, and we may pause sending where we see material compliance, deliverability or reputational risk. We will tell you why." },
      { type: 'p', text: "You must not use systems we build to send unlawful, deceptive or unsolicited bulk messages in breach of applicable anti-spam, privacy or marketing law, to impersonate another person or company, to harvest data in breach of provider terms, or to evade platform restrictions." },
    ],
  },
  {
    id: "third-party-tools",
    title: "Third-party tools",
    blocks: [
      { type: 'p', text: "Engagements may use tools agreed with you, for example Clay, Apollo, LinkedIn Sales Navigator, Smartlead, Instantly, HubSpot, Salesforce, n8n, Zapier, GA4 and Microsoft Clarity, in your accounts and under your agreements with those providers unless the statement of work states otherwise." },
      { type: 'p', text: "Tool subscriptions, usage charges and data licences are yours. Strata is not the provider, reseller or agent of any third-party tool and does not warrant its availability, pricing, data accuracy, deliverability decisions, account restrictions or continued operation. If a tool changes or becomes unavailable, we will use reasonable efforts to propose an alternative within agreed scope. Material rework caused by a provider change is scoped and priced in writing before it is done." },
    ],
  },
  {
    id: "fees-and-payment",
    title: "Fees and payment",
    blocks: [
      { type: 'p', text: "Fees, invoicing, milestones and acceptance criteria are fixed in the signed written agreement for each engagement. The Diagnostic is $3,000 one time unless a signed agreement states otherwise. Payment timing, taxes, expenses and any refund position are as stated in that agreement." },
      { type: 'p', text: "We may pause work where invoices are materially overdue, after written notice, as provided in the agreement." },
    ],
  },
  {
    id: "term-and-termination",
    title: "Term, renewal and termination",
    blocks: [
      { type: 'p', text: "Each engagement runs for the fixed scope or fixed term in its written agreement and does not renew automatically or roll into an indefinite retainer. Any continuation requires a new written agreement." },
      { type: 'p', text: "Suspension, termination, payment for work done, handover of work in progress, return of access and data, and which clauses survive are as set in the signed agreement." },
    ],
  },
  {
    id: "ownership",
    title: "Systems, data and ownership",
    blocks: [
      { type: 'p', text: "You own your data, domains, inboxes, CRM records and accounts. On full payment of agreed fees, you own the bespoke deliverables built for your engagement, subject to third-party tool terms." },
      { type: 'p', text: "We retain our methods, templates, know-how and general skills, and may reuse general experience gained during an engagement provided your confidential information is not disclosed. Nothing on this page transfers Strata background intellectual property unless a signed agreement expressly says so." },
      { type: 'p', text: "Keep your own credentials secure. We never ask for passwords by email." },
    ],
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    blocks: [
      { type: 'p', text: "Each side keeps the other side non-public information confidential and uses it only for the engagement. This does not cover information that is public, already known, independently developed, or must be disclosed by law. Duration and any separate non-disclosure agreement are as set in the signed agreement." },
      { type: 'p', text: "Public teardowns use public material only and must not disclose client confidential information." },
    ],
  },
  {
    id: "public-teardowns",
    title: "Public teardowns and reference architectures",
    blocks: [
      { type: 'p', text: "Public teardowns published at aeostrata.com/teardowns analyse public material only. They are not paid engagements, not client results, and not advice to the company analysed or to any reader. We may correct or remove a public teardown at our discretion. Correction requests: adugbovictory@aeostrata.com." },
      { type: 'p', text: "Archetypes and reference architectures illustrate possible system designs. They are not client case studies, not evidence of past results, and not a promise that a similar design will produce similar outcomes." },
    ],
  },
  {
    id: "publicity",
    title: "Publicity and brand use",
    blocks: [
      { type: 'p', text: "Neither side may use the other side name, logo or brand, or publish results, testimonials or case material about the other, without prior written consent to the exact wording and placement. We publish a client name, logo or result only with that client written sign-off on the exact wording. Consent may be withdrawn for future use." },
    ],
  },
  {
    id: "no-guarantees",
    title: "No guaranteed outcomes",
    blocks: [
      { type: 'p', text: "Outbound results depend on market, offer, pricing, timing, sender reputation, domain history, data quality, third-party tools, platform decisions and your follow-up. We do not guarantee meetings, replies, reply rates, pipeline, revenue, deliverability, inbox placement, search ranking or citation by AI systems, unless a signed written agreement expressly states a guarantee in those words." },
      { type: 'p', text: "What we commit to is the process in scope: documented targeting, data checks, authentication and suppression checks, named reply ownership, clear records, and written scope, owner and handover for every stage. Past teardowns, archetypes, proof points and estimates do not predict future results. Anyone who guarantees pipeline is selling certainty they do not control, and we say so before you pay." },
    ],
  },
  {
    id: "liability",
    title: "Liability",
    blocks: [
      { type: 'p', text: "To the maximum extent permitted by applicable law, Strata is not liable for indirect or consequential damages. Total cumulative liability arising out of an engagement shall not exceed the fees paid under the applicable written statement of work." },
      { type: 'p', text: "Nothing in these terms limits liability that cannot be limited under applicable law. Indemnities and carve-outs, if any, are as set in the signed agreement." },
    ],
  },
  {
    id: "data-protection",
    title: "Data protection",
    blocks: [
      { type: 'p', text: "Each side will comply with applicable data protection law. How we handle personal data is described in our Privacy Policy. For engagement data, controller and processor roles, security measures, breach notification and return or deletion at the end of an engagement are as set in the written agreement." },
    ],
  },
  {
    id: "website-use",
    title: "Website use",
    blocks: [
      { type: 'p', text: "Content on aeostrata.com is general information, may change without notice, and is not advice for any specific company. Do not misuse the site, attempt unauthorised access, scrape at abusive volume, submit false information, or submit another person personal data without authority." },
    ],
  },
  {
    id: "changes-and-law",
    title: "Changes, governing law and contact",
    blocks: [
      { type: 'p', text: "We may update these terms and will change the last updated date on this page. Changes do not affect a signed engagement unless agreed in writing. The version on this page at the time of your engagement applies to that engagement unless your contract says otherwise." },
      { type: 'p', text: "Governing law is as stated in the executed engagement agreement, unless a signed statement of work says otherwise. Dispute process is as set in that agreement." },
      { type: 'p', text: "Questions about these terms: adugbovictory@aeostrata.com." },
    ],
  }
]

export default function LegalPage() {
  return (
    <div className={styles.legalPage}>
      <main className={styles.legalMain}>
        <div className={styles.legalHeader}>
          <div className={styles.legalBadge}>LEGAL DOCUMENT</div>
          <h1 className={styles.legalTitle}>Terms of Service</h1>
          <p className={styles.legalMeta}>Last updated: 22 December 2026 · Strata Engineering and Ventures</p>
          <p className={styles.legalLead}>These terms govern use of aeostrata.com and engagements with Strata, a signal-based outbound GTM engineering practice. Strata builds signal-based outbound systems for B2B SaaS, fintech and payments companies with a validated product. You own your data, domains and accounts. We scope every engagement in writing before work starts, and we stand behind the quality of the engineering. This introduction is a summary only. The clauses below govern, and a signed proposal or statement of work controls where it differs.</p>
          <div className={styles.legalAlert}>
            <span className={styles.legalAlertIcon}>!</span>
            <span>No indefinite retainers, no outcome guarantees, no platform lock-in. Every engagement runs on a fixed scope or fixed term agreed in writing, in accounts you own.</span>
          </div>
        </div>

        <nav className={styles.legalToc} aria-label="Sections">
          <a href="#who-we-are">01 Who we are</a>
          <a href="#what-we-do">02 What we do, and scope boundaries</a>
          <a href="#offers">03 Offers</a>
          <a href="#fit-and-formation">04 Fit check and engagement formation</a>
          <a href="#client-responsibilities">05 Client responsibilities</a>
          <a href="#outbound-compliance">06 Outbound compliance</a>
          <a href="#third-party-tools">07 Third-party tools</a>
          <a href="#fees-and-payment">08 Fees and payment</a>
          <a href="#term-and-termination">09 Term, renewal and termination</a>
          <a href="#ownership">10 Systems, data and ownership</a>
          <a href="#confidentiality">11 Confidentiality</a>
          <a href="#public-teardowns">12 Public teardowns and reference architectures</a>
          <a href="#publicity">13 Publicity and brand use</a>
          <a href="#no-guarantees">14 No guaranteed outcomes</a>
          <a href="#liability">15 Liability</a>
          <a href="#data-protection">16 Data protection</a>
          <a href="#website-use">17 Website use</a>
          <a href="#changes-and-law">18 Changes, governing law and contact</a>
        </nav>

        <div className={styles.legalBody}>
          {SECTIONS.map((section, index) => (
            <details
              key={section.id}
              id={section.id}
              className={styles.legalDetails}
              open={index === 0}
            >
              <summary className={styles.legalSummary}>
                <span className={styles.legalSectionNum}>{String(index + 1).padStart(2, '0')}</span>
                <h2 className={styles.legalSectionTitle}>{section.title}</h2>
                <span className={styles.legalToggle} aria-hidden="true" />
              </summary>
              <div className={styles.legalDetailsBody}>
                {section.blocks.map((block, i) =>
                  block.type === 'p' ? (
                    <p key={i}>{block.text}</p>
                  ) : (
                    <ul key={i} className={styles.legalList}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </details>
          ))}
        </div>

        <div className={styles.legalFooterNav}>
          <Link href="/privacy">Privacy Policy →</Link>
          <Link href="/">← Back to Strata</Link>
        </div>
      </main>
    </div>
  )
}
