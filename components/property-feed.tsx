"use client"

import { useState, useEffect } from "react"
import { getAllProperties, getFeaturedProperties, getUserProperties, type Property } from "@/lib/api-service"
import { formatPrice, formatArea, getPropertyTypeColor, getPurposeBadgeColor, formatLocation } from "@/lib/property-utils"
import { formatDateDisplay } from "@/lib/date-utils"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Eye, Calendar, Phone, Mail, Star, Loader2, Edit, Trash2, Share2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"
import Image from "next/image"
import { useSession } from "next-auth/react"

function getLocationDisplay(property: Property): string {
  return formatLocation(property);
}



interface PropertyFeedProps {
  limit?: number;
  showFeaturedOnly?: boolean;
  ownerId?: string;
  showActions?: boolean;
  pageSize?: number;
  paginate?: boolean;
}


export function PropertyFeed(props: PropertyFeedProps) {
  const { limit = 6, showFeaturedOnly = false, ownerId, showActions = false, pageSize, paginate = false } = props;
  const { data: session } = useSession();
  const { toast } = useToast();
  if (!session?.user) {
    return null;
  }
  const backendToken = (session as any)?.token || '';
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toastMsg, setToastMsg] = useState<{ type: string; message: string } | null>(null);
  const [page, setPage] = useState(1);

  // Auto-dismiss toast after 3 seconds
  useEffect(() => {
    if (toastMsg) {
      const timer = setTimeout(() => setToastMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMsg]);

  // If not authenticated, do not render search UI/results
  if (!session?.user) {
    return null;
  }

  // Only load featured properties once per login (per session)
  useEffect(() => {
    async function fetchProperties() {
      try {
        let result;
        if (ownerId) {
          result = await getUserProperties(ownerId);
        } else if (showFeaturedOnly) {
          // Try to get from sessionStorage first
          const cached = sessionStorage.getItem('featured_properties');
          if (cached) {
            setProperties(JSON.parse(cached));
            setLoading(false);
            return;
          }
          // Get geolocation for current location
          let lat = null, lng = null;
          if (navigator.geolocation) {
            await new Promise<void>((resolve) => {
              navigator.geolocation.getCurrentPosition(
                (pos) => {
                  lat = pos.coords.latitude;
                  lng = pos.coords.longitude;
                  resolve();
                },
                () => resolve(),
                { timeout: 3000 }
              );
            });
          }
          // Pass location to API if available (API must support it)
          // Only limit is supported; location support can be added if backend supports it
          result = await getFeaturedProperties(25);
          if (result && result.success && result.data) {
            setProperties(result.data);
            sessionStorage.setItem('featured_properties', JSON.stringify(result.data));
          } else {
            setError(result?.error || 'Failed to fetch properties');
          }
          setLoading(false);
          return;
        } else {
          result = await getAllProperties();
        }
        if (result && result.success && result.data) {
          setProperties(limit ? result.data.slice(0, limit) : result.data);
        } else {
          setError(result?.error || 'Failed to fetch properties');
        }
      } catch (err) {
        setError('Failed to fetch properties');
      } finally {
        setLoading(false);
      }
    }
    setLoading(true);
    if (showFeaturedOnly) {
      // Only fetch on first load after login
      if (!sessionStorage.getItem('featured_properties')) {
        fetchProperties();
      } else {
        setProperties(JSON.parse(sessionStorage.getItem('featured_properties')!));
        setLoading(false);
      }
    } else {
      fetchProperties();
    }
    // Clear cache on logout
    if (!session?.user) {
      sessionStorage.removeItem('featured_properties');
    }
  }, [showFeaturedOnly, ownerId, page, limit, !!session?.user]);

  const paginated = paginate && pageSize && properties.length > pageSize;
  const totalPages = paginated ? Math.ceil(properties.length / pageSize) : 1;
  const visibleProperties = paginated ? properties.slice((page - 1) * pageSize, page * pageSize) : properties;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProperties.map((property) => {
          // Get the first image URL - handle both string and object formats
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
                  <span className="line-clamp-1">{getLocationDisplay(property)}</span>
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
                          setToastMsg({ type: 'success', message: 'Property shared!' });
                        } catch (err) {
                          console.log('Share cancelled');
                        }
                      } else {
                        try {
                          await navigator.clipboard.writeText(shareUrl);
                          setToastMsg({ type: 'success', message: 'Share link copied to clipboard!' });
                        } catch (err) {
                          console.error('Failed to copy:', err);
                          setToastMsg({ type: 'error', message: 'Failed to copy link' });
                        }
                      }
                    }}
                    title="Share Property"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                  {showActions && ownerId && (property.ownerId || property.ownerId) === ownerId && (
                    <Button variant="outline" size="sm" asChild className="hover:bg-primary/10 hover:text-primary transition-colors px-3">
                      <Link href={`/property/${property.id}/edit`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </div>
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full">
            <h2 className="text-lg font-semibold mb-4">Confirm Deletion</h2>
            <p className="mb-6">Are you sure you want to delete this property? This action cannot be undone.</p>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => { setShowDeleteModal(false); setDeletingId(null); }} disabled={isDeleting}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={async () => {
                  if (!deletingId) return;
                  setIsDeleting(true);
                  try {
                    const { deleteProperty } = await import("@/lib/api-service");
                    const result = await deleteProperty(deletingId, backendToken);
                    if (result.success) {
                      setToastMsg({ type: 'success', message: 'Property Deleted Successfully!' });
                      setProperties(prev => prev.filter(p => p.id !== deletingId));
                    } else {
                      setToastMsg({ type: 'error', message: result.error || 'Failed to delete property. Please try again.' });
                    }
                  } catch (error) {
                    setToastMsg({ type: 'error', message: 'Failed to delete property. Please try again.' });
                  } finally {
                    setIsDeleting(false);
                    setShowDeleteModal(false);
                    setDeletingId(null);
                  }
                }}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="mr-2 h-4 w-4" />
                )}
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Toast Message */}
      {toastMsg && (
        <div className={`fixed top-6 right-6 z-50 px-4 py-2 rounded shadow-lg ${toastMsg.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
          {toastMsg.message}
        </div>
      )}
      {paginated && totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          <button onClick={() => setPage(page - 1)} disabled={page === 1} className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50">Prev</button>
          <span className="px-2">Page {page} of {totalPages}</span>
          <button onClick={() => setPage(page + 1)} disabled={page === totalPages} className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50">Next</button>
        </div>
      )}
    </div>
  );
}

