"use client"

import React, { useEffect, useState } from "react"
import { getAllProperties, type Property } from "@/lib/api-service"
import { formatPrice, formatArea, getPropertyTypeColor, formatLocation, getPurposeBadgeColor } from "@/lib/property-utils"
import { formatDateDisplay } from "@/lib/date-utils"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Share2, Eye, MapPin, Calendar, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

interface PublicPropertyFeedProps {
  limit?: number
  noAutoLoad?: boolean
}

export function PublicPropertyFeed({ limit = 25, noAutoLoad = false }: PublicPropertyFeedProps) {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(!noAutoLoad)
  const [error, setError] = useState<string | null>(null)
  const [hasLoaded, setHasLoaded] = useState(false)
  const { toast } = useToast()

  const fetchProperties = async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await getAllProperties()
      if (result?.success && Array.isArray(result.data)) {
        setProperties(limit ? result.data.slice(0, limit) : result.data)
        setHasLoaded(true)
      } else {
        setError(result?.error || "Failed to fetch properties")
      }
    } catch (e) {
      setError("Failed to fetch properties")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!noAutoLoad) {
      let mounted = true
      async function fetchAll() {
        try {
          setLoading(true)
          setError(null)
          const result = await getAllProperties()
          if (!mounted) return
          if (result?.success && Array.isArray(result.data)) {
            setProperties(limit ? result.data.slice(0, limit) : result.data)
            setHasLoaded(true)
          } else {
            setError(result?.error || "Failed to fetch properties")
          }
        } catch (e) {
          if (!mounted) return
          setError("Failed to fetch properties")
        } finally {
          if (!mounted) return
          setLoading(false)
        }
      }
      fetchAll()
      return () => {
        mounted = false
      }
    }
  }, [limit, noAutoLoad])

  if (noAutoLoad && !hasLoaded) {
    return (
      <div className="text-center py-8">
        <Button onClick={fetchProperties} className="bg-green-600 hover:bg-green-700">
          Featured Properties
        </Button>
      </div>
    )
  }

  if (loading) {
    return <div className="h-20 bg-gray-100 rounded-lg animate-pulse" />
  }
  if (error) {
    return <div className="text-center text-red-600">{error}</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => {
        let imageUrl = "/placeholder.svg"
        const images: any[] = Array.isArray(property.images) ? property.images : []
        if (images && images.length > 0) {
          const firstImage = images[0]
          if (typeof firstImage === 'string' && firstImage.length > 0) {
            imageUrl = firstImage
          } else if (typeof firstImage === 'object' && firstImage.download_url && firstImage.download_url.length > 0) {
            imageUrl = firstImage.download_url
          }
        }
        return (
          <Card key={property.id} className="group overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all duration-300">
            <div className="overflow-hidden relative">
              <Image
                src={imageUrl}
                alt={property.title}
                width={400}
                height={300}
                className="object-cover w-full h-48 sm:h-56 transition-transform duration-500 group-hover:scale-105"
              />
              {property.featured && (
                <div className="absolute top-3 right-3">
                  <Badge className="bg-amber-500 hover:bg-amber-600 text-white font-medium shadow-md border-none flex items-center gap-1">
                    <Star className="h-3 w-3 fill-white" /> Featured
                  </Badge>
                </div>
              )}
            </div>
            <CardContent className="p-5">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge className="font-medium shadow-sm border-none text-white" style={{ backgroundColor: getPropertyTypeColor(property.propertyType) }}>{property.propertyType}</Badge>
                <Badge className={`font-medium shadow-sm border border-border bg-background text-foreground ${getPurposeBadgeColor(property.purpose || 'sale')}`}>{property.purpose || 'sale'}</Badge>
              </div>
              <div className="font-bold text-xl mb-2 text-foreground line-clamp-1 group-hover:text-primary transition-colors">{property.title}</div>
              <div className="text-muted-foreground text-sm mb-4 flex items-center">
                <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                <span className="line-clamp-1">{formatLocation(property)}</span>
              </div>

              <div className="flex items-center justify-between mb-2">
                <div className="text-primary font-bold text-xl sm:text-2xl font-display">{formatPrice(property.price)}</div>
                <div className="text-sm font-medium text-foreground bg-muted/50 px-2 py-1 rounded-md">{formatArea(property.area)}</div>
              </div>

              <div className="text-muted-foreground text-xs flex items-center mt-4 pt-4 border-t border-border">
                <Calendar className="h-3 w-3 mr-1 opacity-70" />
                <span>Posted: {formatDateDisplay(property.createdAt)}</span>
              </div>
            </CardContent>
            <CardFooter className="p-5 pt-0">
              <div className="flex w-full gap-2">
                <Button asChild variant="outline" size="sm" className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Link href={`/property/${property.id}`}>
                    <Eye className="h-4 w-4 mr-2" /> View
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="hover:bg-primary/10 hover:text-primary transition-colors px-3"
                  onClick={async () => {
                    const shareUrl = `${window.location.origin}/share/${property.id}`;
                    if (navigator.share) {
                      try {
                        await navigator.share({
                          title: property.title || "Check out this property",
                          text: `Check out this property: ${property.title || ""}`,
                          url: shareUrl,
                        });
                        toast({
                          title: "Shared!",
                          description: "Property shared successfully"
                        });
                      } catch (err) {
                        console.log('Share cancelled');
                      }
                    } else {
                      try {
                        await navigator.clipboard.writeText(shareUrl);
                        toast({
                          title: "Link Copied!",
                          description: "Share link copied to clipboard"
                        });
                      } catch (err) {
                        console.error('Failed to copy:', err);
                        toast({
                          title: "Error",
                          description: "Failed to copy link",
                          variant: "destructive"
                        });
                      }
                    }
                  }}
                  title="Share Property"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
