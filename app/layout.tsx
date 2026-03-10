import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Inter } from "next/font/google"
import { Suspense } from "react"
import Script from "next/script"
import "../styles/globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import { AdBanner } from "@/components/ads/ad-banner"
import { AdSidebar } from "@/components/ads/ad-sidebar"
import { AdsWrapper } from "@/components/ads/ads-wrapper"
import { StructuredData } from "@/components/structured-data"
import { GoogleAnalytics } from "@/components/analytics/google-analytics"
import { FacebookPixel } from "@/components/analytics/facebook-pixel"
import CustomSessionProvider from "@/components/session-provider"
import { DebugAuthStatus } from "@/components/debug-auth-status"

/* ── Fonts ──────────────────────────────────────────────────── */
const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
})

/* ── Metadata ───────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "मेरी जमीन - Find Your Perfect Property Across India",
    template: "%s | मेरी जमीन"
  },
  description: "Discover residential, commercial, and agricultural properties across India. Buy, sell, and rent with confidence on मेरी जमीन - India's trusted real estate platform.",
  keywords: [
    "real estate", "property", "buy property", "sell property", "rent property",
    "residential property", "commercial property", "agricultural land",
    "India real estate", "property search", "property listing", "real estate platform"
  ],
  authors: [{ name: "मेरी जमीन Team" }],
  creator: "मेरी जमीन",
  publisher: "मेरी जमीन",
  formatDetection: { email: false, address: false, telephone: false },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.merijameen.in'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.merijameen.in',
    title: 'मेरी जमीन - Find Your Perfect Property Across India',
    description: 'Discover residential, commercial, and agricultural properties across India.',
    siteName: 'मेरी जमीन',
    images: [{
      url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.merijameen.in'}/og-image.jpg`,
      width: 1200, height: 630, alt: 'मेरी जमीन - Real Estate Platform', type: 'image/jpeg',
    }],
  },
  twitter: {
    card: 'summary_large_image', site: '@merijameen',
    title: 'मेरी जमीन - Find Your Perfect Property Across India',
    description: 'Discover residential, commercial, and agricultural properties across India.',
    images: [`${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.merijameen.in'}/twitter-image.jpg`],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_VERIFICATION,
    yahoo: process.env.YAHOO_VERIFICATION,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F4F0' },
    { media: '(prefers-color-scheme: dark)', color: '#0F0E0D' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolageGrotesque.variable} ${inter.variable}`}
    >
      <head>
        {/* FOUC prevention — runs before CSS to apply correct theme immediately.
            Syncs next-themes 'dark' class AND our data-theme attribute. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var t=s||p;document.documentElement.setAttribute('data-theme',t);if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.svg" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen antialiased">
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2345145651218546"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        <Script
          async
          src="https://cdn.ampproject.org/v0/amp-ad-0.1.js"
          strategy="afterInteractive"
        />

        <CustomSessionProvider>
          <ThemeProvider>
            {/* Structured Data */}
            <StructuredData />

            {/* Analytics */}
            <Suspense fallback={null}>
              <GoogleAnalytics />
              <FacebookPixel />
            </Suspense>

            {/* Top Ad Banner */}
            <AdsWrapper type="banner-top">
              <Suspense fallback={null}>
                <AdBanner position="top" />
              </Suspense>
            </AdsWrapper>

            <div className="min-h-screen flex flex-col bg-background">
              <Navigation />

              <main className="flex-1 w-full">
                {/* Sidebar Ads — Desktop only, positioned absolutely so they don't affect layout */}
                <AdsWrapper type="sidebar-left">
                  <Suspense fallback={null}>
                    <div className="hidden xl:flex fixed left-0 top-1/2 transform -translate-y-1/2 z-40">
                      <AdSidebar position="left" />
                    </div>
                  </Suspense>
                </AdsWrapper>
                <AdsWrapper type="sidebar-right">
                  <Suspense fallback={null}>
                    <div className="hidden xl:flex fixed right-0 top-1/2 transform -translate-y-1/2 z-40">
                      <AdSidebar position="right" />
                    </div>
                  </Suspense>
                </AdsWrapper>

                {/* Main Content — full width */}
                <div className="w-full min-h-[calc(100vh-200px)]">
                  {children}
                </div>
              </main>

              {/* Footer — full width */}
              <Footer />

              {/* Bottom Ad Banner */}
              <AdsWrapper type="banner-bottom">
                <Suspense fallback={null}>
                  <AdBanner position="bottom" />
                </Suspense>
              </AdsWrapper>
            </div>

            <Toaster />
            <DebugAuthStatus />
          </ThemeProvider>
        </CustomSessionProvider>
      </body>
    </html>
  )
}
