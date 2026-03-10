"use client"

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

declare global {
  interface Window {
    fbq: (...args: any[]) => void
    _fbq: any
  }
}

export function FacebookPixel() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Load Facebook Pixel script
    const script = document.createElement('script')
    script.async = true
    script.src = `https://connect.facebook.net/en_US/fbevents.js`
    document.head.appendChild(script)

    // Initialize Facebook Pixel
    window._fbq = window._fbq || []
    window.fbq = function() {
      window._fbq.push(arguments)
    }

    window.fbq('init', process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID)
    window.fbq('track', 'PageView')

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  useEffect(() => {
    // Track page views
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'PageView')
    }
  }, [pathname])

  // Track custom events
  useEffect(() => {
    if (typeof window !== 'undefined' && window.fbq) {
      // Track property views
      if (pathname.startsWith('/property/')) {
        const propertyId = pathname.split('/')[2]
        window.fbq('track', 'ViewContent', {
          content_name: `Property ${propertyId}`,
          content_category: 'property',
          content_type: 'product',
          value: 0,
          currency: 'INR',
        })
      }

      // Track search events
      if (pathname === '/search' && searchParams.has('q')) {
        const query = searchParams.get('q')
        window.fbq('track', 'Search', {
          search_string: query,
          content_category: 'property_search',
        })
      }

      // Track property upload
      if (pathname === '/upload') {
        window.fbq('track', 'InitiateCheckout', {
          content_name: 'Property Upload',
          content_category: 'property_upload',
          value: 0,
          currency: 'INR',
        })
      }

      // Track contact form submissions
      if (pathname.includes('/contact')) {
        window.fbq('track', 'Lead', {
          content_name: 'Contact Form',
          content_category: 'lead_generation',
        })
      }
    }
  }, [pathname, searchParams])

  return null
} 