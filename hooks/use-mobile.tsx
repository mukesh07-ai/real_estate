"use client"

import * as React from "react"

// Breakpoint definitions
const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

// Device type definitions
export type DeviceType = 'mobile' | 'tablet' | 'desktop'

// Screen size definitions
export type ScreenSize = keyof typeof BREAKPOINTS

// Hook return type
interface ResponsiveState {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  deviceType: DeviceType
  screenSize: ScreenSize
  width: number
  height: number
  isLandscape: boolean
  isPortrait: boolean
}

export function useResponsive(): ResponsiveState {
  const [state, setState] = React.useState<ResponsiveState>({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    deviceType: 'desktop',
    screenSize: 'lg',
    width: 0,
    height: 0,
    isLandscape: false,
    isPortrait: false,
  })

  React.useEffect(() => {
    const updateState = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      
      // Determine screen size
      let screenSize: ScreenSize = 'lg'
      if (width < BREAKPOINTS.xs) screenSize = 'xs'
      else if (width < BREAKPOINTS.sm) screenSize = 'sm'
      else if (width < BREAKPOINTS.md) screenSize = 'md'
      else if (width < BREAKPOINTS.lg) screenSize = 'lg'
      else if (width < BREAKPOINTS.xl) screenSize = 'xl'
      else screenSize = '2xl'

      // Determine device type
      let deviceType: DeviceType = 'desktop'
      if (width < BREAKPOINTS.md) deviceType = 'mobile'
      else if (width < BREAKPOINTS.lg) deviceType = 'tablet'
      else deviceType = 'desktop'

      // Determine orientation
      const isLandscape = width > height
      const isPortrait = height > width

      setState({
        isMobile: deviceType === 'mobile',
        isTablet: deviceType === 'tablet',
        isDesktop: deviceType === 'desktop',
        deviceType,
        screenSize,
        width,
        height,
        isLandscape,
        isPortrait,
      })
    }

    // Initial state
    updateState()

    // Add event listeners
    window.addEventListener('resize', updateState)
    window.addEventListener('orientationchange', updateState)

    return () => {
      window.removeEventListener('resize', updateState)
      window.removeEventListener('orientationchange', updateState)
    }
  }, [])

  return state
}

// Legacy hook for backward compatibility
export function useIsMobile(): boolean {
  const { isMobile } = useResponsive()
  return isMobile
}

// Specific device type hooks
export function useIsTablet(): boolean {
  const { isTablet } = useResponsive()
  return isTablet
}

export function useIsDesktop(): boolean {
  const { isDesktop } = useResponsive()
  return isDesktop
}

// Screen size specific hooks
export function useScreenSize(): ScreenSize {
  const { screenSize } = useResponsive()
  return screenSize
}

// Orientation hooks
export function useIsLandscape(): boolean {
  const { isLandscape } = useResponsive()
  return isLandscape
}

export function useIsPortrait(): boolean {
  const { isPortrait } = useResponsive()
  return isPortrait
}

// Utility function to check if screen size is at least a certain breakpoint
export function useMinScreenSize(minSize: ScreenSize): boolean {
  const { screenSize } = useResponsive()
  const minWidth = BREAKPOINTS[minSize]
  const currentWidth = BREAKPOINTS[screenSize]
  return currentWidth >= minWidth
}

// Utility function to check if screen size is at most a certain breakpoint
export function useMaxScreenSize(maxSize: ScreenSize): boolean {
  const { screenSize } = useResponsive()
  const maxWidth = BREAKPOINTS[maxSize]
  const currentWidth = BREAKPOINTS[screenSize]
  return currentWidth <= maxWidth
}

// Export breakpoints for use in components
export { BREAKPOINTS }
