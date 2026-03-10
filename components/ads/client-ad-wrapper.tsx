"use client"

import dynamic from 'next/dynamic'

// Loading component for ads
const AdLoader = () => <div className="min-h-[100px]" />

// Dynamically import ad components with no SSR to prevent hydration errors
export const AdBannerClient = dynamic(
  () => import('./ad-banner'),
  { 
    ssr: false,
    loading: () => <AdLoader />
  }
)

export const AdSidebarClient = dynamic(
  () => import('./ad-sidebar'),
  { 
    ssr: false,
    loading: () => <AdLoader />
  }
)

export const AdInContentClient = dynamic(
  () => import('./ad-in-content'),
  { 
    ssr: false,
    loading: () => <AdLoader />
  }
)
