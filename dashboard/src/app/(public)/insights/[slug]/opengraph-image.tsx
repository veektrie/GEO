import { ImageResponse } from 'next/og'
import { getPostBySlug, getPostSlugs } from '@/lib/sanity/queries'

export const alt = 'Strata Verified Technical Research'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export async function generateStaticParams() {
  const slugs = await getPostSlugs()
  return slugs.map((s: { slug: string }) => ({ slug: s.slug }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  const title = post?.title || 'Strata Technical Research & Revenue Architecture'
  const categoryTitle = post?.category?.title || 'AUTHORITY INTELLIGENCE'
  const categoryColor = post?.category?.color || '#D4FF00'
  const readTime = post?.readTime ? `${post.readTime} MIN READ` : '10 MIN READ'
  const authorName = post?.author?.name || 'Victory Adugbo'
  const authorRole = post?.author?.role || 'Founding Partner & GTM Architect'
  const excerptText = post?.excerpt ? `${post.excerpt.slice(0, 140)}...` : ''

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
            'radial-gradient(circle at 85% 15%, rgba(212, 255, 0, 0.08) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(0, 245, 255, 0.05) 0%, transparent 40%)',
          padding: '56px 64px',
          fontFamily: 'sans-serif',
          color: '#FFFFFF',
          position: 'relative',
        }}
      >
        {/* Subtle top rule */}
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

        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {/* Brand Wordmark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                display: 'flex',
                fontSize: '22px',
                fontWeight: 900,
                letterSpacing: '0.18em',
                color: '#FFFFFF',
              }}
            >
              STRATA
            </div>
            <div
              style={{
                display: 'flex',
                width: '1px',
                height: '18px',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              }}
            />
            <div
              style={{
                display: 'flex',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              Authority Compendium
            </div>
          </div>

          {/* Category Badge & AI Cited Pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 14px',
                borderRadius: '4px',
                border: `1px solid ${categoryColor}40`,
                backgroundColor: `${categoryColor}15`,
                color: categoryColor,
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {categoryTitle}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '4px',
                border: '1px solid rgba(212, 255, 0, 0.3)',
                backgroundColor: 'rgba(212, 255, 0, 0.08)',
                color: '#D4FF00',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.1em',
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
              <span style={{ display: 'flex' }}>AI Cited</span>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            maxWidth: '1060px',
            marginTop: '20px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 70 ? '38px' : '46px',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: '#F8FAFC',
            }}
          >
            {title}
          </div>

          {excerptText ? (
            <div
              style={{
                display: 'flex',
                fontSize: '18px',
                lineHeight: 1.5,
                color: '#94A3B8',
                maxHeight: '56px',
                overflow: 'hidden',
              }}
            >
              {excerptText}
            </div>
          ) : null}
        </div>

        {/* Footer Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: '20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          {/* Author Block */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(212, 255, 0, 0.15)',
                border: '1px solid rgba(212, 255, 0, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#D4FF00',
                fontSize: '14px',
                fontWeight: 700,
              }}
            >
              VA
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  display: 'flex',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#F8FAFC',
                }}
              >
                {authorName}
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: '11px',
                  color: '#64748B',
                }}
              >
                {authorRole}
              </div>
            </div>
          </div>

          {/* Meta Indicators */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                display: 'flex',
                fontSize: '11px',
                fontFamily: 'monospace',
                letterSpacing: '0.15em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              {readTime}
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: '11px',
                fontFamily: 'monospace',
                letterSpacing: '0.15em',
                color: '#64748B',
                textTransform: 'uppercase',
              }}
            >
              AEO PRIMARY SOURCE
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
