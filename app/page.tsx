"use client"

import React, { Suspense } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Search, Upload, TrendingUp, Shield, Users, Home, Building2, Key, MessageSquare, Star, ArrowRight, CheckCircle, Smartphone, Award, Clock, DollarSign } from "lucide-react"
import Link from "next/link"
import dynamic from "next/dynamic"

// Dynamically import all components that use session context with loading fallbacks
const PropertyFeed = dynamic(
  () => import("@/components/property-feed").then(mod => mod.PropertyFeed),
  {
    ssr: false,
    loading: () => <div className="h-96 bg-gray-100 rounded-lg animate-pulse" />
  }
)
const SearchFormWrapper = dynamic(
  () => import("@/components/search-form-wrapper").then(mod => mod.SearchFormWrapper),
  {
    ssr: false,
    loading: () => <div className="h-32 bg-white/90 backdrop-blur rounded-lg animate-pulse" />
  }
)
const PublicPropertyFeed = dynamic(
  () => import("@/components/public-property-feed").then(mod => mod.PublicPropertyFeed),
  {
    ssr: false,
    loading: () => <div className="h-96 bg-gray-100 rounded-lg animate-pulse" />
  }
)
const WelcomeDialog = dynamic(() => import("@/components/welcome-dialog"), { ssr: false })


export default function HomePage() {
  const { data: session } = useSession()
  const [showWelcome, setShowWelcome] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  React.useEffect(() => {
    if (session?.user && mounted) {
      const shown = window.localStorage.getItem("welcome_shown")
      if (!shown) {
        setShowWelcome(true)
        window.localStorage.setItem("welcome_shown", "1")
      }
    }
  }, [session?.user, mounted])


  // NOTE: We intentionally do NOT use an !mounted early-return for the full page
  // because that causes hydration mismatch (server skeleton vs client full render).
  // Instead we suppressHydrationWarning only on session-dependent sections below.

  return (
    <div className="min-h-screen">
      {showWelcome && session?.user?.name && (
        <WelcomeDialog userName={session.user.name} />
      )}

      {/* ============ HERO SECTION WITH SEARCH ============ */}
      <section className="relative min-h-[92vh] flex flex-col justify-center text-white overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85&auto=format&fit=crop')`,
          }}
        />

        {/* Multi-layer gradient overlay for depth and text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-primary/60 to-slate-900/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        {/* Decorative blurred orbs */}
        <div className="absolute top-20 right-[10%] w-96 h-96 rounded-full bg-primary/30 blur-[120px] opacity-60 pointer-events-none" />
        <div className="absolute bottom-20 left-[5%] w-72 h-72 rounded-full bg-accent/20 blur-[100px] opacity-50 pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full pt-20 pb-10">

          {/* Animated entrance wrapper */}
          <div className="hero-animate text-center mb-10 md:mb-14">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 text-white/90 text-xs md:text-sm font-medium mb-6 shadow-lg">
              <TrendingUp className="h-3.5 w-3.5 text-accent flex-shrink-0" />
              India's Premium Real Estate Platform
            </div>

            {/* Main Headline — Bricolage Grotesque */}
            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-5 leading-[1.05] tracking-tight text-white drop-shadow-lg"
              style={{ fontFamily: 'var(--font-bricolage)' }}
            >
              Find Your{' '}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-amber-300 to-accent">
                  Dream
                </span>
              </span>
              {' '}Property
            </h1>

            {/* Subheadline — Inter body font */}
            <p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-8"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Browse verified listings, connect with trusted sellers,<br className="hidden md:block" /> and invest in your future with confidence.
            </p>

            {/* Quick CTA links */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              <a
                href="/search?propertyType=apartment"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                🏠 Apartments
              </a>
              <a
                href="/search?propertyType=villa"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                🏡 Villas
              </a>
              <a
                href="/search?propertyType=commercial"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                🏢 Commercial
              </a>
              <a
                href="/search?propertyType=land"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                🌿 Land
              </a>
            </div>
          </div>

          {/* Glassmorphism Search Bar */}
          <div className="hero-animate-delay max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-4 md:p-6 ring-1 ring-white/10">
              <Suspense fallback={<div className="h-16 md:h-20 bg-white/10 rounded-2xl animate-pulse" />}>
                <SearchFormWrapper />
              </Suspense>
            </div>
          </div>

          {/* Quick Stats — glassmorphism */}
          <div className="hero-animate-delay2 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-8 md:mt-10 max-w-4xl mx-auto">
            {[
              { value: "50K+", label: "Active Listings" },
              { value: "100K+", label: "Happy Users" },
              { value: "25+", label: "Cities" },
              { value: "₹10Cr+", label: "Transactions" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center bg-white/8 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-4 md:py-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
              >
                <div
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-0.5 tracking-tight"
                  style={{ fontFamily: 'var(--font-bricolage)' }}
                >
                  {stat.value}
                </div>
                <p
                  className="text-xs md:text-sm text-white/70 font-medium"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade to page background */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>


      {/* ============ PROPERTY TYPE FILTERS ============ */}
      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8 font-display">Search By Property Type</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
            {[
              { icon: Home, label: "Apartments", href: "/search?propertyType=apartment" },
              { icon: Building2, label: "Villas", href: "/search?propertyType=villa" },
              { icon: Key, label: "Commercial", href: "/search?propertyType=commercial" },
              { icon: MapPin, label: "Land", href: "/search?propertyType=land" },
              { icon: Upload, label: "Sell Property", href: "/upload" }
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <Link key={i} href={item.href} className="group outline-none">
                  <Card className="hover:shadow-xl hover:border-primary/50 transition-all duration-300 cursor-pointer h-full border-border bg-card">
                    <CardContent className="p-6 text-center">
                      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors duration-300">
                        <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                      </div>
                      <p className="font-semibold text-foreground">{item.label}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============ LATEST PROPERTIES SECTION ============ */}
      <section className="py-16 bg-muted/50 border-y border-border" suppressHydrationWarning>
        {mounted && !session?.user && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 font-display">Featured Properties</h2>
                <p className="text-muted-foreground">Handpicked listings just for you</p>
              </div>
              <Link href="/search">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground hidden sm:flex">
                  View All <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
            <Suspense fallback={<div className="h-20 bg-gray-100 rounded-lg animate-pulse" />}>
              <PublicPropertyFeed limit={12} />
            </Suspense>
          </div>
        )}
      </section>

      {/* ============ USER WELCOME SECTION ============ */}
      <section suppressHydrationWarning>
        {mounted && session?.user && (
          <div className="py-12 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="bg-primary/5 border-primary/20 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <Star className="w-64 h-64 text-primary" />
                </div>
                <CardContent className="p-8 md:p-10 relative z-10">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 font-display">Welcome back, {session.user.name}!</h2>
                      <p className="text-muted-foreground text-lg">Manage your properties, view analytics, and reach more buyers.</p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <Link href="/profile">
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Manage Properties</Button>
                      </Link>
                      <Link href="/upload">
                        <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">Post New Property</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </section>

      {/* ============ WHY CHOOSE US SECTION ============ */}
      <section className="py-16 md:py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">Why Choose मेरी जमीन?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join India's most trusted real estate platform trusted by millions
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: Shield, title: "Verified Properties", desc: "All listings verified and authenticated for safety" },
              { icon: TrendingUp, title: "Market Insights", desc: "Real-time data and trends for informed decisions" },
              { icon: Clock, title: "Fast Listings", desc: "Get your property listed in minutes" },
              { icon: Award, title: "Expert Support", desc: "24/7 support from real estate experts" }
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <Card key={i} className="border-border bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-6 md:p-8">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS SECTION ============ */}
      <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12 md:mb-16 font-display">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-0.5 bg-border/60 z-0"></div>

            <div className="text-center relative z-10">
              <div className="w-14 h-14 bg-primary text-primary-foreground shadow-lg shadow-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold ring-4 ring-background">1</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Search Properties</h3>
              <p className="text-muted-foreground px-2">Browse thousands of verified listings with advanced filters</p>
            </div>
            <div className="text-center relative z-10">
              <div className="w-14 h-14 bg-primary text-primary-foreground shadow-lg shadow-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold ring-4 ring-background">2</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Connect with Sellers</h3>
              <p className="text-muted-foreground px-2">Message sellers directly and get instant responses</p>
            </div>
            <div className="text-center relative z-10">
              <div className="w-14 h-14 bg-primary text-primary-foreground shadow-lg shadow-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold ring-4 ring-background">3</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Make Your Deal</h3>
              <p className="text-muted-foreground px-2">Negotiate and finalize your dream property with ease</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS SECTION ============ */}
      <section className="py-16 md:py-20 lg:py-24 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12 font-display">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: "Rajesh Kumar",
                role: "Mumbai",
                text: "Found my dream apartment in just 2 weeks. The verification process was transparent and trustworthy!",
                rating: 5
              },
              {
                name: "Priya Singh",
                role: "Bangalore",
                text: "Sold my property at the best price. The platform made it so easy to connect with genuine buyers.",
                rating: 5
              },
              {
                name: "Amit Patel",
                role: "Delhi",
                text: "Best real estate platform I've used. The support team was incredibly helpful throughout the process.",
                rating: 5
              }
            ].map((item, i) => (
              <Card key={i} className="border-border bg-card">
                <CardContent className="p-8">
                  <div className="flex mb-6">
                    {[...Array(item.rating)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 text-accent fill-accent mr-1" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 text-lg italic">"{item.text}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{item.name}</p>
                      <p className="text-sm text-primary">{item.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display tracking-tight">Ready to Find Your Perfect Property?</h2>
          <p className="text-xl mb-10 text-primary-foreground/90 max-w-2xl mx-auto">
            Join thousands of satisfied customers who found their dream property on मेरी जमीन
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/search">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 h-12 text-md w-full sm:w-auto">Browse Properties</Button>
            </Link>
            <span suppressHydrationWarning>
              {mounted && !session?.user && (
                <Link href="/auth/signin">
                  <Button size="lg" variant="outline" className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white backdrop-blur-md px-8 h-12 text-md w-full sm:w-auto">Sign In / Register</Button>
                </Link>
              )}
            </span>
          </div>
        </div>
      </section>

      {/* ============ STRUCTURED DATA FOR SEO ============ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "मेरी जमीन",
            "description": "India's trusted real estate platform for buying, selling, and renting properties",
            "url": "https://merijameen.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://merijameen.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })
        }}
      />
    </div>
  )
}

function StaticHomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Find Your Perfect Property
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
            India's most trusted real estate platform. Discover verified properties,
            get market insights, and connect with trusted sellers.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose मेरी जमीन?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide a comprehensive platform for all your real estate needs with verified listings and trusted services.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Verified Properties</h3>
                <p className="text-gray-600">
                  All properties are verified and authenticated for your safety and peace of mind.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Market Insights</h3>
                <p className="text-gray-600">
                  Get real-time market data and trends to make informed property decisions.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
                <p className="text-gray-600">
                  Our team of real estate experts is here to help you every step of the way.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

function SessionAwarePage() {
  const { data: session } = useSession()
  const [showWelcome, setShowWelcome] = React.useState(false)

  React.useEffect(() => {
    if (session?.user) {
      const shown = window.localStorage.getItem("welcome_shown")
      if (!shown) {
        setShowWelcome(true)
        window.localStorage.setItem("welcome_shown", "1")
      }
    }
  }, [!!session?.user])

  return (
    <div className="min-h-screen">
      {showWelcome && session?.user?.name && (
        <WelcomeDialog userName={session.user.name} />
      )}

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Find Your Perfect Property
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
            India's most trusted real estate platform. Discover verified properties,
            get market insights, and connect with trusted sellers.
          </p>
        </div>
      </section>

      {/* User Properties Section (for authenticated users) */}
      {session?.user && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card>
              <CardContent className="p-6 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome back, {session.user.name}!</h2>
                <p className="text-gray-600 mb-6">Manage your properties from your profile page</p>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Public Properties Section (unauthenticated users) */}
      {!session?.user && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Properties</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Browse a curated selection of the newest listings.</p>
            </div>
            <Suspense fallback={<div className="h-20 bg-gray-100 rounded-lg animate-pulse" />}>
              <PublicPropertyFeed limit={25} />
            </Suspense>
          </div>
        </section>
      )}

      {/* Search Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Your Dream Property</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Search through thousands of verified properties across India. Filter by location, type, price, and more.
            </p>
          </div>
          <Suspense fallback={<div className="h-20 bg-gray-100 rounded-lg animate-pulse" />}>
            <SearchFormWrapper />
          </Suspense>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose मेरी जमीन?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide a comprehensive platform for all your real estate needs with verified listings and trusted services.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Verified Properties</h3>
                <p className="text-gray-600">
                  All properties are verified and authenticated for your safety and peace of mind.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Market Insights</h3>
                <p className="text-gray-600">
                  Get real-time market data and trends to make informed property decisions.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
                <p className="text-gray-600">
                  Our team of real estate experts is here to help you every step of the way.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Property?</h2>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of satisfied customers who found their dream property on मेरी जमीन.
          </p>
        </div>
      </section>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "मेरी जमीन",
            "description": "India's trusted real estate platform for buying, selling, and renting properties",
            "url": "https://merijameen.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://merijameen.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })
        }}
      />
    </div>
  )
}