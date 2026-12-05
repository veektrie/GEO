"use client";

import React from "react";
import Link from "next/link";
import Script from "next/script";
import styles from "./pricing.module.css";
import landingStyles from "@/app/landing.module.css";
import StudioEstimator from "@/components/StudioEstimator";
import { PRICING_PAGE_FAQS, generateFaqSchema } from "@/data/faqs";

// ─── Canonical 5 Offers (Exact Order) ─────────────────────────────────────────

interface CanonicalOffer {
  order: string;
  id: string;
  name: string;
  price: string;
  recommendedLabel?: string;
  priceSubnote?: string;
  duration: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
  pendingNote?: string;
}

const CANONICAL_OFFERS: CanonicalOffer[] = [
  {
    order: "01",
    id: "teardown",
    name: "24-Hour GTM Teardown",
    price: "No price stated",
    duration: "One business day",
    summary:
      "Written teardown delivered in one business day. Names the most visible structural leaks across Strata's eight nodes and states whether a deeper audit is warranted.",
    highlights: [
      "Single entry point to all Strata engagements",
      "Written leak review across Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, and Revenue",
      "Clear written outcome stating the next step",
    ],
    ctaLabel: "Book Your 24-Hour GTM Teardown",
    ctaHref: "/#diagnostic-form",
  },
  {
    order: "02",
    id: "diagnostic",
    name: "Diagnostic Audit",
    price: "$3,000",
    duration: "Two to three weeks",
    summary:
      "Paid entry point to all GTM work. Reviews pipeline data, win and loss patterns, ICP fit, pricing, and activation leakage. Delivers a prioritised friction ledger.",
    highlights: [
      "Full pipeline, win/loss, ICP, pricing, and activation audit",
      "Prioritised friction ledger tagged by architectural pillar",
      "Exact fixed fee for GTM Build quoted inside the audit",
    ],
    ctaLabel: "Read Diagnostic Scope",
    ctaHref: "/services/gtm-engineering/diagnostic",
  },
  {
    order: "03",
    id: "build",
    name: "GTM Build",
    price: "Starting at $15,000",
    recommendedLabel: "Recommended price, to be costed before publication",
    priceSubnote: "Exact fixed fee quoted in the audit",
    duration: "Eight to thirteen weeks",
    featured: true,
    summary:
      "Three structural pillars: Category Positioning, RevOps Automation, and Autonomous AEO. Handover of full operational ownership, plus AEO deployment with ninety days of managed operation included.",
    highlights: [
      "Category Positioning, RevOps Automation, and Autonomous AEO",
      "AEO pipeline: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, Headless CMS Deployment, plus link maintenance",
      "Full operational ownership handover at close; ninety days of managed AEO operation included",
      "Day 91 onward: client owns all deployed assets and operates them paying own API costs, or continues on Fractional retainer; no separate software fee",
    ],
    pendingNote:
      "The autonomous AEO pipeline runs in sequence: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, and Headless CMS Deployment, plus automated internal link maintenance on every publish. I deploy the pipeline and measure citation lift on your site. After ninety days of managed operation, you own the deployed assets (schema, content, CMS integrations, and engine configuration) and operate them paying your own API costs, or continue on the Fractional GTM Engineer retainer. No separate software fee exists.",
    ctaLabel: "Explore GTM Engineering",
    ctaHref: "/services/gtm-engineering",
  },
  {
    order: "04",
    id: "fractional",
    name: "Fractional GTM Engineer",
    price: "$5,000 per month",
    recommendedLabel: "Recommended price, to be costed before publication",
    duration: "Fixed three-month term, renewable only by a new written agreement",
    summary:
      "Available only after a GTM Build. Terminal continuity for a system Strata built, on a fixed three-month term with zero indefinite retainers.",
    highlights: [
      "Available exclusively to GTM Build graduates",
      "Ongoing execution and weekly operating cadence on the system Strata built",
      "Fixed three-month term, renewable only by a new written agreement",
    ],
    ctaLabel: "Review Engagement Models",
    ctaHref: "/services/gtm-engineering/engagement-models",
  },
  {
    order: "05",
    id: "launch-package",
    name: "Launch Package",
    price: "from $7,500",
    recommendedLabel: "Recommended price, to be costed before publication",
    duration: "Four to six weeks",
    summary:
      "For pre-product founders. Bespoke website plus market intelligence dossier plus a ninety-day Africa-first acquisition roadmap. Zero percent equity, against accelerators taking seven to fifteen percent at pre-seed.",
    highlights: [
      "Bespoke website, commercial copywriting, AEO structured data graph, CMS integration, and 100 percent code and domain ownership handoff",
      "Market intelligence dossier and ninety-day Africa-first acquisition roadmap",
      "Zero percent equity, against accelerators taking seven to fifteen percent at pre-seed",
      "Includes the AEO structured data graph on the website, not the managed engine; a Launch client who wants the managed engine takes the GTM path after a validated MVP",
    ],
    ctaLabel: "Explore Launch Package",
    ctaHref: "/services/launch-studio",
  },
];

const OFFER_TABLE_ROWS = [
  {
    offer: "1. 24-Hour GTM Teardown",
    price: "No price stated",
    duration: "One business day",
    scope: "Written review naming the most visible structural leaks and whether a deeper audit is warranted.",
  },
  {
    offer: "2. Diagnostic Audit",
    price: "$3,000",
    duration: "Two to three weeks",
    scope: "Paid entry point to all GTM work. Reviews pipeline data, win/loss patterns, ICP fit, pricing, activation leakage; delivers a prioritised friction ledger.",
  },
  {
    offer: "3. GTM Build",
    price: "Starting at $15,000 (Recommended price, to be costed before publication; exact fixed fee quoted in the audit)",
    duration: "Eight to thirteen weeks",
    scope: "Category positioning, RevOps automation, autonomous AEO (90 days managed operation included, then full Day 91 ownership with no separate software fee).",
  },
  {
    offer: "4. Fractional GTM Engineer",
    price: "$5,000 per month (Recommended price, to be costed before publication)",
    duration: "Fixed three-month term, renewable only by a new written agreement",
    scope: "Terminal continuity for a system Strata built. Available only after a GTM Build.",
  },
  {
    offer: "5. Launch Package",
    price: "from $7,500 (Recommended price, to be costed before publication)",
    duration: "Four to six weeks",
    scope: "Pre-product founders. Bespoke website, commercial copywriting, AEO structured data graph, CMS integration, 100 percent code/domain ownership, market dossier, 90-day Africa-first roadmap. 0% equity.",
  },
];

const LD_FAQ = generateFaqSchema(PRICING_PAGE_FAQS);

// ─── FAQ Item (Semantic Native Details) ───────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className={styles.faqItem}>
      <summary className={styles.faqBtn}>
        <span className={styles.faqQ}>{q}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={styles.faqChevron}
          style={{ flexShrink: 0 }}
        >
          <path d="M4 6L8 10L12 6" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <p className={styles.faqA}>{a}</p>
    </details>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  return (
    <main className={styles.main}>
      <div className="container">
        {/* ── Header ── */}
        <header className={styles.header}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Pricing | Capital Allocation.</span>
          </div>
          <h1 className={`display-xl ${styles.heroTitle}`}>Zero Indefinite Retainers.</h1>
          <p className={styles.heroSub}>
            Five structured engagements in exact progression, each with a defined scope and duration. Every engagement begins with a 24-Hour GTM Teardown.
          </p>
        </header>

        {/* ── Canonical 5 Offers Grid ── */}
        <section
          aria-label="Canonical Offerings"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: "20px",
            marginBottom: "64px",
          }}
        >
          {CANONICAL_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className={`${styles.card} ${offer.featured ? styles.cardTarget : ""}`}
            >
              {offer.featured && <div className={styles.badge}>Core Architecture</div>}
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  color: "var(--accent)",
                  marginBottom: "8px",
                }}
              >
                OFFER {offer.order} · {offer.duration.toUpperCase()}
              </div>
              <h2 className={styles.planName}>{offer.name}</h2>

              <div className={styles.priceRow} style={{ flexDirection: "column", gap: "4px", marginBottom: "12px" }}>
                <span className={styles.priceNum} style={{ fontSize: "28px" }}>
                  {offer.price}
                </span>
                {offer.recommendedLabel && (
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "var(--accent)",
                      lineHeight: 1.4,
                    }}
                  >
                    {offer.recommendedLabel}
                  </span>
                )}
                {offer.priceSubnote && (
                  <span className={styles.billingNote} style={{ margin: 0 }}>
                    {offer.priceSubnote}
                  </span>
                )}
              </div>

              <p className={styles.planTagline} style={{ color: "var(--text-secondary)", marginBottom: "16px" }}>
                {offer.summary}
              </p>

              {/* [PENDING VICTORY APPROVAL] */}
              {offer.pendingNote && (
                <div
                  style={{
                    background: "rgba(212, 255, 0, 0.05)",
                    border: "1px solid rgba(212, 255, 0, 0.18)",
                    borderRadius: "10px",
                    padding: "12px 14px",
                    fontSize: "12.5px",
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                    marginBottom: "16px",
                  }}
                >
                  {offer.pendingNote}
                </div>
              )}

              <Link
                href={offer.ctaHref}
                className={`${styles.cta} ${offer.featured ? styles.ctaPrimary : styles.ctaGhost}`}
              >
                {offer.ctaLabel} &rarr;
              </Link>

              <div className={styles.cardDivider} />

              <ul className={styles.featureList}>
                {offer.highlights.map((item) => (
                  <li key={item} className={styles.featureItem}>
                    <span className={styles.pCheck}>&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        {/* ── Canonical Offer Path & Day 91 Distinction ── */}
        {/* [PENDING VICTORY APPROVAL] */}
        <section
          className={landingStyles.engagementCard}
          style={{ marginBottom: "80px" }}
          aria-label="Canonical Offer Path and Ownership Rules"
        >
          <div className={styles.sectionLabel} style={{ justifyContent: "flex-start", marginBottom: "12px" }}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Canonical Offer Path &amp; Asset Ownership</span>
          </div>
          <h2 className="display-lg" style={{ marginBottom: "16px" }}>
            How the Five Engagements Connect.
          </h2>
          <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "16px" }}>
            Every engagement enters through the 24-Hour GTM Teardown, which routes either to the Diagnostic Audit or, for pre-product founders, to the Launch Package. From the Diagnostic Audit, qualifying teams move to the GTM Build, and at Build handover may continue into the Fractional GTM Engineer retainer. The Fractional retainer is terminal continuity for a system Strata built, on a fixed three-month term renewed only by a new written three-month agreement. A Launch Package graduate who later wants ongoing help takes the teardown again once they have a validated MVP, then the Diagnostic Audit, then the GTM Build.
          </p>
          <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.75, margin: 0 }}>
            Inside the GTM Build, the autonomous AEO pipeline runs in sequence: Competitor Extraction, Semantic Triangulation, JSON-LD Schema Injection, and Headless CMS Deployment, plus automated internal link maintenance on every publish. I deploy the pipeline and measure citation lift on your site. After ninety days of managed operation, the client owns the deployed assets (schema, content, CMS integrations, and engine configuration) and operates them paying their own API costs, or continues on the Fractional retainer. No separate software fee exists. The Launch Package includes the AEO structured data graph on the website, not the managed engine; a Launch client who wants the managed engine takes the GTM path after a validated MVP.
          </p>
        </section>

        <div className={styles.divider} />

        {/* ── 8 Nodes, Counting Rule & Decision Table ── */}
        <section className={styles.tableSection} aria-label="Teardown Decision Table">
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Single Entry Point &amp; Decision Table</span>
          </div>
          <h2 className="display-lg" style={{ marginBottom: "16px" }}>
            How the 24-Hour GTM Teardown Decides the Next Step.
          </h2>
          <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "16px" }}>
            <strong>Eight nodes:</strong> Market, Positioning, ICP, Acquisition, Conversion, Activation, Retention, Revenue. <strong>Counting rule:</strong> one leak is one named gap against one node, counted at most once per node (maximum eight). Example: &ldquo;Positioning node: the homepage doesn&apos;t state who the product is for&rdquo; counts as one leak.
          </p>
          {/* [PENDING VICTORY APPROVAL] */}
          <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "28px" }}>
            Stage is checked before leak count, producing four written endings under three rules: (a) pre-product founders with no validated MVP receive the Launch Package (from $7,500, Recommended price, to be costed before publication; four to six weeks; valid 14 days via [Booking link to be supplied by Victory]), regardless of leak count; (b) validated-MVP companies at Seed to Series B have their leaks counted: 3 or more leaks unlock the Diagnostic Audit ($3,000, two to three weeks, valid 7 days via [Booking link to be supplied by Victory]), while fewer than 3 leaks close with a plain statement that no audit is warranted and no offer; and (c) validated-MVP companies outside Seed to Series B (pre-seed with an MVP, Series C or later, or enterprise) receive a plain statement that they are not a fit for the current menu and close with no offer.
          </p>

          <div className={styles.tableWrapper} style={{ marginBottom: "32px" }}>
            <table className={styles.table} role="table">
              <thead>
                <tr className={styles.tableHeadRow}>
                  <th className={styles.tableHeadFeature}>Rule &amp; Stage</th>
                  <th className={styles.tableHeadPlan}>Leak Count</th>
                  <th className={styles.tableHeadPlan}>Written Ending &amp; Offer</th>
                  <th className={styles.tableHeadPlan}>Validity &amp; Link</th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.tableRow}>
                  <td className={styles.tableCellLabel} style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                    Rule (a): Pre-product, no validated MVP
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.tableCellText}>Regardless of leak count</span>
                  </td>
                  <td className={styles.tableCell} style={{ textAlign: "left" }}>
                    <span className={styles.tableCellText}>
                      Launch Package: from $7,500 (Recommended price, to be costed before publication), four to six weeks, 0% equity.
                    </span>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.tableCellText}>14 days · [Booking link to be supplied by Victory]</span>
                  </td>
                </tr>
                <tr className={styles.tableRow}>
                  <td className={styles.tableCellLabel} style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                    Rule (b): Validated MVP, Seed to Series B
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.tableCellText}>3 or more leaks</span>
                  </td>
                  <td className={styles.tableCell} style={{ textAlign: "left" }}>
                    <span className={styles.tableCellText}>
                      Diagnostic Audit at $3,000, two to three weeks.
                    </span>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.tableCellText}>7 days · [Booking link to be supplied by Victory]</span>
                  </td>
                </tr>
                <tr className={styles.tableRow}>
                  <td className={styles.tableCellLabel} style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                    Rule (b): Validated MVP, Seed to Series B
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.tableCellText}>Fewer than 3 leaks</span>
                  </td>
                  <td className={styles.tableCell} style={{ textAlign: "left" }}>
                    <span className={styles.tableCellText}>
                      Plain statement that no audit is warranted; close with no offer.
                    </span>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.tableCellText}>No offer</span>
                  </td>
                </tr>
                <tr className={styles.tableRow}>
                  <td className={styles.tableCellLabel} style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                    Rule (c): Validated MVP outside Seed to Series B
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.tableCellText}>Not counted</span>
                  </td>
                  <td className={styles.tableCell} style={{ textAlign: "left" }}>
                    <span className={styles.tableCellText}>
                      Plain statement not a fit for current menu (pre-seed with MVP, Series C or later, enterprise); close with no offer.
                    </span>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.tableCellText}>No offer</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={landingStyles.engagementCard}>
            <h3 style={{ margin: "0 0 10px", fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
              Audit-to-Build Five-Item Rule &amp; Build-to-Fractional Handover
            </h3>
            <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.75, margin: "0 0 10px" }}>
              Inside the Diagnostic Audit, every friction ledger item is tagged to one pillar: <strong>Category Positioning</strong> (ICP fit, pricing), <strong>RevOps Automation</strong> (pipeline data, win/loss patterns, activation leakage), or <strong>Autonomous AEO</strong> (discoverability, schema, answer-engine visibility). 5 or more items across 2 or more pillars unlocks the <strong>GTM Build</strong> at the fixed fee quoted in the audit (valid 14 days via [Booking link to be supplied by Victory]). 5 or more items in only 1 pillar does NOT trigger the Build. 4 items spread across all 3 pillars does NOT trigger the Build. Otherwise the founder keeps the ledger and a fix list to run themselves and the engagement closes.
            </p>
            <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.75, margin: 0 }}>
              At GTM Build handover, qualifying clients are offered the <strong>Fractional GTM Engineer</strong> retainer at $5,000 per month (Recommended price, to be costed before publication) on a fixed three-month term, renewable only by a new written agreement.
            </p>
          </div>
        </section>

        <div className={styles.divider} />

        {/* ── Summary Table of the 5 Offers ── */}
        <section className={styles.tableSection}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Offer Menu Summary</span>
          </div>
          <h2 className="display-lg" style={{ marginBottom: "48px" }}>
            All five engagements, in order.
          </h2>

          <div className={styles.tableWrapper}>
            <table className={styles.table} role="table">
              <thead>
                <tr className={styles.tableHeadRow}>
                  <th className={styles.tableHeadFeature}>Offer</th>
                  <th className={styles.tableHeadPlan}>Price</th>
                  <th className={styles.tableHeadPlan}>Duration</th>
                  <th className={styles.tableHeadPlan}>Scope &amp; Terms</th>
                </tr>
              </thead>
              <tbody>
                {OFFER_TABLE_ROWS.map((row) => (
                  <tr key={row.offer} className={styles.tableRow}>
                    <td className={styles.tableCellLabel} style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                      {row.offer}
                    </td>
                    <td className={styles.tableCell}>
                      <span className={styles.tableCellText}>{row.price}</span>
                    </td>
                    <td className={styles.tableCell}>
                      <span className={styles.tableCellText}>{row.duration}</span>
                    </td>
                    <td className={styles.tableCell} style={{ textAlign: "left" }}>
                      <span className={styles.tableCellText}>{row.scope}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className={styles.divider} />

        {/* ── Launch Package Scope Estimator ── */}
        <section style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <div className={`${styles.sectionLabel} ${styles.centered}`}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Pre-Product Founders</span>
          </div>
          <h2 className={`display-lg ${styles.centeredText}`} style={{ marginBottom: 12 }}>
            Launch Package Scope Estimator
          </h2>
          <p className={`${styles.faqIntro} ${styles.centeredText} ${styles.centeredBlock}`} style={{ marginBottom: 32 }}>
            Pre-product founders enter via the 24-Hour GTM Teardown into the Launch Package (from $7,500: Recommended price, to be costed before publication; four to six weeks; zero percent equity).
          </p>
          <StudioEstimator />
        </section>

        <div className={styles.divider} />

        {/* ── FAQ ── */}
        <section className={styles.faqSection}>
          <div className={`${styles.sectionLabel} ${styles.centered}`}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>Common Questions</span>
          </div>
          <h2 className={`display-lg ${styles.centeredText}`} style={{ marginBottom: "8px" }}>
            Got questions?
          </h2>
          <p className={`${styles.faqIntro} ${styles.centeredText} ${styles.centeredBlock}`}>
            Everything you need to know about Strata&apos;s five engagements and pricing terms.
          </p>
          <div className={styles.faqList}>
            {PRICING_PAGE_FAQS.map((faq) => (
              <FaqItem key={faq.id} q={faq.question} a={faq.answer} />
            ))}
          </div>
          <div style={{ marginTop: 32, textAlign: "center" }}>
            <Link href="/faq" style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--accent)", textDecoration: "none" }}>
              View All Platform &amp; Practice FAQs in Knowledge Base →
            </Link>
          </div>
        </section>

        {/* FAQ JSON-LD Schema */}
        <Script
          id="pricing-faq-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_FAQ) }}
        />
      </div>
    </main>
  );
}
