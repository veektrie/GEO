'use client'
import React, { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import styles from '../admin.module.css'
import StatsCards from './StatsCards'
import OnboardingTable from './OnboardingTable'
import ApplicationsKanban from './ApplicationsKanban'
import CandidateDetailDrawer from './CandidateDetailDrawer'
import JobOpeningsManager from './JobOpeningsManager'

export default function RecruitmentPage() {
  const [onboarding, setOnboarding] = useState<any[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null)

  useEffect(() => {
    fetch('/api/admin/recruitment')
      .then(res => res.json())
      .then(d => {
        setOnboarding(d.onboarding || [])
        setApplications(d.applications || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load recruitment data', err)
        setLoading(false)
      })
  }, [])

  const handleStatusChange = async (id: string | number, status: string, type: 'onboarding' | 'applications') => {
    // Optimistic UI update
    if (type === 'onboarding') {
      setOnboarding(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    } else {
      setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a))
    }

    try {
      await fetch('/api/admin/recruitment', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, type, status })
      })
    } catch (err) {
      console.error('Failed to update status', err)
      // Revert could be handled here if needed
    }
  }

  return (
    <div>
      <div className={styles.sectionHeader} style={{ marginBottom: 32 }}>
        <div>
          <div className={styles.sectionTitle}>Recruitment & Onboarding</div>
          <div className={styles.sectionSub}>PIPELINE MANAGEMENT · HR OPERATIONS</div>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          <span className="spinner dark" /> LOADING PIPELINES...
        </div>
      ) : (
        <div>
          <StatsCards applications={applications} />
          
          <OnboardingTable 
            data={onboarding} 
            onStatusChange={(id, status) => handleStatusChange(id, status, 'onboarding')} 
          />

          <ApplicationsKanban 
            data={applications} 
            onStatusChange={(id, status) => handleStatusChange(id, status, 'applications')} 
            onSelectCandidate={(candidate) => setSelectedCandidate(candidate)}
          />

          <AnimatePresence>
            {selectedCandidate && (
              <CandidateDetailDrawer
                candidate={selectedCandidate}
                onClose={() => setSelectedCandidate(null)}
                onUpdateCandidate={(updated) => {
                  setOnboarding(prev => prev.map(o => o.id === updated.id ? updated : o))
                  setApplications(prev => prev.map(a => a.id === updated.id ? updated : a))
                  setSelectedCandidate(updated)
                }}
              />
            )}
          </AnimatePresence>

          <JobOpeningsManager />
        </div>
      )}
    </div>
  )
}
