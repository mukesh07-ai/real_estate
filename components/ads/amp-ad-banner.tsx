"use client"

import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Type declarations for AMP elements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'amp-ad': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          width?: string
          height?: string
          type?: string
          'data-ad-client'?: string
          'data-ad-slot'?: string
          'data-auto-format'?: string
          'data-full-width'?: string
        },
        HTMLElement
      >
    }
  }
  
  namespace React {
    interface HTMLAttributes<T> {
      overflow?: string
    }
  }
}

interface AmpAdBannerProps {
  position: 'top' | 'bottom' | 'in-content'
}

export function AmpAdBanner({ position }: AmpAdBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  // Get the ad slot ID from environment variables based on position
  const getSlotId = () => {
    switch (position) {
      case 'bottom':
        return process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_BANNER_BOTTOM_SLOT
      case 'top':
        return process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_BANNER_TOP_SLOT
      case 'in-content':
        return process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_IN_CONTENT_SLOT
      default:
        return process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_BANNER_BOTTOM_SLOT
    }
  }

  const slotId = getSlotId()
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID

  // Don't render if required IDs are not configured
  if (!slotId || !clientId) {
    return null
  }

  if (!isVisible) return null

  return (
    <div className="w-full bg-gray-100 border-b border-gray-200">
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
        
        {/* AMP Ad */}
        <div className="mt-2 min-h-[320px] flex items-center justify-center">
          <amp-ad 
            width="100vw" 
            height="320"
            type="adsense"
            data-ad-client={clientId}
            data-ad-slot={slotId}
            data-auto-format="rspv"
            data-full-width=""
          >
            <div overflow="" />
          </amp-ad>
        </div>
      </div>
    </div>
  )
}

export default AmpAdBanner
