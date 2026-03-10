"use client"

import { useEffect } from 'react'

export function StructuredData() {
  useEffect(() => {
    // Get site URL from environment or use default
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://merijameen.com'
    
    // Create and append structured data script on client side only
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      "name": "मेरी जमीन",
      "description": "India's trusted real estate platform for buying, selling, and renting properties",
      "url": siteUrl,
      "logo": `${siteUrl}/logo.png`,
      "sameAs": [
        "https://www.facebook.com/profile.php?id=61584795042038",
        "https://twitter.com/merijameen",
        "https://linkedin.com/company/merijameen"
      ],
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN",
        "addressRegion": "India"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-1800-123-4567",
        "contactType": "customer service",
        "availableLanguage": ["English", "Hindi"]
      },
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "serviceType": [
        "Property Sales",
        "Property Rentals",
        "Property Management",
        "Real Estate Consulting"
      ]
    })
    
    document.head.appendChild(script)
    
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])
  
  return null
}
