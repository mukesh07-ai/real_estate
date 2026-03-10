import { ReactNode } from 'react'

interface AdsWrapperProps {
  children: ReactNode
  type: 'banner-top' | 'banner-bottom' | 'sidebar-left' | 'sidebar-right'
}

/**
 * Server-side wrapper component that checks if ads are enabled
 * If ads are disabled, returns null to avoid rendering ad sections entirely
 */
export function AdsWrapper({ children, type }: AdsWrapperProps) {
  const adsEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLE === 'true'

  // If ads are disabled, don't render anything
  if (!adsEnabled) {
    return null
  }

  return <>{children}</>
}
