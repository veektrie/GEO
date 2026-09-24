'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './SolarHero.module.css';

// ── Panel: Pipeline (default) ─────────────────────────────────────────────────
function PipelinePanel() {
  return (
    <motion.div
      key="pipeline"
      className={styles.mockBody}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className={styles.bodyTitle}>Revenue Engine</h2>

      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Pipeline Value</div>
          <div className={styles.statValue}>
            $2.4M <span className={styles.statUnitUp}>↑ 12%</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Active Deals</div>
          <div className={styles.statValue}>
            142 <span className={styles.statUnitUp}>↑ 5%</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Win Rate</div>
          <div className={styles.statValue}>28%</div>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.consumptionCard}>
          <div className={styles.cardHeader}>
            <h3>Lead Velocity</h3>
            <div className={styles.pillBadge}>Last 30 Days</div>
          </div>
          <div className={styles.chartPlaceholder}>
            <div className={styles.chartBarWrapper}><div className={styles.chartBar} style={{ height: '30%' }} /></div>
            <div className={styles.chartBarWrapper}><div className={styles.chartBar} style={{ height: '50%' }} /></div>
            <div className={styles.chartBarWrapper}><div className={styles.chartBar} style={{ height: '80%' }} /></div>
            <div className={styles.chartBarWrapper}><div className={styles.chartBar} style={{ height: '40%' }} /></div>
            <div className={styles.chartBarWrapper}><div className={styles.chartBarActive} style={{ height: '90%' }} /></div>
          </div>
        </div>

        <div className={styles.statusCard}>
          <div className={styles.cardHeader}>
            <h3>System Health</h3>
            <div className={styles.pillBadge}>All Times</div>
          </div>
          <div className={styles.statusRow}>
            <div>
              <div className={styles.statLabel}>Conversion Rate</div>
              <div className={styles.statValueSmall}>4.2%</div>
            </div>
            <div>
              <div className={styles.statLabel}>LTV:CAC</div>
              <div className={styles.statValueSmall}>3.8x</div>
            </div>
          </div>
          <div className={styles.transferHistory}>
            <h4>Funnel Stages</h4>
            <ul>
              <li><span className={styles.dotBlue} /> Top of Funnel</li>
              <li><span className={styles.dotCyan} /> Mid Funnel</li>
              <li><span className={styles.dotGreen} /> Closed Won</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Panel: Acquisition Engine ─────────────────────────────────────────────────
function AcquisitionPanel() {
  return (
    <motion.div
      key="acquisition"
      className={styles.mockBody}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className={styles.bodyTitle}>Acquisition Engine</h2>

      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Qualified Leads</div>
          <div className={styles.statValue}>
            318 <span className={styles.statUnitUp}>↑ 24%</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Cost per Lead</div>
          <div className={styles.statValue}>
            $38 <span className={styles.statUnitUp}>↓ 11%</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Partner Pipeline</div>
          <div className={styles.statValue}>42%</div>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        {/* Channel performance bars */}
        <div className={styles.consumptionCard}>
          <div className={styles.cardHeader}>
            <h3>Channel Performance</h3>
            <div className={styles.pillBadge}>This Quarter</div>
          </div>
          <div className={styles.acquisitionChannels}>
            {[
              { label: 'Outbound', pct: 82, color: '#3B82F6' },
              { label: 'Partner Referral', pct: 64, color: '#06B6D4' },
              { label: 'Inbound / SEO', pct: 47, color: '#10B981' },
              { label: 'Events / Webinar', pct: 28, color: '#8B5CF6' },
            ].map(ch => (
              <div key={ch.label} className={styles.channelRow}>
                <div className={styles.channelLabel}>{ch.label}</div>
                <div className={styles.channelBarTrack}>
                  <motion.div
                    className={styles.channelBarFill}
                    style={{ background: ch.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${ch.pct}%` }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  />
                </div>
                <div className={styles.channelPct}>{ch.pct}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Named accounts */}
        <div className={styles.statusCard}>
          <div className={styles.cardHeader}>
            <h3>Named Accounts</h3>
            <div className={styles.pillBadge}>Active</div>
          </div>
          <div className={styles.accountsList}>
            {[
              { name: 'Acme Fintech', stage: 'Proposal', dot: styles.dotBlue },
              { name: 'TechCorp AI', stage: 'Discovery', dot: styles.dotCyan },
              { name: 'PayScale Ltd', stage: 'Closed Won', dot: styles.dotGreen },
            ].map(acc => (
              <div key={acc.name} className={styles.accountRow}>
                <span className={acc.dot} />
                <div className={styles.accountName}>{acc.name}</div>
                <div className={styles.accountStage}>{acc.stage}</div>
              </div>
            ))}
          </div>
          <div className={styles.transferHistory} style={{ marginTop: 16 }}>
            <h4>Top Channels</h4>
            <ul>
              <li><span className={styles.dotBlue} /> Outbound Sequences</li>
              <li><span className={styles.dotCyan} /> Partner Referrals</li>
              <li><span className={styles.dotGreen} /> Intent Data Signals</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function SolarHero() {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'acquisition'>('pipeline');

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        {/* Text */}
        <motion.div
          className={styles.textContent}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className={styles.title}>
            Your Revenue System Is the<br /><span className={styles.accentText}>Missing Product.</span>
          </h1>
          <p className={styles.subtitle}>
            GTM Engineering for founders who are done running more marketing activity and ready to build the system that turns product demand into repeatable, compounding revenue.
          </p>
          <div className={styles.ctaWrapper}>
            <Link href="/services/gtm-engineering" className={styles.ctaButton}>
              Book a GTM Diagnostic
              <span className={styles.ctaIcon}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Dashboard */}
        <motion.div
          className={styles.dashboardWrapper}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.dashboardMock}>
            {/* Tabs */}
            <div className={styles.mockHeader}>
              <div className={styles.mockDots}>
                <span /><span /><span />
              </div>
              <div className={styles.mockTabs}>
                <button
                  className={activeTab === 'pipeline' ? styles.activeTab : styles.inactiveTab}
                  onClick={() => setActiveTab('pipeline')}
                >
                  Pipeline
                </button>
                <button
                  className={activeTab === 'acquisition' ? styles.activeTab : styles.inactiveTab}
                  onClick={() => setActiveTab('acquisition')}
                >
                  Acquisition
                </button>
              </div>
            </div>

            {/* Animated Panel */}
            <div className={styles.panelContainer}>
              <AnimatePresence mode="wait">
                {activeTab === 'pipeline' ? <PipelinePanel /> : <AcquisitionPanel />}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
