import { Metadata } from "next"

export const metadata: Metadata = {
  title: "मेरी जमीन - Find Your Perfect Property Across India",
  description: "Discover residential, commercial, and agricultural properties across India. Buy, sell, and rent with confidence on मेरी जमीन - India's trusted real estate platform.",
  keywords: [
    "real estate India",
    "property for sale",
    "property for rent",
    "residential property",
    "commercial property",
    "agricultural land",
    "property search",
    "real estate platform",
    "buy property India",
    "sell property India"
  ],
  openGraph: {
    title: "मेरी जमीन - Find Your Perfect Property Across India",
    description: "Discover residential, commercial, and agricultural properties across India. Buy, sell, and rent with confidence.",
    url: "/",
    siteName: "मेरी जमीन",
    images: [
      {
        url: "/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "मेरी जमीन - Real Estate Platform",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "मेरी जमीन - Find Your Perfect Property Across India",
    description: "Discover residential, commercial, and agricultural properties across India.",
    images: ["/twitter-home.jpg"],
  },
  alternates: {
    canonical: "https://www.merijameen.in",
  },
} 