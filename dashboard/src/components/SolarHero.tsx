import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './SolarHero.module.css';

export default function SolarHero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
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
        
        <motion.div 
          className={styles.dashboardWrapper}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.dashboardMock}>
            <div className={styles.mockHeader}>
              <div className={styles.mockDots}>
                <span />
                <span />
                <span />
              </div>
              <div className={styles.mockTabs}>
                <div className={styles.activeTab}>Pipeline</div>
                <div className={styles.inactiveTab}>Acquisition</div>
              </div>
            </div>
            
            <div className={styles.mockBody}>
              <h2 className={styles.bodyTitle}>Revenue Engine</h2>
              
              <div className={styles.statsRow}>
                <div className={styles.statCard}>
                  <div className={styles.statLabel}>Pipeline Value</div>
                  <div className={styles.statValue}>
                    $2.4M <span className={styles.statUnitUp}>&uarr; 12%</span>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statLabel}>Active Deals</div>
                  <div className={styles.statValue}>
                    142 <span className={styles.statUnitUp}>&uarr; 5%</span>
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
                    <div className={styles.chartBarWrapper}><div className={styles.chartBar} style={{ height: '30%' }}/></div>
                    <div className={styles.chartBarWrapper}><div className={styles.chartBar} style={{ height: '50%' }}/></div>
                    <div className={styles.chartBarWrapper}><div className={styles.chartBar} style={{ height: '80%' }}/></div>
                    <div className={styles.chartBarWrapper}><div className={styles.chartBar} style={{ height: '40%' }}/></div>
                    <div className={styles.chartBarWrapper}><div className={styles.chartBarActive} style={{ height: '90%' }}/></div>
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
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
