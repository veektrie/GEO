import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      email,
      name,
      company,
      arrTier,
      healthScore,
      healthTier,
      primaryNode,
      estimatedDrain,
      dimensionScores,
    } = body

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Valid corporate email required.' }, { status: 400 })
    }

    // Optional Supabase logging if env variables are available
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL,
          process.env.SUPABASE_SERVICE_ROLE_KEY
        )
        await supabase.from('waitlist').upsert(
          {
            email: email.trim().toLowerCase(),
            source: 'gtm_diagnostic',
            metadata: {
              name,
              company,
              arrTier,
              healthScore,
              healthTier,
              primaryNode,
              estimatedDrain,
              dimensionScores,
              timestamp: new Date().toISOString(),
            },
          },
          { onConflict: 'email', ignoreDuplicates: false }
        )
      } catch (dbErr) {
        console.warn('[diagnostic] Supabase write skipped or failed:', dbErr)
      }
    }

    // Web3Forms Notification
    try {
      const summaryText = [
        `Company: ${company || 'Not specified'}`,
        `Contact: ${name || 'Executive'} <${email}>`,
        `ARR Tier: ${arrTier || 'Not specified'}`,
        `Pipeline Health Score: ${healthScore} / 100 (${healthTier})`,
        `Primary Leakage Node: ${primaryNode}`,
        `Estimated Annual Drain: ${estimatedDrain}`,
        '',
        'Dimension Breakdown:',
        dimensionScores
          ? Object.entries(dimensionScores)
              .map(([key, val]) => ` - ${key}: ${val}%`)
              .join('\n')
          : 'None',
      ].join('\n')

      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY || 'db2f6226-2184-4663-a0a1-da0fcf4c7b3f',
          subject: `[GTM Diagnostic Lead] ${company || email} (${healthScore}/100: ${primaryNode})`,
          from_name: 'Strata GTM Diagnostic Engine',
          email: email.trim().toLowerCase(),
          message: summaryText,
        }),
      })
    } catch (w3Err) {
      console.warn('[diagnostic] Web3Forms forward failed:', w3Err)
    }

    return NextResponse.json({
      success: true,
      message: 'Diagnostic assessment synthesized and logged successfully.',
    })
  } catch (err) {
    console.error('[diagnostic] Execution error:', err)
    return NextResponse.json({ error: 'Diagnostic processing failed.' }, { status: 500 })
  }
}
