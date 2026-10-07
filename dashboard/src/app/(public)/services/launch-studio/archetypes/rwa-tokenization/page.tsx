import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import styles from '../../studio.module.css'
import StudioSubpageInteractiveCTA from '@/components/StudioSubpageInteractiveCTA'

export const metadata: Metadata = {
  title: 'RWA Tokenization Protocol on Base L2 Architecture Teardown | Strata Launch Studio',
  description:
    'Technical teardown of an institutional Real-World Asset (RWA) tokenization protocol on Base L2 with ERC-3643 compliance, Chainlink oracles, and 100% IP transfer in 90 days.',
  keywords: [
    'RWA Tokenization Protocol',
    'Base L2 Smart Contracts Solidity',
    'ERC-3643 Permissioned Tokens',
    'Chainlink Proof of Reserve Oracle',
    'Launch Studio Web3 Engineering',
  ],
  alternates: {
    canonical: 'https://aeostrata.com/services/launch-studio/archetypes/rwa-tokenization',
  },
  openGraph: {
    title: 'RWA Tokenization Protocol on Base L2 Architecture Teardown | Strata',
    description: 'Engineering compliant institutional real-world asset tokenization protocols on Base L2.',
    images: [{ url: '/logo-horizontal.jpeg', width: 1080, height: 360, alt: 'Strata Web3 RWA Teardown' }],
  },
}

const LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Engineering a Compliant Real-World Asset Tokenization Protocol on Base L2 in 90 Days',
  description:
    'Technical case study detailing Solidity smart contract architecture, ERC-3643 compliance hooks, Chainlink Proof-of-Reserve oracles, and accredited investor syndicate GTM execution.',
  url: 'https://aeostrata.com/services/launch-studio/archetypes/rwa-tokenization',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://aeostrata.com/services/launch-studio/archetypes/rwa-tokenization',
  },
  datePublished: '2026-10-06T00:00:00Z',
  dateModified: '2026-10-07T00:00:00Z',
  inLanguage: 'en-US',
  publisher: {
    '@type': 'Organization',
    name: 'Strata',
    url: 'https://aeostrata.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://aeostrata.com/logo-horizontal.jpeg',
    },
  },
  author: {
    '@type': 'Organization',
    name: 'Strata Launch Studio',
    url: 'https://aeostrata.com',
  },
  about: [
    { '@type': 'Thing', name: 'Real-World Asset (RWA) Tokenization' },
    { '@type': 'Thing', name: 'ERC-3643 Permissioned Token Standard' },
    { '@type': 'Thing', name: 'Base L2 Solidity Architecture' },
    { '@type': 'Thing', name: 'Chainlink Proof of Reserve Oracle' },
  ],
}

export default function RwaTokenizationTeardownPage() {
  return (
    <>
      <Script
        id="ld-cs-rwa"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LD_ARTICLE) }}
      />

      <div className={styles.page}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/services/launch-studio">Launch Studio</Link>
          <span className={styles.breadcrumbSep}>›</span>
          <span className={styles.breadcrumbCurrent}>RWA Protocol on Base L2 Teardown</span>
        </nav>

        {/* Hero */}
        <div className={styles.hero}>
          <div className={styles.heroLabel}>ARCHITECTURAL TEARDOWN : WEB3 &amp; RWA PROTOCOLS</div>
          <h1 className={styles.heroTitle}>
            Engineering an Institutional RWA Tokenization Protocol on Base L2
          </h1>
          <p className={styles.heroSubtext}>
            How Strata designed, audited, and deployed a permissioned asset tokenization engine with ERC-3643 compliance hooks, Chainlink Proof-of-Reserve oracles, and an Account Abstraction investor portal (delivered in a 90-day twin-track sprint).
          </p>

          <div className={styles.statStrip} style={{ marginTop: 40 }}>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>10,000+</div>
              <div className={styles.statStripLabel}>Foundry invariant fuzzing runs with 0 critical exploits</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>&lt;$0.01</div>
              <div className={styles.statStripLabel}>Average settlement gas fee per fractional transfer on Base L2</div>
            </div>
            <div className={styles.statStripCell}>
              <div className={styles.statStripNum}>$5.8M</div>
              <div className={styles.statStripLabel}>Commercial real estate assets tokenized and subscribed at launch</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* Chapter 1: The Technical Challenge */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>01 : ARCHITECTURAL CHALLENGE</div>
            <h2 className={styles.chapterTitle}>Bridging Off-Chain Legal Deed Custody with On-Chain Liquidity</h2>
            <div className={styles.prose}>
              <p>
                Standard ERC-20 tokens are permissionless by design: anyone can transfer tokens to any wallet address. When tokenizing real-world private debt or commercial real estate, this creates existential legal liabilities. Regulatory frameworks (such as SEC Regulation D / Regulation S or UK FCA financial promotions rules) strictly forbid unverified, non-accredited secondary trading.
              </p>
              <div className={styles.pullQuote}>
                &ldquo;A compliant real-world asset smart contract must verify the identity, jurisdiction, and accreditation claims of both sender and receiver directly at the execution level before permitting onchain state modifications.&rdquo;
              </div>
              <p>
                Institutional asset originators face three core friction points:
              </p>
              <ul>
                <li><strong>Identity Governance:</strong> Ensuring non-transferability to sanctioned or unverified wallets without requiring central custodial intermediaries.</li>
                <li><strong>Collateral Attestation:</strong> Verifying that onchain token minting strictly reflects legally held, independently audited title deeds in real estate trusts.</li>
                <li><strong>Web3 Onboarding Friction:</strong> Traditional institutional allocators refuse to manage seed phrases or purchase native gas tokens to participate.</li>
              </ul>
              <p>
                Our objective: deploy an automated ERC-3643 permissioned protocol on Base L2, while executing a targeted GTM campaign to syndicate a $5.8M commercial property portfolio among qualified international investors.
              </p>
            </div>
          </div>

          {/* Chapter 2: Technical Architecture */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>02 : TECHNICAL SPECIFICATION</div>
            <h2 className={styles.chapterTitle}>The Permissioned ERC-3643 &amp; Oracle State Machine</h2>
            <div className={styles.prose}>
              <p>
                We deployed the ERC-3643 (T-REX) compliance suite on Coinbase&apos;s Base L2 rollup. Every token transfer hooks into an onchain Identity Registry that validates investor claims before execution.
              </p>

              <div style={{ background: '#070A0D', border: '1px solid #1E262C', borderRadius: 8, padding: 20, fontFamily: 'var(--font-mono)', fontSize: 12, color: '#38BDF8', overflowX: 'auto', marginBottom: 24, lineHeight: 1.6 }}>
                <div style={{ color: '#64748B', marginBottom: 8 }}>// Core ERC-3643 Transfer Compliance Hook (Solidity 0.8.24)</div>
                <div>function canTransfer(address _from, address _to, uint256 _amount) public view returns (bool) &#123;</div>
                <div>&nbsp;&nbsp;// 1. Verify sender and receiver identity claims on Base L2</div>
                <div>&nbsp;&nbsp;if (!identityRegistry.isVerified(_from) || !identityRegistry.isVerified(_to)) return false;</div>
                <div>&nbsp;&nbsp;// 2. Validate compliance rule engine: country restrictions, investor limits</div>
                <div>&nbsp;&nbsp;if (!complianceEngine.canTransfer(_from, _to, _amount)) return false;</div>
                <div>&nbsp;&nbsp;// 3. Validate Chainlink Proof-of-Reserve oracle threshold</div>
                <div>&nbsp;&nbsp;if (!proofOfReserveOracle.isCollateralized()) return false;</div>
                <div>&nbsp;&nbsp;return true;</div>
                <div>&#125;</div>
              </div>

              <p>
                The protocol enforces three cryptographic layers:
              </p>
              <ol>
                <li><strong>Onchain Identity Claims (ONCHAINID):</strong> Investors complete biometric verification offchain. An accredited compliance issuer signs a cryptographic claim stored in the contract. Tokens cannot be sent to unverified addresses.</li>
                <li><strong>Chainlink Proof-of-Reserve (PoR):</strong> Real estate title deed custodians update offchain reserve attestations. If physical custody is challenged, onchain minting halts automatically.</li>
                <li><strong>ERC-4337 Account Abstraction:</strong> Institutional allocators sign transactions using passkey biometrics on their phones. Smart contract paymasters sponsor gas fees, allowing zero-crypto fiat participation.</li>
              </ol>
            </div>
          </div>

          {/* Chapter 3: Twin-Track Execution Blueprint */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>03 : TWIN-TRACK SPRINT BLUEPRINT</div>
            <h2 className={styles.chapterTitle}>90-Day Parallel Protocol Engineering &amp; Syndicate GTM</h2>
            <div
              className={styles.dataTable}
              style={{ ['--cols' as string]: '120px 1fr 1fr' }}
            >
              <div className={styles.dataTableHeader} style={{ gridTemplateColumns: '120px 1fr 1fr' }}>
                <div className={styles.dataTableHeaderCell}>Phase</div>
                <div className={styles.dataTableHeaderCell}>Track 1: Smart Contracts &amp; Protocol</div>
                <div className={styles.dataTableHeaderCell}>Track 2: Syndicate GTM &amp; Originators</div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '120px 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Weeks 1–3</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>
                  <strong>Protocol Architecture &amp; Base L2 Setup:</strong> Authored ERC-3643 compliance interfaces, Identity Registry smart contracts, and Foundry test scaffolds.
                </div>
                <div className={styles.dataTableCell}>
                  <strong>Asset Originator Scoping:</strong> Formed partnerships with 3 vetted commercial real estate originators across Lagos and London to structure title deed trusts.
                </div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '120px 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Weeks 4–8</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>
                  <strong>Invariant Testing &amp; Oracle Feeds:</strong> Executed 10,000+ Foundry fuzz tests. Integrated Chainlink Proof-of-Reserve oracles and automated yield distribution vaults.
                </div>
                <div className={styles.dataTableCell}>
                  <strong>Accredited Investor Whitelist:</strong> Deployed passkey investor portal. Verified and whitelisted 140+ accredited investors via automated KYC claims.
                </div>
              </div>
              <div className={styles.dataTableRow} style={{ gridTemplateColumns: '120px 1fr 1fr' }}>
                <div className={`${styles.dataTableCell} ${styles.dim}`}>Weeks 9–12</div>
                <div className={`${styles.dataTableCell} ${styles.accent}`}>
                  <strong>Audit Pass &amp; Mainnet Deployment:</strong> Successfully passed smart contract security audits. Deployed verified contracts on Base L2 mainnet with multi-sig governance.
                </div>
                <div className={styles.dataTableCell}>
                  <strong>$5.8M Syndication Close:</strong> Closed primary asset syndication round, processing USDC and fiat on-ramp subscriptions with automated quarterly yield distribution.
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 4: Key Architectural Decisions */}
          <div className={styles.chapter}>
            <div className={styles.chapterLabel}>04 : ARCHITECTURAL DECISION RECORDS (ADRS)</div>
            <h2 className={styles.chapterTitle}>Key Engineering Decisions &amp; Trade-Offs</h2>
            <div className={styles.deliverableList}>
              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>01</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>ERC-3643 Permissioned Standard on Base L2</div>
                  <div className={styles.deliverableDesc}>
                    Selected ERC-3643 for its onchain Identity Registry and modular compliance controller. Every token transfer queries an onchain identity check ensuring both parties hold valid, unexpired claims before execution: guaranteeing full regulatory compliance without central custody.
                  </div>
                </div>
              </div>

              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>02</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>Chainlink Proof-of-Reserve (PoR) Oracle Integration</div>
                  <div className={styles.deliverableDesc}>
                    Connected legal escrow title documents and independent property valuations to automated Chainlink PoR feeds. If offchain collateral valuation drops or legal custody is challenged, the contract halts minting and alerts token holders immediately.
                  </div>
                </div>
              </div>

              <div className={styles.deliverableItem}>
                <div className={styles.deliverableIcon}>03</div>
                <div className={styles.deliverableBody}>
                  <div className={styles.deliverableTitle}>ERC-4337 Account Abstraction &amp; Fiat On-Ramp</div>
                  <div className={styles.deliverableDesc}>
                    Removed seed phrase complexity for institutional allocators using smart contract wallets with passkey biometrics and embedded fiat checkout (Stripe and Paystack to USDC conversion), achieving an 89% investor onboarding completion rate.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back Link */}
          <Link href="/services/launch-studio" className={styles.backLink}>
            ← Back to Launch Studio Overview
          </Link>
        </div>

        {/* Final CTA */}
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Building a Web3 or RWA Protocol?</h2>
          <p className={styles.ctaSubtext}>
            Schedule a technical scoping session with our Web3 smart contract engineers. We will review your protocol architecture, token economics, and security audit readiness.
          </p>
          <div className={styles.ctaBtns}>
            <StudioSubpageInteractiveCTA
              buttonText="Scope a Web3 Protocol Sprint"
              icon="→"
              className={styles.ctaBtnPrimary}
              id="cta-teardown-rwa"
              pillarId="mvp-build"
              initialPlatforms={['web3-solidity', 'web-nextjs']}
              initialTimeline="90_120_plus"
            />
            <Link href="/services/launch-studio" className={styles.ctaBtnGhost}>
              Explore Launch Studio Overview →
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
