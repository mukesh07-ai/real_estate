"use client"

import { BuyerRequirementForm } from "@/components/buyer-requirement-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, FileText } from "lucide-react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function BuyerRequirementPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  // Redirect unauthenticated users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-64 mb-4" />
            <div className="h-4 bg-gray-200 rounded w-96 mb-8" />
            <div className="h-96 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Search className="h-8 w-8 text-primary" />
            Post Your Property Requirement
          </h1>
          <p className="text-muted-foreground">
            Tell us what you're looking for and sellers will reach out to you
          </p>
        </div>

        <div className="grid gap-6 mb-8">
          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  How it Works
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>1. Fill out your property requirements</p>
                <p>2. Your post goes for verification</p>
                <p>3. Once approved, sellers can see your requirement</p>
                <p>4. Sellers with matching properties will contact you</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Browse Requirements
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-4">Are you a seller? View buyer requirements and connect with potential buyers.</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/buyer-requirements">View All Requirements</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Form */}
          <Card>
            <CardHeader>
              <CardTitle>Property Requirement Details</CardTitle>
              <CardDescription>
                Provide detailed information about the property you're looking for. Your contact information will be kept private.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BuyerRequirementForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
