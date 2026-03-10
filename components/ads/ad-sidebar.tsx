"use client"

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AdSidebarProps {
  position: 'left' | 'right'
}

export function AdSidebar({ position }: AdSidebarProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  // Check if ads are enabled globally
  const adsEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLE === 'true'

  // Check if slot ID is configured
  const slotId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_SIDEBAR_SLOT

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
          content_name: `Sidebar Ad ${position}`,
          content_category: 'advertisement'
        })
      } catch (error) {
        console.error('Facebook Pixel error:', error)
      }
    }
  }, [isMounted, position])

  // Return same structure during SSR and hydration
  return (
    <div className={`w-[160px] bg-white border border-gray-200 rounded-lg shadow-lg ${position === 'left' ? 'ml-4' : 'mr-4'}`} suppressHydrationWarning>
      <div className="p-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 font-medium">AD</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="h-4 w-4 p-0 hover:bg-gray-200"
            aria-label="Close advertisement"
          >
            <X className="h-2 w-2" />
          </Button>
        </div>
        
        {/* Google AdSense Sidebar */}
        <div className="min-h-[600px]">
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

export default AdSidebar 