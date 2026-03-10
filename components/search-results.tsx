"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Bed, Bath, Square, Phone, Heart, Share2, Eye, SlidersHorizontal } from "lucide-react"
import type { Property } from "@/lib/api-service"
import { useToast } from "@/hooks/use-toast"
import { getPurposeBadgeColor } from "@/lib/property-utils"
import Link from "next/link"
import Image from "next/image"

interface SearchResultsProps {
  properties?: Property[]
  loading: boolean
  searchQuery: string
  totalCount: number
}

export function SearchResults({ properties = [], loading, searchQuery, totalCount }: SearchResultsProps) {
  console.log('[SEARCH_RESULTS] Received props:', { 
    propertiesLength: properties?.length, 
    loading, 
    searchQuery, 
    totalCount,
    sampleProperty: properties?.[0]
  });
  
  const [sortBy, setSortBy] = useState("relevance")
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const { toast } = useToast()
  const [page, setPage] = useState(1)
  const pageSize = 10
  const sortedProperties = [...(properties || [])].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "area-large":
        return b.area - a.area
      case "area-small":
        return a.area - b.area
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      default:
        return 0
    }
  })
  const totalPages = Math.ceil(sortedProperties.length / pageSize)
  const startIdx = (page - 1) * pageSize
  const endIdx = Math.min(startIdx + pageSize, sortedProperties.length)
  const visibleProperties = sortedProperties.slice(startIdx, endIdx)

  const toggleFavorite = (propertyId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(propertyId)) {
        newFavorites.delete(propertyId)
        toast({
          title: "Removed from favorites",
          description: "Property removed from your favorites",
        })
      } else {
        newFavorites.add(propertyId)
        toast({
          title: "Added to favorites",
          description: "Property added to your favorites",
        })
      }
      return newFavorites
    })
  }

  const shareProperty = (property: Property) => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out this property: ${property.title}`,
        url: `/property/${property.id}`,
      })
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/property/${property.id}`)
      toast({
        title: "Link copied",
        description: "Property link copied to clipboard",
      })
    }
  }

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)} Cr`
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)} L`
    } else {
      return `₹${price.toLocaleString()}`
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-6 bg-gray-200 rounded w-48 animate-pulse" />
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="overflow-hidden animate-pulse">
              <div className="aspect-video bg-gray-200" />
              <CardContent className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-3 bg-gray-200 rounded mb-4" />
                <div className="flex justify-between">
                  <div className="h-3 bg-gray-200 rounded w-20" />
                  <div className="h-3 bg-gray-200 rounded w-16" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold">
            {sortedProperties.length} Properties Found
            {searchQuery && <span className="text-muted-foreground"> for "{searchQuery}"</span>}
          </h2>
          <p className="text-sm text-muted-foreground">
            Showing {startIdx + 1}-{endIdx} of {totalCount} total properties
          </p>
          {totalPages > 1 && (
            <div className="flex gap-2 mt-2">
              <button onClick={() => setPage(page - 1)} disabled={page === 1} className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50">Prev</button>
              <span className="px-2">Page {page} of {totalPages}</span>
              <button onClick={() => setPage(page + 1)} disabled={page === totalPages} className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50">Next</button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Most Relevant</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="area-large">Area: Largest First</SelectItem>
              <SelectItem value="area-small">Area: Smallest First</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Grid */}
      {(visibleProperties || []).length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">No properties found</h3>
          <p className="text-muted-foreground">Try adjusting your search criteria or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProperties.map((property) => {
            // Get the first image URL - handle both string and object formats
            let imageUrl = "/placeholder.svg"
            const images = Array.isArray(property.images) ? property.images : []
            if (images && images.length > 0) {
              const firstImage = images[0]
              if (typeof firstImage === 'string' && firstImage.length > 0) {
                imageUrl = firstImage
              } else if (typeof firstImage === 'object' && firstImage.download_url && firstImage.download_url.length > 0) {
                imageUrl = firstImage.download_url
              }
            }

            return (
            <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative aspect-video">
                <Image
                  src={imageUrl}
                  alt={property.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 flex gap-2">
                  {property.featured && (
                    <Badge variant="secondary" className="bg-yellow-500 text-white">
                      Featured
                    </Badge>
                  )}
                  <Badge variant="secondary" className="bg-blue-500 text-white">
                    {property.propertyType}
                  </Badge>
                  <Badge className={getPurposeBadgeColor(property.purpose || 'sale')}>
                    {property.purpose || 'sale'}
                  </Badge>
                </div>
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 bg-white/80 hover:bg-white"
                    onClick={() => toggleFavorite(property.id)}
                    aria-label={favorites.has(property.id) ? "Remove from favorites" : "Add to favorites"}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        favorites.has(property.id) ? "fill-red-500 text-red-500" : "text-gray-600"
                      }`}
                    />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 bg-white/80 hover:bg-white"
                    onClick={() => shareProperty(property)}
                    aria-label="Share property"
                  >
                    <Share2 className="h-4 w-4 text-gray-600" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg line-clamp-1">{property.title}</h3>
                  <span className="text-lg font-bold text-primary">{formatPrice(property.price)}</span>
                </div>

                <div className="flex items-center text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm line-clamp-1">{property.location}</span>
                </div>

                <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Square className="h-4 w-4 mr-1" />
                    <span>{property.area} {property.areaUnit}</span>
                  </div>
                  <div className="flex items-center">
                    <Badge variant="outline" className="text-xs">
                      {property.propertyType}
                    </Badge>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{property.description}</p>

                {Array.isArray(property.amenities) && property.amenities.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {property.amenities.slice(0, 3).map((amenity, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                    {property.amenities.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{property.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>Contact hidden - Pay ₹250 to view</span>
                  </div>
                  <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/property/${property.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
