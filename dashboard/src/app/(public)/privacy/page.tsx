import type { Metadata } from 'next'
import styles from '@/app/privacy/legal.module.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Strata handles personal data through aeostrata.com, teardown intake and signal-based outbound GTM engineering engagements.",
  alternates: { canonical: 'https://www.aeostrata.com/privacy' },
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
    id: "who-controls",
    title: "Who controls your data",
    blocks: [
      { type: 'p', text: "Controller for website, enquiry, intake and billing data: Strata Engineering and Ventures, operating as Strata at aeostrata.com, sole principal Victory Adugbo. Privacy contact: adugbovictory@aeostrata.com." },
      { type: 'p', text: "Strata is a signal-based outbound GTM engineering practice. We run engagements inside accounts you own. Your data stays yours, client work is kept separate, and we collect only what we need to assess fit, deliver the work and invoice it. We do not offer a public self-serve software platform or dashboard accounts, and we do not ask you to create an account or password on this site." },
    ],
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    blocks: [
      { type: 'list', items: ["Teardown intake, five fields: company website, full name, company email, pipeline motion selection and leak selection, plus optional context you choose to add. Company email only.", "Correspondence: emails and messages you send us, and records of replies.", "Fit check and teardown data: materials you provide and public material we review about your company.", "Engagement data: team contact details, materials you provide, and access you grant to your own accounts and systems.", "Prospect and customer data handled during an engagement, in your accounts and tools under your instructions. See Prospect data below.", "Billing data: invoicing contacts and payment records. We do not ask for payment card details through this website.", "Website data: pages viewed, device and browser data, approximate location from IP address, and referrer, through the analytics tools named in Cookies and analytics below.", "Rights request data: correspondence and identity evidence needed to handle a request."] },
      { type: 'p', text: "Please do not submit sensitive personal data, credentials, passwords, or another person private data through website forms." },
    ],
  },
  {
    id: "intake-form",
    title: "How the intake form works",
    blocks: [
      { type: 'p', text: "Teardown intake is submitted through a server-side form processed by Web3Forms and delivered to Strata. Website hosting is Vercel. Intake is checked for a company email address, and anti-spam and rate-limit checks apply. We use intake data to assess fit and reply. Acceptance of a teardown request is at our discretion based on fit and capacity." },
    ],
  },
  {
    id: "why-we-use",
    title: "Why we use it",
    blocks: [
      { type: 'list', items: ["Respond to enquiries, assess teardown fit, and reply with written findings where we accept the request.", "Deliver agreed engagements, hand over systems, and provide support in scope.", "Invoice engagements and keep tax, accounting and legal records.", "Protect website and system security, and prevent abuse, spam and false intake.", "Understand which content helps, and improve the site.", "Establish, exercise or defend legal claims."] },
      { type: 'p', text: "We do not sell personal data. Enquiry data is used to respond to your enquiry and assess fit, not sold or shared for advertising." },
    ],
  },
  {
    id: "lawful-bases",
    title: "Lawful bases",
    blocks: [
      { type: 'p', text: "Where data protection law requires a lawful basis, we rely on the basis that fits the activity: taking steps at your request before an engagement and performing an engagement contract, our legitimate interests in responding to enquiries, running and securing the practice and improving the site, consent where we ask for it, and legal obligation for tax, accounting and similar records. You can object to processing based on legitimate interests using the contact below." },
    ],
  },
  {
    id: "prospect-data",
    title: "Prospect data in client engagements",
    blocks: [
      { type: 'p', text: "Where we process prospect or customer data for a client, the client is normally controller for its prospects and decides purposes, lists and copy. Strata acts on documented client instructions in client-owned accounts, unless a written agreement says otherwise. Categories may include prospect identity, work contact details, company and signal data, enrichment results, suppression and opt-out records, replies and campaign logs." },
      { type: 'p', text: "If your data was processed by Strata on behalf of a client, we may direct your request to that client as controller and assist as required by our agreement with them. Suppression and opt-out records are maintained so opt-outs are honoured." },
    ],
  },
  {
    id: "sharing",
    title: "Sharing and processors",
    blocks: [
      { type: 'p', text: "We share personal data only as needed for the purposes above, with providers that help run the website, form handling, email, invoicing and engagement delivery, under contract. Known providers for this site: Vercel for hosting, Web3Forms for form handling, Google Analytics 4 and Microsoft Clarity for website analytics." },
      { type: 'p', text: "Tools used inside client-owned accounts, for example Clay, Apollo, LinkedIn Sales Navigator, Smartlead, Instantly, HubSpot, Salesforce, n8n, Zapier, GA4 and Microsoft Clarity, are generally engaged under the client own agreements with those providers. Client data is kept separate per engagement and is not shared across clients." },
      { type: 'p', text: "We may disclose personal data where required by law or to protect legal rights, rights and safety." },
    ],
  },
  {
    id: "transfers",
    title: "International transfers",
    blocks: [
      { type: 'p', text: "Our providers may process data in countries other than yours. Where data protection law requires a transfer safeguard, we rely on the safeguard provided under our contract with the relevant provider, and engagement-specific transfer terms are set in the written agreement." },
    ],
  },
  {
    id: "retention",
    title: "Retention",
    blocks: [
      { type: 'p', text: "We keep personal data only as long as needed for the purpose collected, then delete or anonymise it. Enquiries and teardown requests that do not proceed are kept only as long as needed to assess fit, reply, and keep a record of the decision. Engagement records, deliverables and contracts are kept for the engagement and for legal, tax and accounting record duties that apply. Prospect data handled for a client is kept under client instructions and the written agreement, including return or deletion at the end of the engagement." },
      { type: 'p', text: "At the end of an engagement, access to client accounts is removed or handed back as agreed, and client data held by Strata is returned or deleted as agreed in the written agreement, subject to legal retention duties. Backups are deleted in their normal cycle." },
    ],
  },
  {
    id: "security",
    title: "Security",
    blocks: [
      { type: 'p', text: "We use access controls and least-privilege access, work in client-owned systems where possible, keep client work separate, and remove access at engagement end as agreed. We never ask for passwords by email. No method of transmission or storage is completely secure, and absolute security cannot be guaranteed. Tell us promptly at adugbovictory@aeostrata.com if you suspect misuse of data you shared with us." },
    ],
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    blocks: [
      { type: 'p', text: "This site uses Google Analytics 4 and Microsoft Clarity to understand pages viewed, device and browser data, approximate location and how visitors use the site, so we can improve content. Those tools set cookies and similar technologies under their own terms. Essential technologies keep the site and forms working and secure." },
      { type: 'p', text: "You can control or delete cookies in your browser settings, and use browser or provider opt-out tools for analytics. Blocking cookies may affect how the site works." },
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    blocks: [
      { type: 'p', text: "Depending on applicable law, you may request access, correction, deletion, restriction or portability of your personal data, object to processing, or withdraw consent where processing relies on consent. Contact adugbovictory@aeostrata.com. We may verify identity before acting, and we will respond within the period applicable law requires." },
      { type: 'p', text: "You may also complain to your data protection authority. Please contact us first so we can try to resolve the issue directly." },
    ],
  },
  {
    id: "children-and-automation",
    title: "Children and automated decisions",
    blocks: [
      { type: 'p', text: "Our site and services are for businesses and are not directed at children. We do not knowingly collect data from children." },
      { type: 'p', text: "We do not make decisions about you based solely on automated processing that produce legal or similarly significant effects through this website. Outbound targeting and signal scoring in client engagements operate under client instructions and human approval of lists and copy before launch." },
    ],
  },
  {
    id: "changes-and-contact",
    title: "Changes and contact",
    blocks: [
      { type: 'p', text: "We will post updates on this page and change the last updated date. Material changes to client processing will be notified to affected clients as required by the written agreement and applicable law." },
      { type: 'p', text: "Privacy questions and rights requests: adugbovictory@aeostrata.com." },
    ],
  }
]

export default function LegalPage() {
  return (
    <div className={styles.legalPage}>
      <main className={styles.legalMain}>
        <div className={styles.legalHeader}>
          <div className={styles.legalBadge}>LEGAL DOCUMENT</div>
          <h1 className={styles.legalTitle}>Privacy Policy</h1>
          <p className={styles.legalMeta}>Last updated: 22 December 2026 · Strata Engineering and Ventures</p>
          <p className={styles.legalLead}>This policy explains what personal data Strata collects through aeostrata.com, teardown intake and client engagements, why, and your choices. Strata runs engagements inside accounts you own. Your data stays yours, client work is kept separate, and we collect only what we need to assess fit, deliver the work, and invoice it. This introduction is a summary only. The clauses below govern.</p>
          <div className={styles.legalAlert}>
            <span className={styles.legalAlertIcon}>!</span>
            <span>We do not sell personal data, we do not ask for passwords, and client data is never shared across clients.</span>
          </div>
        </div>

        <nav className={styles.legalToc} aria-label="Sections">
          <a href="#who-controls">01 Who controls your data</a>
          <a href="#what-we-collect">02 What we collect</a>
          <a href="#intake-form">03 How the intake form works</a>
          <a href="#why-we-use">04 Why we use it</a>
          <a href="#lawful-bases">05 Lawful bases</a>
          <a href="#prospect-data">06 Prospect data in client engagements</a>
          <a href="#sharing">07 Sharing and processors</a>
          <a href="#transfers">08 International transfers</a>
          <a href="#retention">09 Retention</a>
          <a href="#security">10 Security</a>
          <a href="#cookies">11 Cookies and analytics</a>
          <a href="#your-rights">12 Your rights</a>
          <a href="#children-and-automation">13 Children and automated decisions</a>
          <a href="#changes-and-contact">14 Changes and contact</a>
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
          <Link href="/terms">Terms of Service →</Link>
          <Link href="/">← Back to Strata</Link>
        </div>
      </main>
    </div>
  )
}
