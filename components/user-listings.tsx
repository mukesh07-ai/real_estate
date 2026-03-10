"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Edit, Eye, Plus, AlertTriangle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { DeletePropertyButton } from "@/components/delete-property-button"
import { getUserProperties } from "@/lib/api-service"
import { getListingLimitInfo, getListingLimitMessage } from "@/lib/listing-limits"
import type { User } from "@/lib/api-service"
import { useSession } from "next-auth/react"

interface UserListingsProps {
  userId: string
}

export function UserListings({ userId }: UserListingsProps) {
  const [properties, setProperties] = useState<any[]>([])
  const { data: session } = useSession()
  const user = session?.user
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        console.log("Fetching properties for user:", userId)

        // Get user properties using the API service
        // Pass token from session for authenticated request
        const token = (session as any)?.token
        const userPropertiesResponse = await getUserProperties(userId, token)
        if (userPropertiesResponse.success && userPropertiesResponse.data) {
          setProperties(userPropertiesResponse.data)
          console.log("Found properties:", userPropertiesResponse.data.length)
        } else {
          setProperties([])
          console.log("No properties found or error occurred")
        }

        // Get current user info for listing limits
        // const currentUserResponse = await getCurrentUser() // This line is removed
        // if (currentUserResponse.success && currentUserResponse.data) { // This line is removed
        //   setUser(currentUserResponse.data) // This line is removed
        // } else { // This line is removed
        //   setUser(null) // This line is removed
        // } // This line is removed
      } catch (err) {
        console.error("Error fetching user properties:", err)
        setError("Error loading your properties. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [userId])

  // Get listing limit info
  const listingLimitInfo = user ? getListingLimitInfo(properties.length, user.userType || "") : null
  const limitMessage = user ? getListingLimitMessage(properties.length, user.userType || "") : null

  if (loading) {
    return (
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600">Loading your properties...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">{error}</p>
        <Button onClick={() => window.location.reload()} className="mt-4">
          Try Again
        </Button>
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="rounded-full bg-muted p-6 mb-4">
          <Plus className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium mb-2">No properties listed yet</h3>
        <p className="text-sm text-muted-foreground mb-4">Start listing your properties to reach potential buyers.</p>
        <Button asChild>
          <Link href="/upload">Add Property</Link>
        </Button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold">
            Your Properties
          </h2>
          {listingLimitInfo && (
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={listingLimitInfo.hasReachedLimit ? "destructive" : "secondary"}>
                {listingLimitInfo.current}/{listingLimitInfo.limit}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {user?.userType} account
              </span>
            </div>
          )}
        </div>
        {listingLimitInfo?.hasReachedLimit ? (
          <Button asChild variant="outline" disabled>
            <span>
              <Plus className="h-4 w-4 mr-2" />
              Listing Limit Reached
            </span>
          </Button>
        ) : (
          <Button asChild>
            <Link href="/upload">
              <Plus className="h-4 w-4 mr-2" />
              Add Property
            </Link>
          </Button>
        )}
      </div>

      {listingLimitInfo?.hasReachedLimit && limitMessage && (
        <Alert className="mb-4">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {limitMessage}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {properties.map((property) => {
          // Format property data safely
          const formattedProperty = {
            id: property.id || "",
            title: property.title || "Untitled Property",
            price: property.price || 0,
            images: Array.isArray(property.images) ? property.images : [],
            location: property.location || property.locationDetails || null,
          }

          // Format location
          const formattedLocation = formattedProperty.location
            ? typeof formattedProperty.location === 'string' 
              ? formattedProperty.location
              : `${formattedProperty.location.city || formattedProperty.location.villageCity || ""}, ${formattedProperty.location.state || ""}`.replace(
                  /^,\s*|,\s*$/g,
                  "",
                )
            : "Location not specified"


          // Get first image download_url or placeholder
          let firstImage = "/placeholder.svg"
          if (formattedProperty.images.length > 0) {
            const imgObj = formattedProperty.images[0]
            if (imgObj && typeof imgObj === 'object' && imgObj.download_url) {
              firstImage = imgObj.download_url
            } else if (typeof imgObj === 'string') {
              firstImage = imgObj
            }
          }

          return (
            <Card key={formattedProperty.id} className="overflow-hidden">
              <div className="aspect-video relative">
                <Image
                  src={firstImage || "/placeholder.svg"}
                  alt={formattedProperty.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                  {formattedProperty.title}
                </h3>
                <p className="text-2xl font-bold text-green-600 mb-2">
                  ₹{formattedProperty.price.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground mb-3">
                  {formattedLocation}
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <div className="flex gap-2 w-full">
                  <Button asChild variant="outline" size="sm" aria-label={`View property: ${formattedProperty.title}`}>
                    <Link href={`/property/${formattedProperty.id}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="flex-1" aria-label={`Edit property: ${formattedProperty.title}`}>
                    <Link href={`/property/${formattedProperty.id}/edit`}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Link>
                  </Button>
                  <DeletePropertyButton 
                    propertyId={formattedProperty.id} 
                    propertyTitle={formattedProperty.title}
                  />
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
