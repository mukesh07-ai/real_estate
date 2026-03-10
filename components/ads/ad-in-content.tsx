"use client"

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AdInContentProps {
  position: 'top' | 'middle' | 'bottom'
  className?: string
}

export function AdInContent({ position, className = '' }: AdInContentProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [mounted, setMounted] = useState(false)

  // Check if ads are enabled globally
  const adsEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLE === 'true'

  // Check if slot ID is configured
  const slotId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_IN_CONTENT_SLOT

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!slotId || !mounted) return

    const timer = setTimeout(() => {
      const adElement = document.querySelector(`.adsbygoogle[data-ad-slot="${slotId}"]`)
      
      if (window.adsbygoogle && adElement) {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({})
        } catch (error) {
          console.error('AdSense error:', error)
        }
      }
    }, 100)

    return () => clearTimeout(timer)
  }, [slotId, mounted])

  // Track ad view
  useEffect(() => {
    if (!mounted) return

    if (window.fbq) {
      try {
        window.fbq('track', 'ViewContent', {
          content_name: `In-Content Ad ${position}`,
          content_category: 'advertisement'
        })
      } catch (error) {
        console.error('Facebook Pixel error:', error)
      }
    }
  }, [mounted, position])

  // Don't render if ads are disabled, slot ID is not configured or not mounted
  if (!adsEnabled || !slotId || !mounted) {
    return null
  }

  if (!isVisible) return null

  // Only render ads after hydration to avoid mismatch
  if (!mounted) {
    return (
      <div className={`my-8 ${className}`}>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-gray-500 font-medium">SPONSORED CONTENT</span>
          </div>
          <div style={{ minHeight: '250px' }} />
        </div>
      </div>
    )
  }

  return (
    <div className={`my-8 ${className}`} suppressHydrationWarning>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-500 font-medium">SPONSORED CONTENT</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="h-5 w-5 p-0 hover:bg-gray-200"
            aria-label="Close advertisement"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
        
        {/* Google AdSense In-Content */}
        <ins
          className="adsbygoogle"
          style={{ display: 'block', minHeight: '250px' }}
          data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  )
}

export default AdInContent 