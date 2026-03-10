"use client"

import * as React from "react"
import { useResponsive, BREAKPOINTS, type DeviceType, type ScreenSize } from "./use-mobile"

// Responsive configuration for different components
export const RESPONSIVE_CONFIG = {
  navigation: {
    mobile: {
      showLogo: true,
      showSearch: false,
      showUserMenu: true,
      showMobileMenu: true,
      logoSize: "compact",
    },
    tablet: {
      showLogo: true,
      showSearch: true,
      showUserMenu: true,
      showMobileMenu: false,
      logoSize: "full",
    },
    desktop: {
      showLogo: true,
      showSearch: true,
      showUserMenu: true,
      showMobileMenu: false,
      logoSize: "full",
    },
  },
  layout: {
    mobile: {
      sidebarWidth: "100vw",
      mainPadding: "1rem",
      showSidebarAds: false,
      showTopAds: true,
      showBottomAds: true,
    },
    tablet: {
      sidebarWidth: "280px",
      mainPadding: "1.5rem",
      showSidebarAds: false,
      showTopAds: true,
      showBottomAds: true,
    },
    desktop: {
      sidebarWidth: "320px",
      mainPadding: "2rem",
      showSidebarAds: true,
      showTopAds: true,
      showBottomAds: true,
    },
  },
  cards: {
    mobile: {
      columns: 1,
      gap: "1rem",
      padding: "1rem",
    },
    tablet: {
      columns: 2,
      gap: "1.5rem",
      padding: "1.5rem",
    },
    desktop: {
      columns: 3,
      gap: "2rem",
      padding: "2rem",
    },
  },
  forms: {
    mobile: {
      layout: "stacked",
      labelPosition: "top",
      buttonSize: "lg",
      spacing: "1rem",
    },
    tablet: {
      layout: "grid",
      labelPosition: "top",
      buttonSize: "default",
      spacing: "1.5rem",
    },
    desktop: {
      layout: "grid",
      labelPosition: "left",
      buttonSize: "default",
      spacing: "2rem",
    },
  },
} as const

// Hook to get responsive configuration for a component
export function useResponsiveConfig<T extends keyof typeof RESPONSIVE_CONFIG>(
  component: T
) {
  const { deviceType } = useResponsive()
  return RESPONSIVE_CONFIG[component][deviceType]
}

// Hook for responsive grid columns
export function useResponsiveGrid() {
  const { deviceType } = useResponsive()
  const config = RESPONSIVE_CONFIG.cards[deviceType]
  
  return {
    columns: config.columns,
    gap: config.gap,
    padding: config.padding,
    className: `grid grid-cols-${config.columns} gap-${config.gap.replace('rem', '')} p-${config.padding.replace('rem', '')}`,
  }
}

// Hook for responsive form layout
export function useResponsiveForm() {
  const { deviceType } = useResponsive()
  const config = RESPONSIVE_CONFIG.forms[deviceType]
  
  return {
    layout: config.layout,
    labelPosition: config.labelPosition,
    buttonSize: config.buttonSize,
    spacing: config.spacing,
    className: config.layout === 'stacked' 
      ? 'flex flex-col space-y-4' 
      : 'grid grid-cols-1 md:grid-cols-2 gap-4',
  }
}

// Hook for responsive navigation
export function useResponsiveNavigation() {
  const { deviceType } = useResponsive()
  const config = RESPONSIVE_CONFIG.navigation[deviceType]
  
  return {
    showLogo: config.showLogo,
    showSearch: config.showSearch,
    showUserMenu: config.showUserMenu,
    showMobileMenu: config.showMobileMenu,
    logoSize: config.logoSize,
  }
}

// Hook for responsive layout
export function useResponsiveLayout() {
  const { deviceType } = useResponsive()
  const config = RESPONSIVE_CONFIG.layout[deviceType]
  
  return {
    sidebarWidth: config.sidebarWidth,
    mainPadding: config.mainPadding,
    showSidebarAds: config.showSidebarAds,
    showTopAds: config.showTopAds,
    showBottomAds: config.showBottomAds,
  }
}

// Hook for touch-friendly interactions
export function useTouchFriendly() {
  const { isMobile, isTablet } = useResponsive()
  
  return {
    isTouchDevice: isMobile || isTablet,
    touchTargetSize: isMobile ? "44px" : "40px",
    touchSpacing: isMobile ? "8px" : "4px",
    className: isMobile || isTablet ? "touch-manipulation" : "",
  }
}

// Hook for responsive typography
export function useResponsiveTypography() {
  const { screenSize } = useResponsive()
  
  const typography = {
    xs: {
      h1: "text-2xl",
      h2: "text-xl",
      h3: "text-lg",
      body: "text-sm",
      caption: "text-xs",
    },
    sm: {
      h1: "text-3xl",
      h2: "text-2xl",
      h3: "text-xl",
      body: "text-base",
      caption: "text-sm",
    },
    md: {
      h1: "text-4xl",
      h2: "text-3xl",
      h3: "text-2xl",
      body: "text-base",
      caption: "text-sm",
    },
    lg: {
      h1: "text-5xl",
      h2: "text-4xl",
      h3: "text-3xl",
      body: "text-lg",
      caption: "text-base",
    },
    xl: {
      h1: "text-6xl",
      h2: "text-5xl",
      h3: "text-4xl",
      body: "text-xl",
      caption: "text-lg",
    },
    "2xl": {
      h1: "text-7xl",
      h2: "text-6xl",
      h3: "text-5xl",
      body: "text-2xl",
      caption: "text-xl",
    },
  }
  
  return typography[screenSize]
}

// Hook for responsive spacing
export function useResponsiveSpacing() {
  const { deviceType } = useResponsive()
  
  const spacing = {
    mobile: {
      xs: "0.5rem",
      sm: "1rem",
      md: "1.5rem",
      lg: "2rem",
      xl: "3rem",
    },
    tablet: {
      xs: "0.75rem",
      sm: "1.5rem",
      md: "2rem",
      lg: "3rem",
      xl: "4rem",
    },
    desktop: {
      xs: "1rem",
      sm: "2rem",
      md: "3rem",
      lg: "4rem",
      xl: "6rem",
    },
  }
  
  return spacing[deviceType]
}

// Hook for responsive images
export function useResponsiveImages() {
  const { deviceType } = useResponsive()
  
  const imageConfig = {
    mobile: {
      quality: 75,
      format: "webp",
      sizes: "(max-width: 768px) 100vw",
      aspectRatio: "16/9",
    },
    tablet: {
      quality: 80,
      format: "webp",
      sizes: "(max-width: 1024px) 50vw",
      aspectRatio: "16/9",
    },
    desktop: {
      quality: 90,
      format: "webp",
      sizes: "(max-width: 1280px) 33vw, 25vw",
      aspectRatio: "16/9",
    },
  }
  
  return imageConfig[deviceType]
}

// Hook for responsive performance optimizations
export function useResponsivePerformance() {
  const { deviceType } = useResponsive()
  
  const performance = {
    mobile: {
      lazyLoadImages: true,
      reduceAnimations: true,
      optimizeImages: true,
      preloadCritical: true,
    },
    tablet: {
      lazyLoadImages: true,
      reduceAnimations: false,
      optimizeImages: true,
      preloadCritical: true,
    },
    desktop: {
      lazyLoadImages: false,
      reduceAnimations: false,
      optimizeImages: false,
      preloadCritical: false,
    },
  }
  
  return performance[deviceType]
}

// Utility function to get responsive class names
export function getResponsiveClasses(
  baseClass: string,
  mobileClass?: string,
  tabletClass?: string,
  desktopClass?: string
): string {
  const { deviceType } = useResponsive()
  
  let className = baseClass
  
  if (deviceType === 'mobile' && mobileClass) {
    className += ` ${mobileClass}`
  } else if (deviceType === 'tablet' && tabletClass) {
    className += ` ${tabletClass}`
  } else if (deviceType === 'desktop' && desktopClass) {
    className += ` ${desktopClass}`
  }
  
  return className
}

// Export all responsive utilities
export {
  useResponsive,
  BREAKPOINTS,
  type DeviceType,
  type ScreenSize,
} 