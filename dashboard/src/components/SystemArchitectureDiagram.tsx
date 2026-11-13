'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import styles from './SystemArchitectureDiagram.module.css'

interface SystemArchitectureDiagramProps {
  className?: string
}

export default function SystemArchitectureDiagram({ className = '' }: SystemArchitectureDiagramProps) {
  const [activeNode, setActiveNode] = useState<number>(2) // Default focus on core processor (Node 2)

  return (
    <div className={`${styles.diagramCard} ${className}`} aria-label="Strata Revenue Architecture Schematic">
      {/* ── Schematic Terminal Header ── */}
      <div className={styles.diagramHeader}>
        <div className={styles.terminalDots}>
          <span className={styles.dotRed} />
          <span className={styles.dotAmber} />
          <span className={styles.dotGreen} />
        </div>
        <div className={styles.terminalTitle}>
          <span className={styles.pulseIndicator} />
          <span>SYSTEM_ARCHITECTURE // STRATA_CORE_v2.4</span>
        </div>
        <div className={styles.terminalStatus}>LIVE_FEED</div>
      </div>

      <div className={styles.nodesContainer}>
        {/* ── NODE 1: SIGNAL INGESTION ── */}
        <motion.div
          className={`${styles.nodeCard} ${activeNode === 1 ? styles.nodeActive : ''}`}
          onClick={() => setActiveNode(1)}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <div className={styles.nodeHeader}>
            <div className={styles.nodeBadge}>
              <span className={styles.nodeBadgeNumber}>01</span>
              <span className={styles.nodeBadgeText}>SIGNAL INGESTION</span>
            </div>
            <span className={styles.nodeMeta}>RAW SIGNALS</span>
          </div>

          <div className={styles.nodeItemList}>
            <div className={styles.signalPill}>
              <span className={styles.signalIcon}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </span>
              <span>AEO Search Intent</span>
            </div>

            <div className={styles.signalPill}>
              <span className={styles.signalIcon}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </span>
              <span>Clay / Apollo Outbound Signals</span>
            </div>

            <div className={styles.signalPill}>
              <span className={styles.signalIcon}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </span>
              <span>Product Usage Telemetry</span>
            </div>
          </div>
        </motion.div>

        {/* ── FLOW CONNECTOR 1 -> 2 ── */}
        <div className={styles.flowConnector}>
          <div className={styles.connectorLine} />
          <div className={styles.connectorArrow}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
          <span className={styles.connectorPulse} />
        </div>

        {/* ── NODE 2: STRATA ARCHITECTURE LAYER (Core Processor — Highlighted) ── */}
        <motion.div
          className={`${styles.nodeCard} ${styles.coreProcessorNode} ${activeNode === 2 ? styles.coreProcessorActive : ''}`}
          onClick={() => setActiveNode(2)}
          whileHover={{ scale: 1.015 }}
          transition={{ duration: 0.2 }}
        >
          <div className={styles.coreGlowBorder} />
          <div className={styles.nodeHeader}>
            <div className={styles.coreProcessorBadge}>
              <span className={styles.coreBadgePulse} />
              <span className={styles.nodeBadgeText}>STRATA ARCHITECTURE LAYER</span>
            </div>
            <span className={styles.coreHighlightTag}>CORE ENGINE</span>
          </div>

          <div className={styles.coreItemList}>
            <div className={styles.coreItem}>
              <span className={styles.coreItemDot} />
              <div className={styles.coreItemText}>
                <strong>Category Positioning Logic</strong>
                <span className={styles.coreItemSub}>Enterprise narrative & messaging hierarchy</span>
              </div>
            </div>

            <div className={styles.coreItem}>
              <span className={styles.coreItemDot} />
              <div className={styles.coreItemText}>
                <strong>Automated CRM Deal Routing (HubSpot / Salesforce)</strong>
                <span className={styles.coreItemSub}>Strict deal-stage velocity & SDR-to-AE routing</span>
              </div>
            </div>

            <div className={styles.coreItem}>
              <span className={styles.coreItemDot} />
              <div className={styles.coreItemText}>
                <strong>24/7 Verified Content & Inbound Capture</strong>
                <span className={styles.coreItemSub}>Autonomous AEO synthesis pushed directly to CMS</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── FLOW CONNECTOR 2 -> 3 ── */}
        <div className={styles.flowConnector}>
          <div className={styles.connectorLine} />
          <div className={styles.connectorArrow}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
          <span className={styles.connectorPulse} />
        </div>

        {/* ── NODE 3: COMPOUNDING OUTPUT ── */}
        <motion.div
          className={`${styles.nodeCard} ${activeNode === 3 ? styles.nodeActive : ''}`}
          onClick={() => setActiveNode(3)}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <div className={styles.nodeHeader}>
            <div className={styles.nodeBadge}>
              <span className={styles.nodeBadgeNumber}>03</span>
              <span className={styles.nodeBadgeText}>COMPOUNDING OUTPUT</span>
            </div>
            <span className={styles.nodeMeta}>COMMERCIAL ROI</span>
          </div>

          <div className={styles.metricsGrid}>
            <div className={styles.metricCard}>
              <div className={styles.metricValue} style={{ fontSize: '13px' }}>E2E</div>
              <div className={styles.metricLabel}>End-to-end attribution</div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricValue}>100%</div>
              <div className={styles.metricLabel}>100% system ownership</div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricValue}>Full</div>
              <div className={styles.metricLabel}>Operational Handoff</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Bottom Telemetry Strip ── */}
      <div className={styles.diagramFooter}>
        <span className={styles.diagramFooterTag}>STATUS: NOMINAL</span>
        <span className={styles.diagramFooterInfo}>Continuous RevOps & Inbound Pipeline Hardwired</span>
      </div>
    </div>
  )
}
