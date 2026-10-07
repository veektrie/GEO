'use client'

import React from 'react'

interface GlobeNetworkGraphicProps {
  className?: string
}

/**
 * High-precision vector globe telemetry graphic matching the Skipmatrix template design:
 * - Dotted hemisphere matrix
 * - Glowing orbital path
 * - Pulsing coordinate pin beacons (Lagos, London, New York, San Francisco, Nairobi, Singapore)
 * - Atmospheric rim glow
 */
export default function GlobeNetworkGraphic({ className }: GlobeNetworkGraphicProps) {
  // Pin coordinates projected on an SVG 600x500 canvas
  const pins = [
    { x: 380, y: 155, label: 'NYC', delay: '0s' },
    { x: 320, y: 180, label: 'SFO', delay: '0.6s' },
    { x: 440, y: 195, label: 'LDN', delay: '1.2s' },
    { x: 455, y: 270, label: 'LOS', delay: '0.3s' },
    { x: 490, y: 290, label: 'NBO', delay: '0.9s' },
    { x: 360, y: 220, label: 'DAL', delay: '1.5s' },
    { x: 395, y: 250, label: 'MIA', delay: '0.4s' },
  ]

  // Procedural dot matrix points across the hemisphere
  const dotRows = [
    { cy: 80, dots: [390, 410, 430] },
    { cy: 100, dots: [350, 370, 390, 410, 430, 450] },
    { cy: 120, dots: [320, 340, 360, 380, 400, 420, 440, 460, 480] },
    { cy: 140, dots: [300, 320, 340, 360, 380, 400, 420, 440, 460, 480, 500] },
    { cy: 160, dots: [290, 310, 330, 350, 370, 390, 410, 430, 450, 470, 490, 510, 525] },
    { cy: 180, dots: [280, 300, 320, 340, 360, 380, 400, 420, 440, 460, 480, 500, 520, 535] },
    { cy: 200, dots: [275, 295, 315, 335, 355, 375, 395, 415, 435, 455, 475, 495, 515, 530, 540] },
    { cy: 220, dots: [270, 290, 310, 330, 350, 370, 390, 410, 430, 450, 470, 490, 510, 530, 545] },
    { cy: 240, dots: [270, 290, 310, 330, 350, 370, 390, 410, 430, 450, 470, 490, 510, 530, 545] },
    { cy: 260, dots: [275, 295, 315, 335, 355, 375, 395, 415, 435, 455, 475, 495, 515, 530, 540] },
    { cy: 280, dots: [285, 305, 325, 345, 365, 385, 405, 425, 445, 465, 485, 505, 525, 535] },
    { cy: 300, dots: [300, 320, 340, 360, 380, 400, 420, 440, 460, 480, 500, 520] },
    { cy: 320, dots: [320, 340, 360, 380, 400, 420, 440, 460, 480, 500] },
    { cy: 340, dots: [340, 360, 380, 400, 420, 440, 460, 480] },
    { cy: 360, dots: [370, 390, 410, 430, 450] },
    { cy: 380, dots: [400, 420, 440] },
  ]

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '280px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="200 40 400 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '520px',
          transform: 'translate3d(0,0,0)',
        }}
      >
        <defs>
          {/* Radial gradient for the dark globe body */}
          <radialGradient id="globeBodyGrad" cx="60%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#1a202c" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#0a0e14" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#040608" stopOpacity="1" />
          </radialGradient>

          {/* Atmospheric limb glow along edge */}
          <linearGradient id="orbitalGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4FF00" stopOpacity="0.7" />
            <stop offset="40%" stopColor="#5EEAD4" stopOpacity="0.5" />
            <stop offset="80%" stopColor="#6366F1" stopOpacity="0.2" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </linearGradient>

          {/* Pin drop shadow / glow */}
          <filter id="pinGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
          </filter>
        </defs>

        {/* Ambient atmospheric back glow */}
        <circle cx="450" cy="240" r="190" fill="rgba(212, 255, 0, 0.04)" />
        <circle cx="450" cy="240" r="175" fill="rgba(94, 234, 212, 0.03)" />

        {/* Globe Base Sphere */}
        <circle
          cx="450"
          cy="240"
          r="165"
          fill="url(#globeBodyGrad)"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="1.2"
        />

        {/* Glowing Atmospheric Arc Horizon */}
        <path
          d="M 330 130 A 165 165 0 0 1 590 320"
          stroke="url(#orbitalGlow)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />

        {/* Orbital Trajectory Ring */}
        <ellipse
          cx="430"
          cy="240"
          rx="180"
          ry="170"
          transform="rotate(-22 430 240)"
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="1"
          strokeDasharray="4 6"
          fill="none"
        />

        {/* Longitudinal Curvature Guides (Lat/Long curves) */}
        <path
          d="M 450 75 Q 360 240 450 405"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M 450 75 Q 405 240 450 405"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M 285 240 Q 450 200 615 240"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="1"
          fill="none"
        />

        {/* Dot Matrix Grid */}
        <g opacity="0.85">
          {dotRows.map((row, rIdx) =>
            row.dots.map((cx, cIdx) => {
              // Calculate distance to center to vary size/opacity naturally
              const distFromCenter = Math.sqrt(Math.pow(cx - 450, 2) + Math.pow(row.cy - 240, 2))
              if (distFromCenter > 160) return null
              const isAccent = (rIdx + cIdx) % 11 === 0
              return (
                <circle
                  key={`${rIdx}-${cIdx}`}
                  cx={cx}
                  cy={row.cy}
                  r={isAccent ? 1.8 : 1.3}
                  fill={isAccent ? '#D4FF00' : '#ffffff'}
                  opacity={isAccent ? 0.95 : Math.max(0.2, 0.7 - distFromCenter / 260)}
                />
              )
            })
          )}
        </g>

        {/* Telemetry Pin Markers */}
        {pins.map((pin, i) => (
          <g key={i} className="globe-pin" style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}>
            {/* Radar Pulse Rings */}
            <circle
              cx={pin.x}
              cy={pin.y}
              r="10"
              fill="none"
              stroke="rgba(212, 255, 0, 0.5)"
              strokeWidth="1"
              opacity="0.6"
            >
              <animate
                attributeName="r"
                values="4;14;18"
                dur="3s"
                begin={pin.delay}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.8;0.3;0"
                dur="3s"
                begin={pin.delay}
                repeatCount="indefinite"
              />
            </circle>

            {/* Droplet Pin Body */}
            <path
              d={`M ${pin.x} ${pin.y - 12} 
                 C ${pin.x - 5} ${pin.y - 12}, ${pin.x - 5} ${pin.y - 5}, ${pin.x} ${pin.y} 
                 C ${pin.x + 5} ${pin.y - 5}, ${pin.x + 5} ${pin.y - 12}, ${pin.x} ${pin.y - 12} Z`}
              fill="#ffffff"
              stroke="rgba(0, 0, 0, 0.4)"
              strokeWidth="0.8"
            />
            
            {/* Center dot inside pin */}
            <circle cx={pin.x} cy={pin.y - 8} r="2" fill="#0A0E14" />
          </g>
        ))}
      </svg>
    </div>
  )
}
