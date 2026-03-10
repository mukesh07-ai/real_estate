"use client"

import { UploadForm } from "@/components/upload-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload } from "lucide-react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation" // Import useRouter
import { useEffect } from "react" // Import useEffect

export default function UploadPage() {
  const { data: session, status } = useSession()
  const router = useRouter() // Initialize useRouter

  console.log("[UploadPage] Session status:", status);
  console.log("[UploadPage] Session data:", session);

  // Redirect unauthenticated users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login")
    }
  }, [status, router])

  if (status === "loading") {
    console.log("[UploadPage] Loading session...");
    return (
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded-xl w-64 mb-4" />
            <div className="h-4 bg-muted rounded-xl w-96 mb-8" />
            <div className="h-96 bg-muted rounded-2xl" />
          </div>
        </div>
      </div>
    )
  }

  console.log("[UploadPage] Checking authentication for rendering form. Session.user.id:", session?.user?.id);

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3 font-display text-foreground">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Upload className="h-6 w-6 text-primary" />
            </div>
            Add Your Property
          </h1>
          <p className="text-muted-foreground text-lg mt-2">
            Share your property details with thousands of potential buyers and renters
          </p>
        </div>
        {status === "authenticated" ? (
          <UploadForm />
        ) : (
          <div className="text-center text-muted-foreground py-12 bg-muted/30 rounded-2xl border border-border border-dashed">No user profile available. Please log in to add a property.</div>
        )}
      </div>
    </div>
  )
}
