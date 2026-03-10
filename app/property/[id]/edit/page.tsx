import { getPropertyById } from "@/lib/api-service"
import { UploadForm } from "@/components/upload-form"
import { notFound } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/config/nextauth"
import { Metadata } from "next"

// Disable static generation and force dynamic rendering
export const dynamic = 'force-dynamic'
export const revalidate = 0

// Prevent indexing of edit pages
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}

export default async function EditPropertyPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.token
  const response = await getPropertyById(params.id, token)
  if (!response.success || !response.data) {
    notFound()
  }
  const property = response.data

  console.log('[EDIT_PAGE] Raw property from API:', {
    hasImages: !!property.images,
    images: property.images,
    hasVideos: !!property.videos,
    videos: property.videos,
    hasImagesMeta: !!property.imagesMeta,
    imagesMeta: property.imagesMeta,
    hasVideosMeta: !!property.videosMeta,
    videosMeta: property.videosMeta,
    hasDocuments: !!property.documents && property.documents.length > 0,
    documents: property.documents,
  })
  // Map backend documents to DocumentFile structure for frontend
  const mappedDocuments = (property.documents || []).map((doc: any, idx: number) => {
    // Ensure category is set, defaulting to 'other' if not provided
    const category = doc.category || 'other'
    // Validate that category is one of the allowed types
    const validCategories = ['registry', 'khatauni', 'landRecords', 'agreement', 'other']
    const validCategory = validCategories.includes(category) ? category : 'other'
    
    return {
      id: doc.id || doc._id || `doc-${idx}`,
      file: null, // No file object from backend, use null for already uploaded
      name: doc.name || '',
      type: doc.type || '',
      category: validCategory,
      url: doc.url || '',
      uploadProgress: 100,
      status: "success" as const,
      error: '',
      size: doc.size || 1000,
    }
  })

  // Map backend images to MediaFile structure for frontend
  const mappedImages = (property.images && Array.isArray(property.images) && property.images.length > 0
    ? property.images.map((im: any, idx: number) => ({
        id: `img-${idx}`,
        file: null,
        preview: im.download_url || im.url || im.path || "",
        type: "image" as const,
        status: "success" as const,
        error: "",
        uploadProgress: 100,
        fileId: im.id || im._id || im.file_id,
        downloadUrl: im.download_url || im.url || im.path || "",
      }))
    : property.imagesMeta && Array.isArray(property.imagesMeta) && property.imagesMeta.length > 0
    ? property.imagesMeta.map((im: any, idx: number) => ({
        id: `img-${idx}`,
        file: null,
        preview: im.download_url || im.url || im.path || "",
        type: "image" as const,
        status: "success" as const,
        error: "",
        uploadProgress: 100,
        fileId: im.id || im._id || im.file_id,
        downloadUrl: im.download_url || im.url || im.path || "",
      }))
    : []
  )

  // Map backend videos to MediaFile structure for frontend
  const mappedVideos = (property.videos && Array.isArray(property.videos) && property.videos.length > 0
    ? property.videos.map((vm: any, idx: number) => ({
        id: `vid-${idx}`,
        file: null,
        preview: vm.download_url || vm.url || vm.path || "",
        type: "video" as const,
        status: "success" as const,
        error: "",
        uploadProgress: 100,
        fileId: vm.id || vm._id || vm.file_id,
        downloadUrl: vm.download_url || vm.url || vm.path || "",
      }))
    : property.videosMeta && Array.isArray(property.videosMeta) && property.videosMeta.length > 0
    ? property.videosMeta.map((vm: any, idx: number) => ({
        id: `vid-${idx}`,
        file: null,
        preview: vm.download_url || vm.url || vm.path || "",
        type: "video" as const,
        status: "success" as const,
        error: "",
        uploadProgress: 100,
        fileId: vm.id || vm._id || vm.file_id,
        downloadUrl: vm.download_url || vm.url || vm.path || "",
      }))
    : []
  )

  // Combine images and videos into media array
  const mappedMedia = [...mappedImages, ...mappedVideos]

  console.log('[EDIT_PAGE] Property data:', {
    propertyId: property.id,
    hasImages: !!property.images && property.images.length > 0,
    imageCount: property.images?.length || 0,
    hasVideos: !!property.videos && property.videos.length > 0,
    videoCount: property.videos?.length || 0,
    mappedImages: mappedImages.map(m => ({ id: m.id, type: m.type, hasPreview: !!m.preview, status: m.status })),
    mappedVideos: mappedVideos.map(m => ({ id: m.id, type: m.type, hasPreview: !!m.preview, status: m.status })),
    totalMappedMedia: mappedMedia.length,
    hasDocuments: mappedDocuments.length > 0,
    documentCount: mappedDocuments.length,
    mappedDocuments: mappedDocuments.map(d => ({ id: d.id, name: d.name, category: d.category, hasUrl: !!d.url, status: d.status })),
  })

  // Map backend area units to UI labels
  const backendToUiAreaUnit: Record<string, string> = {
    sqft: 'sq ft',
    sqm: 'sq m',
    acres: 'acres',
    hectares: 'hectares',
  }

  const initialValues = {
    id: property.id,
    title: property.title || "",
    description: property.description || "",
    price: property.price !== undefined ? String(property.price) : "",
    area: property.area !== undefined ? String(property.area) : "",
    areaUnit: backendToUiAreaUnit[property.areaUnit as string] || property.areaUnit || "sq ft",
    propertyType: property.propertyType || "",
    purpose: property.purpose || "sale",  // New field: add purpose
    location: property.location || "",
    city: property.locationDetails?.city || "",
    state: property.locationDetails?.state || "",
    pincode: property.locationDetails?.pincode || "",
    address: property.locationDetails?.address || "",
    country: property.locationDetails?.country || "",
    amenities: property.amenities || [],
    contactName: property.contactInfo?.name || "",
    contactPhone: property.contactInfo?.phone || "",
    contactEmail: property.contactInfo?.email || "",
    media: mappedMedia,
    documents: mappedDocuments,
    mortgageDetails: property.mortgageDetails || {},
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
        <div className="mb-4 md:mb-6">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">Edit Property</h1>
          <p className="text-sm md:text-base text-gray-600 mt-1">Update your property listing details</p>
        </div>
        <UploadForm initialValues={initialValues} mode="edit" />
      </div>
    </div>
  )
}
