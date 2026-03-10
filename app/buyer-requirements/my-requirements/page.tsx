"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Square, 
  Clock, 
  Plus,
  CheckCircle,
  XCircle,
  Loader2,
  Trash2,
  AlertCircle
} from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import {
  VERIFICATION_STATUS,
  getPropertyTypeColor,
  formatPrice,
  formatDate,
  BUYER_REQUIREMENTS_ENDPOINTS,
  BUYER_REQUIREMENTS_ROUTES,
} from "@/lib/buyer-requirements-config"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface BuyerRequirement {
  id: string
  description: string
  price_min: number | null
  price_max: number | null
  city: string
  locality: string | null
  property_type: string
  sub_type: string | null
  area_min: number | null
  area_max: number | null
  area_unit: string
  time_to_close: string | null
  verification_status: string
  verified_by: string | null
  verified_at: string | null
  created_at: string
  contact_info: {
    name: string
    phone: string
    email: string
  }
}

export default function MyRequirementsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const backendToken = (session as any)?.token || ''
  const [requirements, setRequirements] = useState<BuyerRequirement[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const { toast } = useToast()

  // Redirect if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login")
    }
  }, [status, router])

  useEffect(() => {
    if (status === "authenticated") {
      fetchMyRequirements()
    }
  }, [status])

  const fetchMyRequirements = async () => {
    try {
      setLoading(true)
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      
      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.myRequirements}`, {
        headers: {
          "Authorization": `Bearer ${backendToken}`,
        },
      })
      
      if (!response.ok) {
        throw new Error("Failed to fetch requirements")
      }
      
      const data = await response.json()
      setRequirements(data)
    } catch (error) {
      console.error("Error fetching requirements:", error)
      toast({
        title: "Error",
        description: "Failed to load your requirements",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      setDeleting(true)
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      
      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.delete(id)}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${backendToken}`,
        },
      })
      
      if (!response.ok) {
        throw new Error("Failed to delete requirement")
      }
      
      toast({
        title: "Success",
        description: "Requirement deleted successfully",
      })
      
      // Refresh the list
      fetchMyRequirements()
    } catch (error) {
      console.error("Error deleting requirement:", error)
      toast({
        title: "Error",
        description: "Failed to delete requirement",
        variant: "destructive",
      })
    } finally {
      setDeleting(false)
      setDeleteId(null)
    }
  }

  const formatPriceDisplay = (price: number | null) => formatPrice(price)

  const formatDateDisplay = (dateString: string) => formatDate(dateString)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case VERIFICATION_STATUS.VERIFIED:
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        )
      case VERIFICATION_STATUS.REJECTED:
        return (
          <Badge className="bg-red-100 text-red-800">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        )
      default:
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            Pending Verification
          </Badge>
        )
    }
  }

  const getPropertyColor = (type: string) => getPropertyTypeColor(type)

  if (status === "loading" || loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-64" />
            <div className="h-4 bg-gray-200 rounded w-96" />
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              {[1, 2].map((i) => (
                <div key={i} className="h-64 bg-gray-200 rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Search className="h-8 w-8 text-primary" />
            My Requirements
          </h1>
          <p className="text-muted-foreground">
            View and manage your property requirements
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Button asChild>
            <Link href={BUYER_REQUIREMENTS_ROUTES.post}>
              <Plus className="h-4 w-4 mr-2" />
              Post New Requirement
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={BUYER_REQUIREMENTS_ROUTES.browse}>Browse All Requirements</Link>
          </Button>
        </div>

        {/* Requirements List */}
        {requirements.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No requirements yet</h3>
              <p className="text-muted-foreground mb-4">
                Post your first requirement and let sellers find you
              </p>
              <Button asChild>
                <Link href={BUYER_REQUIREMENTS_ROUTES.post}>
                  <Plus className="h-4 w-4 mr-2" />
                  Post Requirement
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {requirements.map((req) => (
              <Card key={req.id} className="relative">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="space-y-2">
                      {getStatusBadge(req.verification_status)}
                        <Badge className={getPropertyColor(req.property_type)}>
                        {req.property_type}
                      </Badge>
                      {req.sub_type && (
                        <Badge variant="outline">{req.sub_type}</Badge>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeleteId(req.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Posted on {formatDateDisplay(req.created_at)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Status Info */}
                  {req.verification_status === VERIFICATION_STATUS.PENDING && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                      <div className="text-xs text-yellow-800">
                        <p className="font-medium">Pending Verification</p>
                        <p>Your requirement is being reviewed by our admin team.</p>
                      </div>
                    </div>
                  )}

                  {req.verification_status === VERIFICATION_STATUS.VERIFIED && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <div className="text-xs text-green-800">
                        <p className="font-medium">Verified & Live</p>
                        <p>Sellers can now see your requirement.</p>
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <p className="text-sm font-medium mb-1">What you're looking for:</p>
                    <p className="text-sm text-muted-foreground">{req.description}</p>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-sm">
                    {/* Location */}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {req.city}
                        {req.locality && `, ${req.locality}`}
                      </span>
                    </div>

                    {/* Price Range */}
                    {(req.price_min || req.price_max) && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="h-4 w-4" />
                        <span>
                          {req.price_min && req.price_max
                            ? `${formatPrice(req.price_min)} - ${formatPrice(req.price_max)}`
                            : req.price_min
                            ? `Min: ${formatPrice(req.price_min)}`
                            : `Max: ${formatPrice(req.price_max)}`}
                        </span>
                      </div>
                    )}

                    {/* Area Range */}
                    {(req.area_min || req.area_max) && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Square className="h-4 w-4" />
                        <span>
                          {req.area_min && req.area_max
                            ? `${req.area_min} - ${req.area_max} ${req.area_unit}`
                            : req.area_min
                            ? `Min: ${req.area_min} ${req.area_unit}`
                            : `Max: ${req.area_max} ${req.area_unit}`}
                        </span>
                      </div>
                    )}

                    {/* Time to Close */}
                    {req.time_to_close && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{req.time_to_close.replace(/-/g, " ")}</span>
                      </div>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="pt-4 border-t">
                    <p className="text-xs font-medium mb-2">Your Contact Information:</p>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>Name: {req.contact_info.name}</p>
                      <p>Phone: {req.contact_info.phone}</p>
                      <p>Email: {req.contact_info.email}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 italic">
                      * This information is kept private and only shared with verified sellers
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete your requirement. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deleteId && handleDelete(deleteId)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}
