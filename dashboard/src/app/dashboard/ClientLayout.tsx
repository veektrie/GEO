'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { DashboardProvider, useDashboard } from './DashboardContext'
import { supabase } from '@/lib/supabaseClient'
import styles from './dashboard.module.css'

interface Tier {
  name: string
  credits: number
  price: string
  priceNum: number
  description: string
  accent: boolean
}

const BILLING_TIERS: Tier[] = [
  {
    name: 'Standard Compute Refill',
    credits: 2500,
    price: '$25',
    priceNum: 25,
    description: 'Covers 1 additional full autonomous cycle (competitor scanning, RAG vector generation, and L2 anchoring).',
    accent: false
  },
  {
    name: 'Performance Refill',
    credits: 25000,
    price: '$200',
    priceNum: 200,
    description: 'Provides 25,000 compute credits. Recommended for active sitemap sweeps and continuous Vampire Mode crawls.',
    accent: true
  },
  {
    name: 'Enterprise Refill',
    credits: 100000,
    price: '$750',
    priceNum: 750,
    description: 'Generates 100,000 compute credits. Ideal for high-density, multi-domain authority graphing.',
    accent: false
  }
]

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { engineOnline, credits, tenantInfo, setCredits, addLog } = useDashboard()
  const pathname = usePathname()
  
  // Billing States
  const [isBillingOpen, setIsBillingOpen] = useState(false)
  const [selectedTier, setSelectedTier] = useState<Tier | null>(null)
  const [checkoutStep, setCheckoutStep] = useState<'select' | 'securing' | 'pay' | 'processing' | 'success'>('select')
  const [securingProgress, setSecuringProgress] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'ussd'>('card')

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    document.cookie = 'sb-auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    window.location.href = '/'
  }

  const handleOpenBilling = () => {
    setSelectedTier(BILLING_TIERS[1]) // Default to recommended
    setCheckoutStep('select')
    setIsBillingOpen(true)
  }

  const handleStartCheckout = () => {
    if (!selectedTier) return
    setCheckoutStep('securing')
    setSecuringProgress(0)
    
    // Simulate monospaced system scan
    const interval = setInterval(() => {
      setSecuringProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setCheckoutStep('pay'), 400)
          return 100
        }
        return prev + 25
      })
    }, 200)
  }

  const handleSimulatePayment = () => {
    setCheckoutStep('processing')
    
    setTimeout(() => {
      if (!selectedTier) return
      setCredits(prev => prev + selectedTier.credits)
      addLog(`Stripe checkout verified: +${selectedTier.credits.toLocaleString()} compute credits allocated to wallet.`, 'success')
      setCheckoutStep('success')
    }, 2000)
  }

  const handleCloseBilling = () => {
    setIsBillingOpen(false)
  }

  const navItems = [
    { label: 'Overview', href: '/dashboard' },
    { label: 'Content Queue', href: '/dashboard/queue' },
    { label: 'CMS Connect', href: '/dashboard/connect' },
    { label: 'Tone Calibrator', href: '/dashboard/tones' },
    { label: 'Settings', href: '/dashboard/settings' },
  ]

  return (
    <div className={styles.layout}>
      {/* SIDEBAR */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <Image
            src="/strata-logo-horizontal-white.svg"
            alt="Strata"
            width={100}
            height={26}
            style={{ objectFit: 'contain', display: 'block' }}
            priority
          />
        </div>
        
        <div className={styles.capacityCard}>
          <div className={styles.capacityLabel}>Compute Credits</div>
          <div className={styles.capacityValue}>{credits.toLocaleString()}<span className={styles.capacityUnit}>credits</span></div>
          <div style={{ fontSize: 9, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginTop: 6, opacity: 0.85 }}>~{Math.floor(credits / 2120)} runs remaining</div>
          <button 
            className="btn btn-ghost btn-sm" 
            style={{ width: '100%', marginTop: 16 }}
            onClick={handleOpenBilling}
          >
            Get More Credits
          </button>
        </div>

        <nav className={styles.sidebarNav}>
          {navItems.map(({ label, href }) => {
            const isActive = pathname === href
            return (
              <Link key={label} href={href} className={`${styles.navItem} ${isActive ? styles.active : ''}`} style={isActive ? { color: 'var(--accent)', borderLeft: '2px solid var(--accent)' } : {}}>
                <span>{label}</span>
              </Link>
            )
          })}
        </nav>

        <div className={styles.engineStatus}>
          <div className={engineOnline ? `${styles.statusDot} ${styles.online}` : `${styles.statusDot} ${styles.offline}`} />
          <span>{engineOnline ? 'Engine Online' : 'Engine Offline'}</span>
        </div>
      </aside>

      {/* MAIN */}
      <main className={styles.main}>
        <header className={styles.topBar}>
          <div>
            <div className={styles.topBarSub}>
              welcome : {tenantInfo?.name || 'Operator Account'} · {tenantInfo?.location || 'Active Node'}
            </div>
            <h1 className={styles.topBarTitle}>Dashboard</h1>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span className="label-upper" style={{ color: 'var(--accent)', cursor: 'pointer' }} onClick={handleOpenBilling}>
              [STRIPE GATEWAY ACTIVE]
            </span>
            <span className="label-upper" style={{ border: '1px solid var(--border)', padding: '6px 12px', borderRadius: '4px' }}>Foundation Plan</span>
            <button className="btn btn-ghost btn-sm" onClick={handleSignOut}>Sign Out</button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className={styles.content}>
          {children}
        </div>
      </main>

      {/* PAYSTACK BILLING MODAL */}
      <AnimatePresence>
        {isBillingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseBilling}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 2000, backdropFilter: 'blur(12px)'
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 16, padding: 36, width: '92%', maxWidth: 640,
                boxShadow: '0 0 100px rgba(212,255,0,0.05)',
                position: 'relative', overflow: 'hidden'
              }}
            >
              {/* Outer Glowing Accents */}
              <div style={{
                position: 'absolute', top: 0, left: '25%', right: '25%', height: 1,
                background: 'linear-gradient(90deg, transparent, var(--accent), transparent)'
              }} />

              {/* TIER SELECTION SCREEN */}
              {checkoutStep === 'select' && (
                <div>
                  <div style={{ marginBottom: 24, textAlign: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 4 }}>STRATA COMPUTE CREDITS</div>
                    <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>Refill Compute Credits</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 6 }}>Purchase high-value compute refills instantly via secure Stripe processing.</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                    {BILLING_TIERS.map(tier => {
                      const isSelected = selectedTier?.name === tier.name
                      return (
                        <div 
                          key={tier.name}
                          onClick={() => setSelectedTier(tier)}
                          style={{
                            background: isSelected ? 'rgba(212,255,0,0.03)' : 'rgba(255,255,255,0.01)',
                            border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                            borderRadius: 12, padding: '16px 20px', cursor: 'pointer',
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{tier.name}</span>
                              {tier.accent && (
                                <span style={{ fontSize: 8, fontFamily: 'var(--font-mono)', background: 'rgba(212,255,0,0.1)', color: 'var(--accent)', padding: '2px 6px', borderRadius: 4, letterSpacing: '0.05em' }}>POPULAR</span>
                              )}
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 11, marginTop: 4, maxWidth: '85%' }}>{tier.description}</p>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: 18, fontWeight: 700, color: isSelected ? 'var(--accent)' : 'var(--text-primary)' }}>{tier.price}</div>
                            <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>+{tier.credits.toLocaleString()} TOKENS</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn btn-ghost" style={{ flex: 1 }} onClick={handleCloseBilling}>Cancel</button>
                    <button 
                      className="btn btn-primary" 
                      style={{ flex: 2, justifyContent: 'center' }}
                      onClick={handleStartCheckout}
                      disabled={!selectedTier}
                    >
                      Initialize Gateway →
                    </button>
                  </div>
                </div>
              )}

              {/* SECURING CONNECTION LOGS */}
              {checkoutStep === 'securing' && (
                <div style={{ minHeight: 280, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div>[01/03] ESTABLISHING ENCRYPTED SESSION WITH STRIPE GATEWAY...</div>
                    {securingProgress >= 25 && <div>[02/03] GENERATING SECURE AUTHENTICATION HANDSHAKES...</div>}
                    {securingProgress >= 50 && <div>[03/03] CONFIGURING SINGLE-USE TOKENIZED DEPOSIT SCHEMAS...</div>}
                    {securingProgress >= 75 && <div>✓ SYSTEM HANDSHAKE SUCCESSFUL. DISPATCHING PAYPORTAL INTERFACE...</div>}
                  </div>
                  
                  {/* Progress Line */}
                  <div style={{ width: '100%', height: 2, background: 'rgba(255,255,255,0.05)', marginTop: 24, borderRadius: 1 }}>
                    <div style={{ width: `${securingProgress}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.2s ease' }} />
                  </div>
                </div>
              )}

              {/* PAYMENT OPTION PORTAL */}
              {checkoutStep === 'pay' && selectedTier && (
                <div>
                  <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: 16 }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 9, letterSpacing: '0.1em' }}>SECURE TRANSACTION</div>
                      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginTop: 4 }}>Stripe Secure Checkout</h3>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)' }}>{selectedTier.price}</div>
                      <div style={{ fontSize: 9, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{selectedTier.credits.toLocaleString()} TOKENS</div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: 20, marginBottom: 28 }}>
                    {/* Methods Selector */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, borderRight: '1px solid var(--border)', paddingRight: 16 }}>
                      {(['card', 'bank', 'ussd'] as const).map(method => (
                        <button
                          key={method}
                          onClick={() => setPaymentMethod(method)}
                          style={{
                            background: paymentMethod === method ? 'rgba(212,255,0,0.06)' : 'none',
                            border: paymentMethod === method ? '1px solid var(--accent)' : '1px solid transparent',
                            color: paymentMethod === method ? 'var(--accent)' : 'var(--text-secondary)',
                            borderRadius: 6, padding: '8px 12px', fontSize: 11, cursor: 'pointer',
                            textAlign: 'left', textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {method}
                        </button>
                      ))}
                    </div>

                    {/* Method Content */}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      {paymentMethod === 'card' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                          <div>
                            <label style={{ display: 'block', fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: 4 }}>CARD NUMBER</label>
                            <input className="input" style={{ width: '100%', fontSize: 13 }} placeholder="4012  8831  9002  1110" disabled />
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <div>
                              <label style={{ display: 'block', fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: 4 }}>EXPIRY DATE</label>
                              <input className="input" style={{ width: '100%', fontSize: 13 }} placeholder="12 / 29" disabled />
                            </div>
                            <div>
                              <label style={{ display: 'block', fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', marginBottom: 4 }}>CVV</label>
                              <input className="input" style={{ width: '100%', fontSize: 13 }} placeholder="∗ ∗ ∗" disabled />
                            </div>
                          </div>
                        </div>
                      )}

                      {paymentMethod === 'bank' && (
                        <div style={{ textAlign: 'center', padding: '12px 0' }}>
                          <p style={{ fontSize: 12, color: 'var(--text-primary)', margin: 0 }}>Simulated Bank Transfer</p>
                          <p style={{ fontSize: 10, color: 'var(--text-secondary)', marginTop: 6, fontFamily: 'var(--font-mono)' }}>
                            WEMA BANK • 9982711019<br />
                            ACCOUNT NAME: STRATA GEO INC.
                          </p>
                        </div>
                      )}

                      {paymentMethod === 'ussd' && (
                        <div style={{ textAlign: 'center', padding: '12px 0' }}>
                          <p style={{ fontSize: 12, color: 'var(--text-primary)', margin: 0 }}>Simulated USSD Code</p>
                          <p style={{ fontSize: 14, color: 'var(--accent)', marginTop: 8, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            *737*1*11#
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setCheckoutStep('select')}>Back</button>
                    <button 
                      className="btn btn-primary" 
                      style={{ flex: 2, justifyContent: 'center' }}
                      onClick={handleSimulatePayment}
                    >
                      Verify Transaction {selectedTier.price} →
                    </button>
                  </div>
                </div>
              )}

              {/* PROCESSING WIRE CHARGE */}
              {checkoutStep === 'processing' && (
                <div style={{ minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                  <span className="spinner dark" style={{ width: 32, height: 32 }} />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.1em' }}>
                    PROCESSING WEBHOOK HANDSHAKE... DO NOT INTERRUPT
                  </div>
                </div>
              )}

              {/* SUCCESS ALLOCATION BRIEFING */}
              {checkoutStep === 'success' && selectedTier && (
                <div>
                  <div style={{ textAlign: 'center', padding: '24px 0' }}>
                    <div style={{ 
                      width: 56, height: 56, borderRadius: '50%', background: 'rgba(212, 255, 0, 0.1)', 
                      border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', 
                      justifyContent: 'center', margin: '0 auto 20px', color: 'var(--accent)',
                      boxShadow: '0 0 30px rgba(212,255,0,0.1)'
                    }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>

                    <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 9, letterSpacing: '0.25em', marginBottom: 4 }}>STRIPE WEBHOOK VERIFIED SUCCESSFULLY</div>
                    <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Allocation Added</h2>
                    
                    <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 12, maxWidth: '85%', margin: '12px auto 0', lineHeight: 1.5 }}>
                      We've successfully verified your deposit of <strong>{selectedTier.price}</strong> via Stripe webhook. 
                      Your compute allocation has been immediately updated.
                    </p>
 
                    <div style={{ 
                      background: 'rgba(212,255,0,0.03)', border: '1px solid rgba(212,255,0,0.1)',
                      borderRadius: 8, padding: '12px 16px', maxWidth: 280, margin: '24px auto 0',
                      display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11
                    }}>
                      <span style={{ color: 'var(--text-secondary)' }}>PREVIOUS BALANCE:</span>
                      <span style={{ color: 'var(--text-primary)' }}>{(credits - selectedTier.credits).toLocaleString()}</span>
                      <span style={{ color: 'var(--accent)', fontWeight: 600 }}>→</span>
                      <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{credits.toLocaleString()}</span>
                    </div>
                  </div>

                  <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleCloseBilling}>
                    Close Interface
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </DashboardProvider>
  )
}
