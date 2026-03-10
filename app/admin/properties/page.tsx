"use client"

import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Eye, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import apiService from "@/lib/api-service"

interface Property {
  id: string
  title: string
  description: string
  price: number
  type: string
  category: string
  area: number
  area_unit: string
  location?: {
    village_city: string
    district: string
    state: string
  }
  verification_status: string
  verified_by?: string
  verified_at?: string
  owner_id: string
  created_at: string
}

export default function AdminPropertiesPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [processingId, setProcessingId] = useState<string | null>(null)

  const isAdmin = session?.user?.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL

  useEffect(() => {
    if (status === "loading") return

    if (!session) {
      router.push("/auth/login")
      return
    }

    if (!isAdmin) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive"
      })
      router.push("/")
      return
    }

    fetchPendingProperties()
  }, [session, status, isAdmin])

  const fetchPendingProperties = async () => {
    try {
      setLoading(true)
      const data = await apiService.get("/api/properties/admin/pending")
      setProperties(data.items || [])
    } catch (error) {
      console.error("Failed to fetch pending properties:", error)
      toast({
        title: "Error",
        description: "Failed to load pending properties",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (propertyId: string) => {
    try {
      setProcessingId(propertyId)
      await apiService.post(`/api/properties/admin/${propertyId}/verify`)
      
      toast({
        title: "Property Verified",
        description: "Property has been approved and is now visible to users.",
      })
      
      // Remove from list
      setProperties(prev => prev.filter(p => p.id !== propertyId))
    } catch (error) {
      console.error("Failed to verify property:", error)
      toast({
        title: "Error",
        description: "Failed to verify property",
        variant: "destructive"
      })
    } finally {
      setProcessingId(null)
    }
  }

  const handleReject = async (propertyId: string) => {
    try {
      setProcessingId(propertyId)
      await apiService.post(`/api/properties/admin/${propertyId}/reject`)
      
      toast({
        title: "Property Rejected",
        description: "Property has been rejected and will not be visible to users.",
        variant: "destructive"
      })
      
      // Remove from list
      setProperties(prev => prev.filter(p => p.id !== propertyId))
    } catch (error) {
      console.error("Failed to reject property:", error)
      toast({
        title: "Error",
        description: "Failed to reject property",
        variant: "destructive"
      })
    } finally {
      setProcessingId(null)
    }
  }

  const viewProperty = (propertyId: string) => {
    router.push(`/property/${propertyId}`)
  }

  if (status === "loading" || loading) {
    return (
      <div className="container mx-auto py-10 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!isAdmin) {
    return null
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Property Verification</h1>
        <p className="text-muted-foreground mt-2">
          Review and approve properties pending verification
        </p>
      </div>

      {properties.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">No properties pending verification</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {properties.map((property) => (
            <Card key={property.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{property.title}</CardTitle>
                    <CardDescription className="mt-2">
                      {property.description.substring(0, 150)}
                      {property.description.length > 150 ? "..." : ""}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="ml-4">
                    {property.verification_status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 mb-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Price:</span>
                      <p className="font-semibold">₹{property.price.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <p className="font-semibold capitalize">{property.type}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Area:</span>
                      <p className="font-semibold">
                        {property.area} {property.area_unit}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Category:</span>
                      <p className="font-semibold capitalize">{property.category}</p>
                    </div>
                  </div>

                  {property.location && (
                    <div>
                      <span className="text-sm text-muted-foreground">Location:</span>
                      <p className="text-sm">
                        {property.location.village_city}, {property.location.district},{" "}
                        {property.location.state}
                      </p>
                    </div>
                  )}

                  <div>
                    <span className="text-sm text-muted-foreground">Submitted:</span>
                    <p className="text-sm">
                      {new Date(property.created_at).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 flex-wrap">
                  <Button
                    onClick={() => viewProperty(property.id)}
                    variant="outline"
                    size="sm"
                    disabled={processingId === property.id}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  <Button
                    onClick={() => handleVerify(property.id)}
                    variant="default"
                    size="sm"
                    disabled={processingId === property.id}
                  >
                    {processingId === property.id ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <CheckCircle className="h-4 w-4 mr-2" />
                    )}
                    Verify & Approve
                  </Button>
                  <Button
                    onClick={() => handleReject(property.id)}
                    variant="destructive"
                    size="sm"
                    disabled={processingId === property.id}
                  >
                    {processingId === property.id ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <XCircle className="h-4 w-4 mr-2" />
                    )}
                    Reject
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
