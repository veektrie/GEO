'use client'

import { useEffect } from 'react'

/**
 * Strata Revenue Attribution Tracker
 * 
 * Drop this component into the root layout of the client's website (e.g., Vee Clothing Co).
 * It silently catches `?ref_article=` URL parameters from incoming traffic
 * and stores them in sessionStorage to be passed to Paystack at checkout.
 */
export function StrataTracker() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Parse URL for the attribution breadcrumb
    const urlParams = new URLSearchParams(window.location.search)
    const articleRef = urlParams.get('ref_article')

    // If found, persist it to the session
    if (articleRef) {
      sessionStorage.setItem('strata_attribution_id', articleRef)
      
      // Optional debug logging in console
      console.log(`[Strata Tracker] Attribution ID captured: ${articleRef}`)
    }
  }, [])

  // Component renders nothing to the DOM
  return null
}
