import { Metadata } from "next"
import { notFound } from "next/navigation"
import PropertyDetailsWithAd from "@/components/property-details-with-ad"
import { ContactForm } from "@/components/contact-form"
import { PropertyGallery } from "@/components/property-gallery"
import { getPropertyById } from "@/lib/api-service"
import { getServerSession } from "next-auth"
import { authOptions } from "@/config/nextauth"
import { PrintButton } from "@/components/print-button"

export const revalidate = 0

interface PropertyPageProps {
  params: { id: string }
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.merijameen.in'
  const session = await getServerSession(authOptions)
  const token = (session as any)?.token

  try {
    const response = await getPropertyById(params.id, token)
    if (!response.success || !response.data) {
      return {
        title: "Property Not Found | मेरी जमीन",
        description: "The requested property could not be found.",
        robots: { index: false, follow: true }
      }
    }
    const property = response.data
    const canonicalUrl = `${siteUrl}/property/${params.id}`
    return {
      title: `${property.title} - ${property.location} | मेरी जमीन`,
      description: property.description?.slice(0, 160) || `${property.propertyType} property for ${property.purpose || 'sale'} in ${property.location}. Area: ${property.area} ${property.areaUnit}. Price: ₹${property.price.toLocaleString('en-IN')}`,
      keywords: [property.propertyType, property.location, `property for ${property.purpose || 'sale'}`, ...(property.amenities || [])],
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title: `${property.title} - ${property.location}`,
        description: property.description?.slice(0, 200) || `${property.propertyType} property in ${property.location}`,
        url: canonicalUrl,
        siteName: 'मेरी जमीन',
        images: property.images?.length ? [{ url: property.images[0].download_url || '', width: 1200, height: 630, alt: property.title }] : [],
        locale: 'en_IN', type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: `${property.title} - ${property.location}`,
        description: property.description?.slice(0, 200) || '',
        images: property.images?.length ? [property.images[0].download_url || ''] : [],
      },
      robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    }
  } catch {
    return {
      title: "Property Details | मेरी जमीन",
      description: "View property details.",
      alternates: { canonical: `${siteUrl}/property/${params.id}` },
    }
  }
}

export default async function Page({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.token
  const response = await getPropertyById(params.id, token)

  if (!response.success || !response.data) {
    notFound()
  }

  const property = response.data

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-base)' }}>
      {/* Print Header — only visible in print output */}
      <div className="print-header print-only">
        <span className="print-logo">मेरी जमीन</span>
        <span className="print-date">Property Report · {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </div>
      <div className="print-footer print-only">
        merijameen.in · Property ID: {params.id}
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 md:py-6 lg:py-8">

        {/* Page header with print button */}
        <div className="flex items-center justify-between mb-4 no-print">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
            <a href="/" style={{ color: 'var(--text-muted)' }}>Home</a>
            <span>/</span>
            <a href="/search" style={{ color: 'var(--text-muted)' }}>Properties</a>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }} className="line-clamp-1 max-w-[200px]">{property.title}</span>
          </nav>
          <PrintButton label="Print Property" />
        </div>

        <div id="property-print-content">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-4 md:space-y-6 lg:space-y-8">
              <PropertyGallery
                images={property.images || []}
                videos={property.videos || []}
                ownerId={property.ownerId}
                propertyId={property.id}
              />
              <PropertyDetailsWithAd property={property} />
              <div className="no-print">
                <ContactForm propertyId={property.id} ownerId={property.ownerId} />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4 md:space-y-6 no-print">
              <div className="rounded-2xl p-6 sticky top-24 bg-card border border-border shadow-lg">
                <h3 className="text-xl font-bold mb-5 font-display text-foreground">
                  Property Summary
                </h3>
                <div className="space-y-4 text-sm md:text-base">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-muted-foreground w-1/3">Title</span>
                    <span className="font-medium text-right text-foreground w-2/3 leading-tight">{property.title}</span>
                  </div>
                  <div className="border-t border-border/60" />
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-bold text-xl text-primary font-display tracking-tight">
                      ₹{Intl.NumberFormat('en-IN').format(property.price)}
                    </span>
                  </div>
                  <div className="border-t border-border/60" />
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-muted-foreground w-1/3">Location</span>
                    <span className="font-medium text-right text-foreground w-2/3 leading-tight">{property.location}</span>
                  </div>
                  <div className="border-t border-border/60" />
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-muted-foreground w-1/3">Type</span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold capitalize bg-primary/10 text-primary w-fit ml-auto">
                      {property.propertyType} · For {property.purpose || 'Sale'}
                    </span>
                  </div>
                  <div className="border-t border-border/60" />
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-muted-foreground">Area</span>
                    <span className="font-semibold text-foreground">
                      {Intl.NumberFormat('en-IN').format(property.area)} {property.areaUnit}
                    </span>
                  </div>
                  {property.amenities && property.amenities.length > 0 && (
                    <>
                      <div className="border-t border-border/60" />
                      <div>
                        <span className="text-muted-foreground block mb-2">Amenities</span>
                        <div className="flex flex-wrap gap-2">
                          {property.amenities.slice(0, 4).map((a, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border/50"
                            >
                              {a}
                            </span>
                          ))}
                          {property.amenities.length > 4 && (
                            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border/50">
                              +{property.amenities.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
