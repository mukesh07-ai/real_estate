"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { PropertyGallery } from "@/components/property-gallery"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin, Square, Eye, Lock, Share2,
  Bed, Bath, Calendar, CheckCircle2
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { formatPrice, formatArea, getPropertyTypeColor } from "@/lib/property-utils"
import { formatDateDisplay } from "@/lib/date-utils"
import { PrintButton } from "@/components/print-button"

interface ShareablePropertyViewProps {
  propertyId: string
}

export function ShareablePropertyView({ propertyId }: ShareablePropertyViewProps) {
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showUnlockModal, setShowUnlockModal] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    fetchProperty()
  }, [propertyId])

  const fetchProperty = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${process.env.NEXT_PUBLIC_FASTAPI_BASE_URL}/api/properties/share/${propertyId}`)

      if (!response.ok) {
        throw new Error("Property not found or not available")
      }

      const data = await response.json()
      setProperty(data)
    } catch (err: any) {
      setError(err.message || "Failed to load property")
      toast({
        title: "Error",
        description: err.message || "Failed to load property",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/share/${propertyId}`

    // Try native share first (mobile/desktop with Web Share API)
    if (navigator.share) {
      try {
        await navigator.share({
          title: property?.title || "Check out this property",
          text: `Check out this property: ${property?.title || ""}`,
          url: shareUrl,
        })
      } catch (err) {
        // User cancelled share, don't show error
        console.log('Share cancelled')
      }
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(shareUrl)
        toast({
          title: "Link Copied!",
          description: "Share link copied to clipboard"
        })
      } catch (err) {
        console.error('Failed to copy:', err)
        toast({
          title: "Error",
          description: "Failed to copy link. Please try again.",
          variant: "destructive"
        })
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading property details...</p>
        </div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Property Not Found</h1>
          <p className="text-gray-600 mb-4">{error || "This property is not available"}</p>
          <Button onClick={() => router.push("/")}>Go to Home</Button>
        </div>
      </div>
    )
  }

  const location = property.location || {}
  const locationDisplay = [
    location.locality,
    location.village_city,
    location.state
  ].filter(Boolean).join(", ")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-primary">मेरी जमीन</h1>
              <Badge variant="outline">Shared Property</Badge>
            </div>
            <div className="flex gap-2">
              <PrintButton label="Print" />
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                aria-label="Share this property"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button
                onClick={() => router.push("/")}
                aria-label="Browse more properties"
              >
                Browse More Properties
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Property Gallery */}
            <PropertyGallery
              images={property.images || []}
              videos={property.videos || []}
              propertyId={propertyId}
            />

            {/* Property Title & Price */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
                <Badge style={{ backgroundColor: getPropertyTypeColor(property.category) }}>
                  {property.category}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <MapPin className="h-5 w-5" />
                <span>{locationDisplay}</span>
              </div>
              <div className="text-3xl font-bold text-primary">
                {formatPrice(property.price)}
              </div>
            </div>

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle>Property Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <Square className="h-5 w-5 text-gray-500" />
                    <div>
                      <div className="text-sm text-gray-500">Area</div>
                      <div className="font-semibold">{formatArea(property.area, property.area_unit)}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="h-5 w-5 text-gray-500" />
                    <div>
                      <div className="text-sm text-gray-500">Views</div>
                      <div className="font-semibold">{property.views || 0}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-gray-500" />
                    <div>
                      <div className="text-sm text-gray-500">Posted</div>
                      <div className="font-semibold">{formatDateDisplay(property.created_at)}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 whitespace-pre-wrap">{property.description}</p>
              </CardContent>
            </Card>

            {/* Amenities */}
            {property.amenities && property.amenities.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((amenity: string, index: number) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Documents */}
            {property.documents && property.documents.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Property Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {property.documents.map((doc: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">{doc.name}</div>
                          <div className="text-sm text-gray-500">{doc.category}</div>
                        </div>
                        <Badge variant="outline">Available</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Contact Info (Locked) */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-gray-500" />
                  Contact Owner
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm text-amber-800 mb-3">
                    To view the owner's contact details and get in touch, you need to unlock this information.
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>Get owner's phone number</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>Get owner's email address</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>Direct contact information</span>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => setShowUnlockModal(true)}
                >
                  <Lock className="h-4 w-4 mr-2" />
                  Unlock Contact Details - ₹100
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  One-time payment • Secure payment gateway • Instant access
                </p>
              </CardContent>
            </Card>

            {/* Property Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Property Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-semibold">{property.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Area:</span>
                  <span className="font-semibold">{formatArea(property.area, property.area_unit)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-semibold">{formatPrice(property.price)}</span>
                </div>
                {location.pin_code && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pin Code:</span>
                    <span className="font-semibold">{location.pin_code}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Unlock Modal - Placeholder */}
      {showUnlockModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Unlock Contact Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Payment integration is being set up. This will use Razorpay for secure payments.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Unlock Fee:</span>
                  <span className="font-semibold">₹100</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setShowUnlockModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" disabled>
                  Pay ₹100 (Coming Soon)
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
