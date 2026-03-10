"use client"

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

declare global {
  interface Window {
    gtag: (...args: any[]) => void
    dataLayer: any[]
  }
}

export function GoogleAnalytics() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Load Google Analytics script
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`
    document.head.appendChild(script)

    // Initialize gtag
    window.dataLayer = window.dataLayer || []
    window.gtag = function() {
      window.dataLayer.push(arguments)
    }

    window.gtag('js', new Date())
    window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
      page_title: document.title,
      page_location: window.location.href,
    })

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  useEffect(() => {
    // Track page views
    if (typeof window !== 'undefined' && window.gtag) {
      const url = pathname + searchParams.toString()
      window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
        page_path: url,
        page_title: document.title,
      })
    }
  }, [pathname, searchParams])

  // Track custom events
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gtag) {
      // Track property views
      if (pathname.startsWith('/property/')) {
        const propertyId = pathname.split('/')[2]
        window.gtag('event', 'view_item', {
          item_id: propertyId,
          item_category: 'property',
          currency: 'INR',
        })
      }

      // Track search events
      if (pathname === '/search' && searchParams.has('q')) {
        const query = searchParams.get('q')
        window.gtag('event', 'search', {
          search_term: query,
        })
      }

      // Track property upload
      if (pathname === '/upload') {
        window.gtag('event', 'begin_checkout', {
          currency: 'INR',
          value: 0,
        })
      }
    }
  }, [pathname, searchParams])

  return null
} 