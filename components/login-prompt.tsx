"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export function LoginPrompt() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <h2 className="text-xl font-bold mb-4">Sign in to see more properties</h2>
      <p className="text-gray-600 mb-6">
        Get access to exclusive listings and personalized recommendations.
      </p>
      <Button asChild>
        <Link href="/auth/login">
          Continue to Login <ChevronRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </div>
  )
}