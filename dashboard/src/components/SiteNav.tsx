'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import styles from '@/app/landing.module.css'

// ── Types ─────────────────────────────────────────────────────────────────────

type NavDropdownKey = 'services' | 'engine' | 'pricing' | 'insights' | null

interface DropdownItem {
  label: string
  desc: string
  href: string
  icon: React.ReactNode
  isNew?: boolean
  badge?: string
  isAction?: boolean
}

interface DropdownColumn {
  colLabel: string
  colBadge?: string
  items: DropdownItem[]
}

interface DropdownMenuConfig {
  key: NavDropdownKey
  label: string
  align?: 'center' | 'left' | 'right'
  isActive: (pathname: string) => boolean
  cols: [DropdownColumn, DropdownColumn]
}

// ── Dropdown Menus Data with Premium Bespoke Icons ────────────────────────────

const NAV_DROPDOWNS: DropdownMenuConfig[] = [
  {
    key: 'services',
    label: 'Services',
    align: 'left',
    isActive: (p) => p.startsWith('/services'),
    cols: [
      {
        colLabel: 'GTM Engineering',
        items: [
          {
            label: 'GTM Engineering',
            href: '/services/gtm-engineering',
            desc: 'Full-stack revenue architecture & system design',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            ),
          },
          {
            label: 'Diagnostic Audit',
            href: '/services/gtm-engineering/diagnostic',
            desc: 'Forensic commercial baseline & friction analysis',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="4" />
                <line x1="12" y1="3" x2="12" y2="7" />
                <line x1="12" y1="17" x2="12" y2="21" />
                <line x1="3" y1="12" x2="7" y2="12" />
                <line x1="17" y1="12" x2="21" y2="12" />
              </svg>
            ),
          },
          {
            label: 'GTM & RevOps Engine',
            href: '/services/gtm-engineering/revenue-systems',
            desc: 'CRM, pipeline attribution & sales velocity ops',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            ),
          },
          {
            label: 'Positioning & Narrative',
            href: '/services/gtm-engineering/positioning-messaging',
            desc: 'Defensible category claim & executive pitch',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            ),
          },
          {
            label: 'Acquisition Velocity',
            href: '/services/gtm-engineering/acquisition-partnerships',
            desc: 'Outbound infrastructure & partner channels',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
            ),
          },
        ],
      },
      {
        colLabel: 'Launch Studio',
        colBadge: 'NEW',
        items: [
          {
            label: 'Launch Studio',
            href: '/services/launch-studio',
            desc: 'Your founding team, build-and-launch stage (10–16 weeks)',
            isNew: true,
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2.5 5-2.5" />
                <path d="M15 15v5s3.03-.55 4.5-2c1.63-1.62 2.5-5 2.5-5" />
              </svg>
            ),
          },
          {
            label: 'Web Presence Build',
            href: '/services/launch-studio/web-presence',
            desc: 'Production-ready high-converting web platform',
            isNew: true,
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="18" rx="3" />
                <line x1="2" y1="9" x2="22" y2="9" />
                <line x1="6" y1="6" x2="6.01" y2="6" />
                <line x1="10" y1="6" x2="10.01" y2="6" />
              </svg>
            ),
          },
          {
            label: 'MVP Development',
            href: '/services/launch-studio/mvp-build',
            desc: 'Web, Mobile, Fintech & Web3 monorepo',
            isNew: true,
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            ),
          },
          {
            label: 'GTM Research',
            href: '/services/launch-studio/gtm-research',
            desc: 'ICP discovery, market & channel intelligence',
            isNew: true,
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            ),
          },
          {
            label: 'Launch Execution',
            href: '/services/launch-studio/launch-execution',
            desc: 'First 100 enterprise customers & market entry',
            isNew: true,
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                <line x1="4" y1="22" x2="4" y2="15" />
              </svg>
            ),
          },
        ],
      },
    ],
  },
  {
    key: 'engine',
    label: 'The Engine',
    align: 'center',
    isActive: (p) => p === '/pipeline' || p === '/paradigm' || p.startsWith('/proof'),
    cols: [
      {
        colLabel: 'Autonomous Architecture',
        items: [
          {
            label: 'The 6-Layer Pipeline',
            href: '/pipeline',
            desc: 'Autonomous extraction, verification & CMS deployment',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="6" height="6" rx="1" />
                <rect x="15" y="15" width="6" height="6" rx="1" />
                <path d="M6 9v3a3 3 0 0 0 3 3h6" />
              </svg>
            ),
          },
          {
            label: 'The AEO Paradigm',
            href: '/paradigm',
            desc: 'From legacy SEO to generative answer engines',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z" />
              </svg>
            ),
          },
          {
            label: 'Semantic Triplet Graph',
            href: '/pipeline#step-02',
            desc: 'Multi-model consensus fact verification',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="6" r="3" />
                <circle cx="18" cy="6" r="3" />
                <circle cx="12" cy="18" r="3" />
                <line x1="8.5" y1="7.5" x2="10.5" y2="15.5" />
                <line x1="15.5" y1="7.5" x2="13.5" y2="15.5" />
              </svg>
            ),
          },
          {
            label: 'Headless CMS Webhooks',
            href: '/pipeline#step-04',
            desc: 'Zero-touch automated schema publishing',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" y1="19" x2="20" y2="19" />
              </svg>
            ),
          },
        ],
      },
      {
        colLabel: 'Evidence & Proof',
        colBadge: 'LIVE',
        items: [
          {
            label: 'Citation Proof Engine',
            href: '/proof',
            desc: 'Live tracker across Google, Perplexity & ChatGPT',
            badge: 'LIVE',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 11 11 13 15 9" />
              </svg>
            ),
          },
          {
            label: 'Case Studies Library',
            href: '/proof/case-studies',
            desc: 'Forensic teardowns of category conquest',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            ),
          },
          {
            label: 'Self-Generated Receipt',
            href: '/proof/case-studies/self-generated-receipt',
            desc: 'Zero-to-one B2B SaaS citation ramp',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16l3-2 3 2 3-2 3 2 3-2 3 2V8l-6-6z" />
                <line x1="8" y1="11" x2="16" y2="11" />
                <line x1="8" y1="15" x2="13" y2="15" />
              </svg>
            ),
          },
          {
            label: 'RWA Authority Blueprint',
            href: '/proof/case-studies/rwa-blueprint',
            desc: 'Dominance in tokenized finance category',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="21" x2="21" y2="21" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <polyline points="3 10 12 3 21 10" />
                <line x1="6" y1="10" x2="6" y2="21" />
                <line x1="10" y1="10" x2="10" y2="21" />
                <line x1="14" y1="10" x2="14" y2="21" />
                <line x1="18" y1="10" x2="18" y2="21" />
              </svg>
            ),
          },
        ],
      },
    ],
  },
  {
    key: 'pricing',
    label: 'Pricing',
    align: 'center',
    isActive: (p) => p === '/pricing' || p === '/services/gtm-engineering/engagement-models',
    cols: [
      {
        colLabel: 'Software Platform Plans',
        items: [
          {
            label: 'Platform Subscriptions',
            href: '/pricing',
            desc: 'Foundation Node ($1,500/mo), Growth Architect ($3,800/mo) & Master Architect',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            ),
          },
          {
            label: 'Commission Architecture Review',
            href: '#executive-enquiry',
            desc: 'Direct audit with principal systems architects',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="8" rx="2" />
                <rect x="2" y="14" width="20" height="8" rx="2" />
                <line x1="6" y1="6" x2="6.01" y2="6" />
                <line x1="6" y1="18" x2="6.01" y2="18" />
              </svg>
            ),
          },
          {
            label: 'Interactive Scope Estimator',
            href: '/services/launch-studio#estimator',
            desc: 'Estimate deliverables, sprints & retainers',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <circle cx="4" cy="12" r="2" />
                <circle cx="12" cy="10" r="2" />
                <circle cx="20" cy="14" r="2" />
              </svg>
            ),
          },
        ],
      },
      {
        colLabel: 'Commercial Practice',
        items: [
          {
            label: 'Engagement Models',
            href: '/services/gtm-engineering/engagement-models',
            desc: 'Fractional squads, diagnostic sprints & builds',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            ),
          },
          {
            label: 'GTM Diagnostic Audit',
            href: '/services/gtm-engineering/diagnostic',
            desc: '3-week forensic pipeline baseline',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            ),
          },
          {
            label: 'Enterprise Sovereign SLA',
            href: 'mailto:sales@aeostrata.com',
            desc: 'Custom data rooms & dedicated architects',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            ),
          },
        ],
      },
    ],
  },
  {
    key: 'insights',
    label: 'Insights',
    align: 'right',
    isActive: (p) => p.startsWith('/insights') || p === '/docs' || p === '/faq' || p === '/careers' || p === '/privacy',
    cols: [
      {
        colLabel: 'Research & Publications',
        items: [
          {
            label: 'Research Publications',
            href: '/insights',
            desc: 'Technical papers on AEO, LLMs & revenue systems',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            ),
          },
          {
            label: 'Answer Engine Mechanics',
            href: '/insights',
            desc: 'Reverse-engineering AI citation algorithms',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            ),
          },
          {
            label: 'RevOps Engineering',
            href: '/insights',
            desc: 'Pipeline teardowns for technical founders',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            ),
          },
        ],
      },
      {
        colLabel: 'Docs & Organization',
        items: [
          {
            label: 'System Documentation',
            href: '/docs',
            desc: 'API architecture, schemas & webhook guides',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <line x1="10" y1="9" x2="8" y2="9" />
              </svg>
            ),
          },
          {
            label: 'FAQ & Knowledge Base',
            href: '/faq',
            desc: 'Forensic Q&A on dual practices, tech & pricing',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            ),
          },
          {
            label: 'Careers at Strata',
            href: '/careers',
            desc: 'Join our engineering & GTM practice squads',
            badge: "We're hiring!",
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            ),
          },
          {
            label: 'Security & Protocol',
            href: '/privacy',
            desc: 'Data isolation & cryptographic proof standards',
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            ),
          },
        ],
      },
    ],
  },
]

interface SiteNavProps {
  onOpenWaitlist?: () => void
}

export default function SiteNav({ onOpenWaitlist }: SiteNavProps) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<NavDropdownKey>(null)
  const [mobileExpanded, setMobileExpanded] = useState<NavDropdownKey>('services')
  const navRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const toggleMobileSection = (key: NavDropdownKey) => {
    setMobileExpanded(curr => (curr === key ? null : key))
  }

  const handleMouseEnter = (key: NavDropdownKey) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    setActiveDropdown(key)
  }

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null)
    }, 150)
  }

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close dropdown on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActiveDropdown(null)
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      {/* ── Floating Glass Nav Bar ── */}
      <nav className={styles.glassNavWrapper} aria-label="Main Navigation">
        <div className={styles.glassBarInner} ref={navRef}>

          {/* Brand Logo */}
          <Link href="/" className={styles.glassBrandLink} aria-label="Strata Home">
            <Image
              src="/logo.jpeg"
              alt="Strata Logo"
              width={34}
              height={34}
              style={{ objectFit: 'contain', display: 'block', borderRadius: 6 }}
            />
          </Link>

          {/* Desktop Links (All 4 Dropdowns with onHover) */}
          <div className={`${styles.glassNavLinks} ${styles.navDesktopOnly}`}>
            {NAV_DROPDOWNS.map((menu) => {
              const isOpen = activeDropdown === menu.key
              const isSectionActive = menu.isActive(pathname)

              return (
                <div
                  key={menu.key}
                  className={styles.navDropdownWrapper}
                  onMouseEnter={() => handleMouseEnter(menu.key)}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Trigger Button */}
                  <button
                    className={`${styles.navDropdownTrigger} ${isOpen ? styles.navDropdownTriggerOpen : ''} ${isSectionActive ? styles.glassNavLinkActive : ''}`}
                    onClick={() => setActiveDropdown(curr => (curr === menu.key ? null : menu.key))}
                    onFocus={() => handleMouseEnter(menu.key)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    type="button"
                  >
                    {menu.label}
                    <svg
                      className={styles.navDropdownChevron}
                      viewBox="0 0 12 12"
                      fill="none"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                      aria-hidden="true"
                    >
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {/* Dropdown Panel with Horizontal Icon-Card Layout */}
                  {isOpen && (
                    <div
                      className={`${styles.navDropdownPanel} ${
                        menu.align === 'right'
                          ? styles.navDropdownPanelAlignRight
                          : menu.align === 'left'
                          ? styles.navDropdownPanelAlignLeft
                          : ''
                      }`}
                      role="menu"
                    >
                      {menu.cols.map((col) => (
                        <div key={col.colLabel} className={styles.navDropdownCol}>
                          {/* Column Header */}
                          <div className={styles.navDropdownColLabel}>
                            {col.colLabel}
                            {col.colBadge && (
                              <span
                                className={`${styles.navDropdownBadge} ${
                                  col.colBadge === 'LIVE' ? styles.navDropdownBadgeLive : ''
                                }`}
                                style={{ marginLeft: 6 }}
                              >
                                {col.colBadge}
                              </span>
                            )}
                          </div>

                          {/* Column Items */}
                          <div className={styles.navDropdownColItems}>
                            {col.items.map((item) => {
                              const content = (
                                <>
                                  <span className={styles.navDropdownItemIcon} aria-hidden="true">
                                    {item.icon}
                                  </span>
                                  <div className={styles.navDropdownItemText}>
                                    <span className={styles.navDropdownItemTitle}>
                                      {item.label}
                                      {item.isNew && <span className={styles.navDropdownBadge}>NEW</span>}
                                      {item.badge === 'LIVE' && (
                                        <span className={`${styles.navDropdownBadge} ${styles.navDropdownBadgeLive}`}>
                                          LIVE
                                        </span>
                                      )}
                                      {item.badge === "We're hiring!" && (
                                        <span className={styles.navDropdownBadgeHiring}>
                                          We&apos;re hiring!
                                        </span>
                                      )}
                                    </span>
                                    <span className={styles.navDropdownItemDesc}>{item.desc}</span>
                                  </div>
                                </>
                              )

                              if (item.isAction) {
                                return (
                                  <button
                                    key={item.label}
                                    type="button"
                                    className={styles.navDropdownItem}
                                    role="menuitem"
                                    style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%' }}
                                    onClick={() => {
                                      setActiveDropdown(null)
                                      onOpenWaitlist?.()
                                    }}
                                  >
                                    {content}
                                  </button>
                                )
                              }

                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className={styles.navDropdownItem}
                                  role="menuitem"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  {content}
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Desktop CTA */}
          <div className={`${styles.glassRightGroup} ${styles.navDesktopOnly}`}>
            <a href="mailto:sales@aeostrata.com" className={styles.glassCtaWhite}>
              Contact Now
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`${styles.navHamburger} ${menuOpen ? styles.navHamburgerActive : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className={`${styles.navHamburgerBar} ${menuOpen ? styles.navHamburgerBarOpen1 : ''}`} />
            <span className={`${styles.navHamburgerBar} ${menuOpen ? styles.navHamburgerBarOpen2 : ''}`} />
            <span className={`${styles.navHamburgerBar} ${menuOpen ? styles.navHamburgerBarOpen3 : ''}`} />
          </button>

        </div>
      </nav>

      {/* ── Mobile Sheet with Icons ── */}
      {menuOpen && (
        <div className={styles.navMobileSheet} role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div className={styles.navMobileHeader}>
            <Link href="/" className={styles.navMobileSheetLogo} onClick={() => setMenuOpen(false)} aria-label="Strata Home">
              <Image
                src="/logo.jpeg"
                alt="Strata Logo"
                width={32}
                height={32}
                style={{ objectFit: 'contain', display: 'block', borderRadius: 6 }}
              />
              <span className={styles.navMobileSheetBrand}>STRATA</span>
            </Link>

            <button
              className={styles.navMobileClose}
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <div className={styles.navMobileScrollContent}>
            {NAV_DROPDOWNS.map((menu) => {
              const isSectionOpen = mobileExpanded === menu.key
              return (
                <div
                  key={menu.key}
                  className={`${styles.navMobileSection} ${isSectionOpen ? styles.navMobileSectionOpen : ''}`}
                >
                  <button
                    type="button"
                    className={styles.navMobileAccordionTrigger}
                    onClick={() => toggleMobileSection(menu.key)}
                    aria-expanded={isSectionOpen}
                  >
                    <span>{menu.label}</span>
                    <svg
                      className={`${styles.navMobileAccordionChevron} ${isSectionOpen ? styles.navMobileAccordionChevronOpen : ''}`}
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {isSectionOpen && (
                    <div className={styles.navMobileAccordionBody}>
                      {menu.cols.map((col, idx) => (
                        <div key={idx} className={styles.navMobileServiceGroup}>
                          <div className={styles.navMobileServiceGroupLabel}>
                            {col.colLabel}
                            {col.colBadge && (
                              <span
                                className={`${styles.navDropdownBadge} ${
                                  col.colBadge === 'LIVE' ? styles.navDropdownBadgeLive : ''
                                }`}
                                style={{ marginLeft: 8 }}
                              >
                                {col.colBadge}
                              </span>
                            )}
                          </div>

                          {col.items.map((item) => {
                            const linkContent = (
                              <>
                                <span className={styles.navMobileServiceLinkIcon} aria-hidden="true">
                                  {item.icon}
                                </span>
                                <div className={styles.navMobileServiceLinkContent}>
                                  <div className={styles.navMobileServiceLinkTitle}>
                                    <span>{item.label}</span>
                                    {item.isNew && <span className={styles.navDropdownBadge}>NEW</span>}
                                    {item.badge === 'LIVE' && (
                                      <span className={`${styles.navDropdownBadge} ${styles.navDropdownBadgeLive}`}>
                                        LIVE
                                      </span>
                                    )}
                                    {item.badge === "We're hiring!" && (
                                      <span className={styles.navDropdownBadgeHiring}>
                                        We&apos;re hiring!
                                      </span>
                                    )}
                                  </div>
                                  <span className={styles.navMobileServiceLinkDesc}>{item.desc}</span>
                                </div>
                                <span className={styles.navMobileServiceLinkArrow} aria-hidden="true">↗</span>
                              </>
                            )

                            if (item.isAction) {
                              return (
                                <button
                                  key={item.label}
                                  type="button"
                                  className={styles.navMobileServiceLink}
                                  style={{ width: '100%', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}
                                  onClick={() => {
                                    setMenuOpen(false)
                                    onOpenWaitlist?.()
                                  }}
                                >
                                  {linkContent}
                                </button>
                              )
                            }

                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                className={styles.navMobileServiceLink}
                                onClick={() => setMenuOpen(false)}
                              >
                                {linkContent}
                              </Link>
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className={styles.navMobileFooter}>
            <Link
              href="/login?bypass=true"
              className={styles.navMobileBtn}
              onClick={() => setMenuOpen(false)}
            >
              Sign In
            </Link>
            <a
              href="mailto:sales@aeostrata.com"
              className={`${styles.navMobileBtn} ${styles.navMobileBtnPrimary}`}
            >
              Contact Now ↗
            </a>
          </div>
        </div>
      )}
    </>
  )
}
