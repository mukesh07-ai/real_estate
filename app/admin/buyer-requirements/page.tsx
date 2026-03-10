"use client"

import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { 
  CheckCircle, 
  XCircle, 
  Loader2, 
  MapPin, 
  DollarSign, 
  Square, 
  Clock, 
  User,
  Mail,
  Phone
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  VERIFICATION_STATUS,
  getPropertyTypeColor,
  formatPrice,
  formatDate,
  BUYER_REQUIREMENTS_ENDPOINTS,
} from "@/lib/buyer-requirements-config"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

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
  buyer_id: string
  created_at: string
  contact_info: {
    name: string
    phone: string
    email: string
  }
}

export default function AdminBuyerRequirementsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const backendToken = (session as any)?.token || ''
  const [requirements, setRequirements] = useState<BuyerRequirement[]>([])
  const [loading, setLoading] = useState(true)
  const [processingId, setProcessingId] = useState<string | null>(null)
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false)
  const [selectedRequirement, setSelectedRequirement] = useState<string | null>(null)
  const [rejectionReason, setRejectionReason] = useState("")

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

    fetchPendingRequirements()
  }, [session, status, isAdmin])

  const fetchPendingRequirements = async () => {
    try {
      setLoading(true)
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      
      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.adminPending}`, {
        headers: {
          "Authorization": `Bearer ${backendToken}`,
        },
      })
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error("Failed to fetch pending requirements:", response.status, errorText)
        // Set empty array and return - no toast needed
        setRequirements([])
        return
      }
      
      const data = await response.json()
      // Handle empty array gracefully
      setRequirements(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Failed to fetch pending requirements:", error)
      // Set empty array on error - no toast needed, just graceful handling
      setRequirements([])
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (requirementId: string) => {
    try {
      setProcessingId(requirementId)
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      
      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.verify}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${backendToken}`,
        },
        body: JSON.stringify({
          requirement_id: requirementId,
          status: VERIFICATION_STATUS.VERIFIED,
        }),
      })
      
      if (!response.ok) {
        throw new Error("Failed to verify requirement")
      }
      
      toast({
        title: "Requirement Verified",
        description: "Buyer requirement has been approved and is now visible to sellers.",
      })
      
      // Remove from list
      setRequirements(prev => prev.filter(r => r.id !== requirementId))
    } catch (error) {
      console.error("Failed to verify requirement:", error)
      toast({
        title: "Error",
        description: "Failed to verify requirement",
        variant: "destructive"
      })
    } finally {
      setProcessingId(null)
    }
  }

  const handleReject = async () => {
    if (!selectedRequirement) return

    try {
      setProcessingId(selectedRequirement)
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      
      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.verify}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${backendToken}`,
        },
        body: JSON.stringify({
          requirement_id: selectedRequirement,
          status: VERIFICATION_STATUS.REJECTED,
          rejection_reason: rejectionReason || "Does not meet requirements",
        }),
      })
      
      if (!response.ok) {
        throw new Error("Failed to reject requirement")
      }
      
      toast({
        title: "Requirement Rejected",
        description: "Buyer requirement has been rejected.",
      })
      
      // Remove from list
      setRequirements(prev => prev.filter(r => r.id !== selectedRequirement))
      
      // Close dialog
      setRejectDialogOpen(false)
      setSelectedRequirement(null)
      setRejectionReason("")
    } catch (error) {
      console.error("Failed to reject requirement:", error)
      toast({
        title: "Error",
        description: "Failed to reject requirement",
        variant: "destructive"
      })
    } finally {
      setProcessingId(null)
    }
  }

  const openRejectDialog = (requirementId: string) => {
    setSelectedRequirement(requirementId)
    setRejectDialogOpen(true)
  }

  const formatPriceDisplay = (price: number | null) => formatPrice(price)

  const formatDateDisplay = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getPropertyColor = (type: string) => getPropertyTypeColor(type)

  if (status === "loading" || loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-64" />
            <div className="h-4 bg-gray-200 rounded w-96" />
            <div className="space-y-4 mt-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-48 bg-gray-200 rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Verify Buyer Requirements</h1>
          <p className="text-muted-foreground">
            Review and approve buyer requirements before they go live
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Review
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{requirements.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Requirements List */}
        {requirements.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
              <h3 className="text-lg font-semibold mb-2">All Caught Up!</h3>
              <p className="text-muted-foreground">
                No pending buyer requirements to review
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {requirements.map((req) => (
              <Card key={req.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className={getPropertyColor(req.property_type)}>
                          {req.property_type}
                        </Badge>
                        {req.sub_type && (
                          <Badge variant="outline">{req.sub_type}</Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Submitted on {formatDateDisplay(req.created_at)}
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
                      Pending Review
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Description */}
                  <div>
                    <h4 className="font-semibold mb-2">Requirement Description:</h4>
                    <p className="text-sm text-muted-foreground bg-gray-50 p-4 rounded-lg">
                      {req.description}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Property Details */}
                    <div className="space-y-4">
                      <h4 className="font-semibold">Property Details:</h4>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>
                            {req.city}
                            {req.locality && `, ${req.locality}`}
                          </span>
                        </div>

                        {(req.price_min || req.price_max) && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <DollarSign className="h-4 w-4" />
                            <span>
                              Budget: {req.price_min && req.price_max
                                ? `${formatPriceDisplay(req.price_min)} - ${formatPriceDisplay(req.price_max)}`
                                : req.price_min
                                ? `Min: ${formatPriceDisplay(req.price_min)}`
                                : `Max: ${formatPriceDisplay(req.price_max)}`}
                            </span>
                          </div>
                        )}

                        {(req.area_min || req.area_max) && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Square className="h-4 w-4" />
                            <span>
                              Area: {req.area_min && req.area_max
                                ? `${req.area_min} - ${req.area_max} ${req.area_unit}`
                                : req.area_min
                                ? `Min: ${req.area_min} ${req.area_unit}`
                                : `Max: ${req.area_max} ${req.area_unit}`}
                            </span>
                          </div>
                        )}

                        {req.time_to_close && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>Timeline: {req.time_to_close.replace(/-/g, " ")}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Buyer Contact Info */}
                    <div className="space-y-4">
                      <h4 className="font-semibold">Buyer Contact Information:</h4>
                      
                      <div className="space-y-2 text-sm bg-blue-50 p-4 rounded-lg">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-blue-600" />
                          <span className="font-medium">{req.contact_info.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span>{req.contact_info.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <span>{req.contact_info.email}</span>
                        </div>
                        <p className="text-xs text-blue-700 mt-2 italic">
                          * This information will be kept private
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 pt-4 border-t">
                    <Button
                      onClick={() => handleVerify(req.id)}
                      disabled={processingId === req.id}
                      className="flex-1"
                    >
                      {processingId === req.id ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Approve
                        </>
                      )}
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => openRejectDialog(req.id)}
                      disabled={processingId === req.id}
                      className="flex-1"
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Reject Dialog */}
        <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reject Buyer Requirement</DialogTitle>
              <DialogDescription>
                Please provide a reason for rejecting this requirement. This will help the buyer understand why their submission was not approved.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="reason">Rejection Reason</Label>
                <Textarea
                  id="reason"
                  placeholder="Enter reason for rejection..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={4}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setRejectDialogOpen(false)
                  setSelectedRequirement(null)
                  setRejectionReason("")
                }}
                disabled={processingId === selectedRequirement}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleReject}
                disabled={processingId === selectedRequirement}
              >
                {processingId === selectedRequirement ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Rejecting...
                  </>
                ) : (
                  "Reject Requirement"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
