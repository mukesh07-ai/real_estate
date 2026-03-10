"use client"

import React from "react"
import { useSession, signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Upload } from "lucide-react"
import Link from "next/link"
import { Suspense } from "react"
import dynamic from "next/dynamic"

const PublicPropertyFeed = dynamic(
  () => import("@/components/public-property-feed").then((mod) => ({ default: mod.PublicPropertyFeed })),
  { ssr: false }
)
const WelcomeDialog = dynamic(() => import("@/components/welcome-dialog"), { ssr: false })

export default function SessionAwareContent() {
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
  }, [!!session?.user, mounted])

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return <div className="h-20 bg-gray-100 rounded-lg animate-pulse" />
  }

  return (
    <>
      {showWelcome && session?.user?.name && (
        <WelcomeDialog userName={session.user.name} />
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

      {/* Property Types Section (authenticated users only) */}
      {session?.user && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Property Types</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore different types of properties available on our platform.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Link href="/search?type=residential" className="group">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                      <MapPin className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Residential</h3>
                    <Badge variant="secondary">Houses & Apartments</Badge>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/search?type=commercial" className="group">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
                      <MapPin className="h-8 w-8 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Commercial</h3>
                    <Badge variant="secondary">Offices & Shops</Badge>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/search?type=agricultural" className="group">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                      <MapPin className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Agricultural</h3>
                    <Badge variant="secondary">Farms & Land</Badge>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/search?type=industrial" className="group">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
                      <MapPin className="h-8 w-8 text-orange-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Industrial</h3>
                    <Badge variant="secondary">Factories & Warehouses</Badge>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Sign in prompt for unauthenticated users */}
      {!session?.user && (
        <section className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Button onClick={() => signIn("google")} className="bg-blue-600 hover:bg-blue-700">
              Sign in with Google
            </Button>
          </div>
        </section>
      )}
    </>
  )
}