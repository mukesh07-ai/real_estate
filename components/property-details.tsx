"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Home, MapPin, Ruler, Calendar, User, Phone, Mail, FileText, Edit, Lock, Tag } from "lucide-react"
import Link from "next/link"
import { formatDateDisplay } from "@/lib/date-utils"
import { getPurposeBadgeColor } from "@/lib/property-utils"
import { MortgageStatus } from "@/components/mortgage-status"
import { DocumentPreview } from "@/components/document-preview"
import { ContactPayment } from "@/components/contact-payment"
import { checkContactAccess } from "@/app/actions/payment"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import type { Property } from "@/lib/api-service"

interface PropertyDetailsProps {
  property: Property
}

export function PropertyDetails({ property }: PropertyDetailsProps) {

  const { data: session } = useSession()
  const user = session?.user
  const isOwner = !!(
    (user?.id && property.ownerId && String(user.id) === String(property.ownerId)) ||
    (user?.email && property.contactInfo?.email && user.email === property.contactInfo.email)
  )
  const [hasContactAccess, setHasContactAccess] = useState(false)
  const [isCheckingAccess, setIsCheckingAccess] = useState(true)

  useEffect(() => {
    const checkAccess = async () => {
      try {
        if (!user?.email || isOwner) {
          // Owner always has access
          setHasContactAccess(isOwner)
        } else {
          const access = await checkContactAccess(property.id)
          setHasContactAccess(access)
        }
      } catch (error) {
        console.error("Error checking contact access:", error)
        setHasContactAccess(false)
      } finally {
        setIsCheckingAccess(false)
      }
    }

    checkAccess()
  }, [property.id, user, isOwner])

  return (
    <div id="property-print-content" className="space-y-4 md:space-y-6">
      {/* Property Header */}
      <div className="bg-card border border-border shadow-md rounded-2xl p-6 md:p-8">
        <div className="flex flex-col gap-5">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 font-display tracking-tight">{property.title}</h1>
            <div className="flex items-center text-sm md:text-base text-muted-foreground mb-4">
              <MapPin className="h-5 w-5 mr-2 flex-shrink-0 text-primary" />
              <span className="line-clamp-2">{property.location}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="capitalize text-xs md:text-sm">
                {property.propertyType}
              </Badge>
              <Badge
                variant="outline"
                className="text-xs md:text-sm capitalize"
                style={{
                  background: property.purpose === 'rent' ? 'var(--badge-rent-bg)' : 'var(--badge-sale-bg)',
                  color: property.purpose === 'rent' ? 'var(--badge-rent-text)' : 'var(--badge-sale-text)',
                  border: 'none',
                }}
              >
                For {property.purpose || 'Sale'}
              </Badge>
              {property.featured && (
                <Badge variant="default" className="bg-amber-500 hover:bg-amber-600 text-white border-none shadow-sm text-xs md:text-sm">
                  Featured
                </Badge>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-border/50">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary font-display">
                ₹{Intl.NumberFormat('en-IN').format(property.price)}
              </div>
              <div className="text-sm md:text-base text-muted-foreground font-medium mt-1">
                ₹{Intl.NumberFormat('en-IN').format(property.price / property.area)} per {property.areaUnit}
              </div>
            </div>
            {isOwner && (
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto rounded-xl hover:bg-primary/10 hover:text-primary transition-colors">
                <Link href={`/property/${property.id}/edit`}>
                  <Edit className="h-4 w-4 mr-2" /> Edit Listing
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Property Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
        <Card className="bg-card border-border hover:border-primary/50 transition-colors duration-300">
          <CardContent className="p-4 md:p-5 text-center flex flex-col items-center justify-center h-full">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Home className="h-5 w-5 text-primary" />
            </div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground mb-1">Type</div>
            <div className="text-sm md:text-lg font-semibold capitalize text-foreground">{property.propertyType}</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border hover:border-primary/50 transition-colors duration-300">
          <CardContent className="p-4 md:p-5 text-center flex flex-col items-center justify-center h-full">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Tag className="h-5 w-5 text-primary" />
            </div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground mb-1">Listed For</div>
            <Badge className={`${getPurposeBadgeColor(property.purpose || 'sale')} capitalize text-xs md:text-sm mt-1 shadow-sm`}>
              {property.purpose || 'sale'}
            </Badge>
          </CardContent>
        </Card>
        <Card className="bg-card border-border hover:border-primary/50 transition-colors duration-300">
          <CardContent className="p-4 md:p-5 text-center flex flex-col items-center justify-center h-full">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Ruler className="h-5 w-5 text-primary" />
            </div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground mb-1">Area</div>
            <div className="text-sm md:text-lg font-semibold text-foreground">{Intl.NumberFormat('en-IN').format(property.area)} {property.areaUnit}</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border hover:border-primary/50 transition-colors duration-300">
          <CardContent className="p-4 md:p-5 text-center flex flex-col items-center justify-center h-full">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground mb-1">Listed</div>
            <div className="text-sm md:text-lg font-semibold text-foreground">{formatDateDisplay(property.createdAt)}</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border hover:border-primary/50 transition-colors duration-300">
          <CardContent className="p-4 md:p-5 text-center flex flex-col items-center justify-center h-full">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3 text-primary font-bold text-lg">
              👁️
            </div>
            <div className="text-xs md:text-sm font-medium text-muted-foreground mb-1">Views</div>
            <div className="text-sm md:text-lg font-semibold text-foreground">{property.views}</div>
          </CardContent>
        </Card>
      </div>

      {/* Mortgage Status */}
      {property.mortgageDetails && (
        <Card>
          <CardHeader>
            <CardTitle>Mortgage Status</CardTitle>
          </CardHeader>
          <CardContent>
            <MortgageStatus
              mortgageDetails={property.mortgageDetails}
              showDetails={true}
              variant="card"
            />
          </CardContent>
        </Card>
      )}

      {/* Documents Preview - Gated by Payment */}
      {property.documents && property.documents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Property Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!isOwner && !hasContactAccess ? (
              // Locked - requires payment
              <div className="p-6 text-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                <Lock className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Documents Locked</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Purchase document access to view property documents
                </p>
                <p className="text-xs text-gray-500 mb-3">
                  {property.documents.length} document{property.documents.length !== 1 ? 's' : ''} available
                </p>
                {/* Payment button will be in the ContactPayment component below */}
              </div>
            ) : (
              // Unlocked - show documents
              <div className="space-y-4">
                {/* Direct Links to Documents */}
                <div className="space-y-3">
                  {(property.documents || []).map((doc: any, index: number) => (
                    <div key={`doc-link-${index}`} className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <FileText className="h-5 w-5 flex-shrink-0 text-gray-400" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">{doc.name || `Document ${index + 1}`}</p>
                          <p className="text-xs text-gray-500">{doc.category || 'Document'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-2">
                        {doc.url && (
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-3 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors text-sm font-medium"
                          >
                            View
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Preview Modal */}
                <DocumentPreview
                  documents={(property.documents || []).map((doc, index) => ({
                    ...doc,
                    id: `doc-${property.id}-${index}`,
                  }))}
                  propertyId={property.id}
                  trigger={
                    <Button variant="outline" className="w-full">
                      <FileText className="h-4 w-4 mr-2" />
                      Preview All Documents ({(property.documents || []).length})
                    </Button>
                  }
                />
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle>Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{property.description}</p>
        </CardContent>
      </Card>

      {/* Location Details */}
      {property.locationDetails && (
        <Card>
          <CardHeader>
            <CardTitle>Location Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-600">City</label>
                <p className="text-gray-900">{property.locationDetails.city}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">State</label>
                <p className="text-gray-900">{property.locationDetails.state}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">PIN Code</label>
                <p className="text-gray-900">{property.locationDetails.pincode}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-600">Address</label>
                <p className="text-gray-900">{property.locationDetails.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Amenities */}
      {property.amenities && property.amenities.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Amenities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {(property.amenities || []).map((amenity, index) => (
                <Badge key={index} variant="outline">
                  {amenity}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Contact Information - Now Protected by Payment */}
      <div className="no-print">
        <ContactPayment
          propertyId={property.id}
          contactInfo={isOwner || hasContactAccess ? property.contactInfo : undefined}
          hasAccess={isOwner || hasContactAccess}
          onSuccess={() => setHasContactAccess(true)}
        />
      </div>

      {/* Print-only contact info — shown when user has access */}
      {(isOwner || hasContactAccess) && property.contactInfo && (
        <div className="print-only contact-info-print" style={{ marginTop: '8mm', padding: '4mm', border: '1pt solid #ccc' }}>
          <h3 style={{ fontSize: '12pt', fontWeight: 700, marginBottom: '3mm' }}>Contact Information</h3>
          {property.contactInfo.name && <p><strong>Name:</strong> {property.contactInfo.name}</p>}
          {property.contactInfo.phone && <p><strong>Phone:</strong> {property.contactInfo.phone}</p>}
          {property.contactInfo.email && <p><strong>Email:</strong> {property.contactInfo.email}</p>}
        </div>
      )}
    </div>
  )
} 