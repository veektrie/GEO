'use client'

import styles from './landing.module.css'
import SiteNav from '@/components/SiteNav'
import SolarHero from '@/components/SolarHero'
import LeakSystemSection from '@/components/LeakSystemSection'
import ProofSection from '@/components/ProofSection'
import EngagementSection from '@/components/EngagementSection'
import FitSection from '@/components/FitSection'
import HomeFaqSection from '@/components/HomeFaqSection'
import { generateFaqSchema, getFeaturedFaqs } from '@/data/faqs'
import SiteFooter from '@/components/SiteFooter'
import TeardownFormSection from '@/components/TeardownFormSection'
import ClosingCtaBand from '@/components/ClosingCtaBand'
import { jsonLd } from '@/lib/jsonLd'
import { ORG_ID } from '@/lib/seo'

// Homepage order after the 20 December 2026 upgrade. Diagnostic, FAQ and
// fit appear once each, in the sections below. Regression check on every
// homepage-affecting merge: full homepage text extraction must show zero
// hits for the retired pre-upgrade section headings.
function LandingPageContent() {
  return (
    <div className={styles.main}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <main id="main">

      {/* Hero variant B, strata terraces, centered, logo carousel */}
      <SolarHero />

      {/* Leak to system diagram, approved mock 2026-12-20 */}
      <LeakSystemSection />

      {/* Proof you can inspect, approved mock 2026-12-20 */}
      <ProofSection />

      {/* How an engagement runs, approved final mock 2026-12-20 */}
      <EngagementSection />

      {/* Fit and not fit, approved combined mock 2026-12-20 */}
      <FitSection />

      {/* FAQ, featured five, approved mock 2026-12-20 */}
      <HomeFaqSection />

      {/* Final teardown form, approved mock 2026-12-20 */}
      <TeardownFormSection />

      {/* Closing CTA band near footer, separate from form, approved option B */}
      <ClosingCtaBand />
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(LD_HOME_FAQ) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(LD_HOME_SERVICE) }}
      />
    </div>
  )
}

const LD_HOME_FAQ = generateFaqSchema(getFeaturedFaqs())

const LD_HOME_SERVICE = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: 'Strata',
  url: 'https://www.aeostrata.com',
  description:
    'Signal-based outbound systems for B2B SaaS, fintech and cross-border payments teams, built by the Strata GTM engineering team.',
  areaServed: 'Global',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Strata engagement models',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'GTM Teardown',
          url: 'https://www.aeostrata.com/#diagnostic-form',
          description:
            'Written review naming the most visible pipeline leaks and stating whether a deeper diagnostic audit is warranted.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'GTM Architecture Plan',
          url: 'https://www.aeostrata.com/pricing',
          description:
            'Scoped, fixed plan priced after fit check. ICP, signals, stack, sequences and measurement, mapped to your accounts.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Diagnostic',
          url: 'https://www.aeostrata.com/services/gtm-engineering/diagnostic',
          description:
            'Two to three weeks. Reviews pipeline data, ICP fit and leakage, delivering a prioritised friction ledger. Fixed fee $3,000.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'GTM Build',
          url: 'https://www.aeostrata.com/services/gtm-engineering',
          description:
            'Eight to thirteen weeks building targeting, enrichment, sending infrastructure, personalisation checks and HubSpot RevOps wiring, with full ownership handover.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Fractional GTM Engineering',
          url: 'https://www.aeostrata.com/services/gtm-engineering/engagement-models',
          description:
            'Fixed three-month term, available only after a GTM Build, renewable only by a new written agreement.',
        },
      },
    ],
  },
}

export default function LandingPage() {
  return <LandingPageContent />
}
