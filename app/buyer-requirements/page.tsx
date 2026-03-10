"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Home, DollarSign, Square, Clock, Filter } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import {
  PROPERTY_TYPES,
  getPropertyTypeColor,
  formatPrice,
  formatRelativeDate,
  BUYER_REQUIREMENTS_ENDPOINTS,
  BUYER_REQUIREMENTS_ROUTES,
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

export default function BuyerRequirementsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [requirements, setRequirements] = useState<BuyerRequirement[]>([])
  const [loading, setLoading] = useState(true)
  const [searchCity, setSearchCity] = useState("")
  const [filterType, setFilterType] = useState("")
  const { toast } = useToast()

  // Redirect unauthenticated users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login")
    }
  }, [status, router])

  useEffect(() => {
    if (status === "authenticated") {
      fetchRequirements()
    }
  }, [searchCity, filterType, status])

  const fetchRequirements = async () => {
    try {
      setLoading(true)
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      
      const params = new URLSearchParams()
      if (searchCity) params.append("city", searchCity)
      if (filterType && filterType !== "all") params.append("property_type", filterType)
      
      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.list}?${params.toString()}`)
      
      if (!response.ok) {
        throw new Error("Failed to fetch requirements")
      }
      
      const data = await response.json()
      setRequirements(data)
    } catch (error) {
      console.error("Error fetching requirements:", error)
      toast({
        title: "Error",
        description: "Failed to load buyer requirements",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const formatDateDisplay = (dateString: string) => formatRelativeDate(dateString)

  const getPropertyColor = (type: string) => getPropertyTypeColor(type)

  if (status === "loading" || loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-64" />
            <div className="h-4 bg-gray-200 rounded w-96" />
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              {[1, 2, 3, 4].map((i) => (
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
            Buyer Requirements
          </h1>
          <p className="text-muted-foreground">
            Connect with Sellers selling their properties. Post your property to match with their details.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Button asChild className="sm:ml-auto">
            <Link href="/buyer-requirement">Post Your Requirement</Link>
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by city"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger>
                    <SelectValue placeholder="All property types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All property types</SelectItem>
                    {PROPERTY_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={fetchRequirements} variant="outline">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Requirements List */}
        {requirements.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No requirements found</h3>
              <p className="text-muted-foreground">
                {searchCity || filterType
                  ? "Try adjusting your filters"
                  : "Be the first to post a requirement"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {requirements.map((req) => (
              <Card key={req.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Badge variant="secondary" className={getPropertyColor(req.property_type)}>
                      {req.property_type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDateDisplay(req.created_at)}
                    </span>
                  </div>
                  {req.sub_type && (
                    <Badge variant="outline" className="mb-2 w-fit">
                      {req.sub_type}
                    </Badge>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Description */}
                  <p className="text-sm line-clamp-3">{req.description}</p>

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

                  {/* Contact Button */}
                  <div className="pt-4 border-t">
                    <p className="text-xs text-muted-foreground mb-2">
                      Interested? List your property to connect with this buyer
                    </p>
                    <Button asChild variant="outline" className="w-full">
                      <Link href="/upload">List Your Property</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
