"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileSearch, MapPin, DollarSign, Square, Clock, Edit, Trash2, Plus } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import {
  formatPrice,
  formatRelativeDate,
  getPropertyTypeColor,
  BUYER_REQUIREMENTS_ENDPOINTS,
} from "@/lib/buyer-requirements-config"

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
  created_at: string
}

interface UserBuyerRequirementsProps {
  shouldFetch?: boolean
}

export function UserBuyerRequirements({ shouldFetch = false }: UserBuyerRequirementsProps) {
  const { data: session } = useSession()
  const [requirements, setRequirements] = useState<BuyerRequirement[]>([])
  const [loading, setLoading] = useState(false)
  const [hasFetched, setHasFetched] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    if (shouldFetch && !hasFetched && session) {
      fetchMyRequirements()
    }
  }, [shouldFetch, hasFetched, session])

  const fetchMyRequirements = async () => {
    if (!session) return
    
    try {
      setLoading(true)
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      
      const token = (session as any)?.token || (session as any)?.accessToken
      
      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.myRequirements}`, {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...(token && { "Authorization": `Bearer ${token}` }),
        },
      })
      
      if (!response.ok) {
        throw new Error("Failed to fetch requirements")
      }
      
      const data = await response.json()
      setRequirements(data)
      setHasFetched(true)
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
    if (!confirm("Are you sure you want to delete this requirement?")) return
    if (!session) return

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      const token = (session as any)?.token || (session as any)?.accessToken
      
      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.delete(id)}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...(token && { "Authorization": `Bearer ${token}` }),
        },
      })

      if (!response.ok) {
        throw new Error("Failed to delete requirement")
      }

      toast({
        title: "Success",
        description: "Requirement deleted successfully",
      })

      fetchMyRequirements()
    } catch (error) {
      console.error("Error deleting requirement:", error)
      toast({
        title: "Error",
        description: "Failed to delete requirement",
        variant: "destructive",
      })
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: "Pending Review", variant: "secondary" as const },
      verified: { label: "Verified", variant: "default" as const },
      rejected: { label: "Rejected", variant: "destructive" as const },
    }
    const config = statusConfig[status as keyof typeof statusConfig] || { label: status, variant: "secondary" as const }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  // Show loading only if we're actually fetching
  if (loading && hasFetched) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-48 bg-gray-200 rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  // Show loading on first fetch
  if (loading && !hasFetched) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">My Requirements</h2>
        <Button asChild>
          <Link href="/buyer-requirement">
            <Plus className="h-4 w-4 mr-2" />
            Post New Requirement
          </Link>
        </Button>
      </div>

      {requirements.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileSearch className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No requirements yet</h3>
            <p className="text-muted-foreground">
              Post your first requirement to connect with property sellers
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {requirements.map((req) => (
            <Card key={req.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className={getPropertyTypeColor(req.property_type)}>
                        {req.property_type}
                      </Badge>
                      {getStatusBadge(req.verification_status)}
                      <span className="text-xs text-muted-foreground">
                        {formatRelativeDate(req.created_at)}
                      </span>
                    </div>
                    {req.sub_type && (
                      <Badge variant="outline" className="mb-2">
                        {req.sub_type}
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/buyer-requirement?edit=${req.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(req.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm">{req.description}</p>

                <div className="grid grid-cols-2 gap-3 text-sm">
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
                        {req.price_min && req.price_max
                          ? `${formatPrice(req.price_min)} - ${formatPrice(req.price_max)}`
                          : req.price_min
                          ? `Min: ${formatPrice(req.price_min)}`
                          : `Max: ${formatPrice(req.price_max)}`}
                      </span>
                    </div>
                  )}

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

                  {req.time_to_close && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{req.time_to_close.replace(/-/g, " ")}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
