'use client'

import { useState } from 'react'
import LaunchStudioIntakeModal from './LaunchStudioIntakeModal'

interface StudioSubpageInteractiveCTAProps {
  buttonText: string
  className?: string
  id?: string
  pillarId: 'web-presence' | 'mvp-build' | 'gtm-research' | 'launch-execution'
  initialPlatforms?: string[]
  initialTimeline?: string
  icon?: string
}

export default function StudioSubpageInteractiveCTA({
  buttonText,
  className,
  id,
  pillarId,
  initialPlatforms = [],
  initialTimeline = '',
  icon,
}: StudioSubpageInteractiveCTAProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        id={id}
        className={className}
        onClick={() => setIsOpen(true)}
      >
        {buttonText} {icon && <span>{icon}</span>}
      </button>

      <LaunchStudioIntakeModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        preselectedPillars={[pillarId]}
        preselectedPlatforms={initialPlatforms}
        preselectedTimeline={initialTimeline}
      />
    </>
  )
}
