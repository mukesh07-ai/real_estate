"use client"

import React, { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { Property, getCurrentUserProfile } from "@/lib/api-service"
import { PropertyFeed } from "./property-feed"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Plus, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface UserPropertiesProps {
  shouldFetch?: boolean
}

export function UserProperties({ shouldFetch = false }: UserPropertiesProps) {
  const { data: session } = useSession()
  const user = session?.user as { id?: string; name?: string | null; email?: string | null } | null
  const isAuthenticated = !!user && !!user.id
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasFetched, setHasFetched] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    if (shouldFetch && !hasFetched && isAuthenticated) {
      fetchProperties()
    }
  }, [shouldFetch, hasFetched, isAuthenticated])

  const fetchProperties = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await getCurrentUserProfile()
      
      if (!response.success || !response.data) {
        throw new Error(response.error || "Failed to fetch properties")
      }

      setProperties(response.data.properties || [])
      setHasFetched(true)
    } catch (err) {
      console.error("Error fetching properties:", err)
      const errorMessage = "Failed to load your properties"
      setError(errorMessage)
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return null
  }

  console.log('[DEBUG] UserProperties count:', properties.length, properties)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Home className="h-5 w-5 text-green-600" />
              <CardTitle>My Properties</CardTitle>
            </div>
            <Link href="/upload">
              <Button size="sm" className="bg-green-600 hover:bg-green-700" aria-label="Add new property">
                <Plus className="mr-2 h-4 w-4" />
                Add Property
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-8 text-center">
              <div className="space-y-2">
                <AlertCircle className="h-8 w-8 text-red-500 mx-auto" />
                <p className="text-gray-600">{error}</p>
              </div>
            </div>
          ) : properties.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <p className="text-gray-600">You haven't posted any properties yet.</p>
              <Link href="/search">
                <Button variant="outline">
                  <Home className="mr-2 h-4 w-4" />
                  Search Properties
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {user?.id && <PropertyFeed ownerId={user.id} showActions />}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
} 