import { ImageResponse } from 'next/og'

export const alt = 'Strata: Executive GTM Engineering & Generative Engine Optimization'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#07090D',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(212, 255, 0, 0.09) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(0, 245, 255, 0.06) 0%, transparent 40%)',
          padding: '60px 70px',
          fontFamily: 'sans-serif',
          color: '#FFFFFF',
          position: 'relative',
        }}
      >
        {/* Top glowing rule */}
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: 'linear-gradient(90deg, #D4FF00 0%, #00F5FF 50%, transparent 100%)',
          }}
        />

        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                display: 'flex',
                fontSize: '24px',
                fontWeight: 900,
                letterSpacing: '0.2em',
                color: '#FFFFFF',
              }}
            >
              STRATA
            </div>
            <div
              style={{
                display: 'flex',
                width: '1px',
                height: '20px',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              }}
            />
            <div
              style={{
                display: 'flex',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.22em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              GTM Engineering &amp; AEO
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '4px',
              border: '1px solid rgba(212, 255, 0, 0.35)',
              backgroundColor: 'rgba(212, 255, 0, 0.08)',
              color: '#D4FF00',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            <div
              style={{
                display: 'flex',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#D4FF00',
              }}
            />
            <span style={{ display: 'flex' }}>AEO / GEO Knowledge Graph</span>
          </div>
        </div>

        {/* Center Display Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '1060px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.035em',
              color: '#F8FAFC',
            }}
          >
            Generative Engine Optimization & GTM Revenue Architecture.
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              lineHeight: 1.5,
              color: '#94A3B8',
              maxWidth: '920px',
            }}
          >
            Engineering category authority across Perplexity, ChatGPT, and B2B buyers for Seed to Series B SaaS, fintech and payments, and AI companies with a validated MVP. I replace fragile tactics with systematic pipeline precision.
          </div>
        </div>

        {/* Footer Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div
                style={{
                  display: 'flex',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  color: '#64748B',
                  textTransform: 'uppercase',
                }}
              >
                Pillars
              </div>
              <div style={{ display: 'flex', fontSize: '13px', fontWeight: 600, color: '#E2E8F0' }}>
                GEO · GTM Engineering · Advisory
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                width: '1px',
                height: '24px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div
                style={{
                  display: 'flex',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  color: '#64748B',
                  textTransform: 'uppercase',
                }}
              >
                Diagnostic Standard
              </div>
              <div style={{ display: 'flex', fontSize: '13px', fontWeight: 600, color: '#E2E8F0' }}>
                8 Forensic Pipeline Nodes
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '12px',
              fontFamily: 'monospace',
              letterSpacing: '0.15em',
              color: '#D4FF00',
              fontWeight: 700,
            }}
          >
            AEOSTRATA.COM
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
