"use client"

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AdBannerProps {
  position: 'top' | 'bottom'
}

export function AdBanner({ position }: AdBannerProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  // Check if ads are enabled globally
  const adsEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLE === 'true'

  // Check if slot ID is configured
  const slotId = position === 'top' 
    ? process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_BANNER_TOP_SLOT 
    : process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_BANNER_BOTTOM_SLOT

  // Only render after hydration
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Don't render if ads are disabled or slot ID is not configured
  if (!adsEnabled || !slotId) {
    return null
  }

  // Prevent server-side rendering to avoid hydration errors with <ins> tag
  if (!isMounted) return null

  if (!isVisible) return null

  // Load AdSense after component is mounted
  useEffect(() => {
    if (!slotId || !isMounted) return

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
  }, [slotId, isMounted])

  // Track ad view
  useEffect(() => {
    if (!isMounted) return

    if (window.fbq) {
      try {
        window.fbq('track', 'ViewContent', {
          content_name: `Banner Ad ${position}`,
          content_category: 'advertisement'
        })
      } catch (error) {
        console.error('Facebook Pixel error:', error)
      }
    }
  }, [isMounted, position])

  // Return same structure during SSR and hydration
  return (
    <div className="w-full bg-gray-100 border-b border-gray-200" suppressHydrationWarning>
      <div className="max-w-7xl mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500 font-medium">ADVERTISEMENT</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="h-6 w-6 p-0 hover:bg-gray-200"
            aria-label="Close advertisement"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
        
        {/* Google AdSense Banner */}
        <div className="mt-2 min-h-[100px]">
          <ins
            className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID}
            data-ad-slot={slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      </div>
    </div>
  )
}

export default AdBanner 