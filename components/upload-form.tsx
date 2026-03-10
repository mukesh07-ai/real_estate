"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Upload, MapPin, DollarSign, Square, Home, Phone, Mail, Plus, X, Loader2, FileText, Image as ImageIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { createProperty } from "@/lib/api-service"
import { getCountries, getStates } from "@/lib/api-service"
import { DocumentUpload, type DocumentFile, type DocumentCategory } from "@/components/document-upload"
import { MediaUpload, type MediaFile } from "@/components/media-upload"
import { MortgageDetailsForm } from "@/components/mortgage-details-form"
import { canCreateListing, getListingLimitMessage } from "@/lib/listing-limits"
import { getUserProperties } from "@/lib/api-service"
import type { User } from "@/lib/api-service"
import type { MortgageDetails } from "@/components/mortgage-status"
import { useSession } from "next-auth/react"

interface PropertyFormData {
  title: string
  description: string
  price: string
  area: string
  areaUnit: string
  propertyType: string
  purpose: 'sale' | 'rent'  // New field: indicates if property is for sale or rent
  location: string
  city: string
  locality: string
  state: string
  country: string
  pincode: string
  address: string
  amenities: string[]
  contactName: string
  contactPhone: string
  contactEmail: string
  media: MediaFile[] // Changed from separate images/documents to unified media
  documents: DocumentFile[]
  mortgageDetails: MortgageDetails
}

interface ImageFile {
  id: string
  file: File | null
  preview: string
  status: "pending" | "validating" | "valid" | "invalid" | "uploading" | "success" | "error"
  error?: string
  uploadProgress?: number
  fileId?: string
}

interface UploadFormProps {
  initialValues?: (Partial<PropertyFormData> & { id?: string })
  mode?: "edit" | "add"
}

export function UploadForm({ initialValues, mode = "add" }: UploadFormProps) {
  const { data: session } = useSession()
  const user = session?.user
  const backendToken = (session as any)?.token || ''
  const [formData, setFormData] = useState<PropertyFormData>({
    title: initialValues?.title || "",
    description: initialValues?.description || "",
    price: initialValues?.price || "",
    area: initialValues?.area || "",
    areaUnit: initialValues?.areaUnit || "sq ft",
    propertyType: initialValues?.propertyType || "",
    purpose: (initialValues as any)?.purpose || "sale",  // New field: defaults to sale
    location: initialValues?.location || "",
    city: initialValues?.city || "",
    locality: initialValues?.locality || "",
    state: initialValues?.state || "",
    country: (initialValues as any)?.country || "",
    pincode: initialValues?.pincode || "",
    address: initialValues?.address || "",
    amenities: initialValues?.amenities || [],
    contactName: initialValues?.contactName || "",
    contactPhone: initialValues?.contactPhone || "",
    contactEmail: initialValues?.contactEmail || "",
    media: (initialValues?.media || []) as MediaFile[], // Ensure always array
    documents: initialValues?.documents || [],
    mortgageDetails: initialValues?.mortgageDetails || {
      isMortgaged: false,
      lenderName: "",
      mortgageAmount: 0,
      mortgageDate: "",
      mortgageDuration: 0,
      mortgageType: "bank",
      remarks: "",
    },
  })

  const [newAmenity, setNewAmenity] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [countries, setCountries] = useState<Array<{ code: string; name: string }>>([])
  const [states, setStates] = useState<Array<{ code: string; name: string; country_code: string }>>([])
  const [isLoadingCountries, setIsLoadingCountries] = useState(false)
  const [isLoadingStates, setIsLoadingStates] = useState(false)
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>("")
  const router = useRouter()
  const { toast } = useToast()

  // Unit-aware limits for area validation (client-side)
  const AREA_LIMITS: Record<string, { min: number; max: number; step: number }> = {
    'sq ft': { min: 10, max: 10000000, step: 1 },
    'sq m': { min: 1, max: 1000000, step: 0.1 },
    acres: { min: 0.001, max: 10000, step: 0.001 },
    hectares: { min: 0.001, max: 10000, step: 0.001 },
  }

  const validateArea = (value: string, unit: string): string => {
    if (!value || String(value).trim() === '') return 'Area is required'
    const num = Number(value)
    if (!Number.isFinite(num)) return 'Area must be a number'
    if (num <= 0) return 'Area must be greater than zero'
    const limits = AREA_LIMITS[unit] || AREA_LIMITS['sq ft']
    if (num < limits.min) return `Area must be at least ${limits.min} ${unit}`
    if (num > limits.max) return `Area must be at most ${limits.max} ${unit}`
    return ''
  }
  // Delete property handler
  const handleDeleteProperty = async () => {
    if (!initialValues?.id || !user || !user.id) return
    setIsDeleting(true)
    try {
      const { deleteProperty, getUserProperties } = await import("@/lib/api-service")
      // Always pass backendToken to deleteProperty
      const result = await deleteProperty(initialValues.id, backendToken)
      if (result.success) {
        toast({
          title: "Property Deleted Successfully!",
          description: "Your property has been removed.",
        })
        // Fetch updated property list and redirect
        const updated = await getUserProperties(user.id)
        if (updated.success && updated.data) {
          // Optionally update state/UI here, but for now redirect to profile
          router.push("/profile")
        } else {
          router.push("/profile")
        }
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to delete property. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete property. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
      setShowDeleteModal(false)
    }
  }

  // Get current user on component mount
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        contactName: user.name || prev.contactName,
  contactEmail: user.email || prev.contactEmail,
  // Ensure contactPhone is hydrated from session if not provided via initialValues
  contactPhone: (prev.contactPhone && prev.contactPhone.length > 0) ? prev.contactPhone : ((user as any)?.phone || ''),
      }))
    }
  }, [user])

  // Update form data when initialValues change (for edit mode)
  useEffect(() => {
    if (initialValues && mode === "edit") {
      setFormData({
        title: initialValues?.title || "",
        description: initialValues?.description || "",
        price: initialValues?.price || "",
        area: initialValues?.area || "",
        areaUnit: initialValues?.areaUnit || "sq ft",
        propertyType: initialValues?.propertyType || "",
        purpose: (initialValues as any)?.purpose || "sale",
        location: initialValues?.location || "",
        city: initialValues?.city || "",
        locality: initialValues?.locality || "",
        state: initialValues?.state || "",
        country: (initialValues as any)?.country || "",
        pincode: initialValues?.pincode || "",
        address: initialValues?.address || "",
        amenities: initialValues?.amenities || [],
        contactName: initialValues?.contactName || "",
        contactPhone: initialValues?.contactPhone || "",
        contactEmail: initialValues?.contactEmail || "",
        media: (initialValues?.media || []) as MediaFile[], // Use new unified media field
        documents: initialValues?.documents || [],
        mortgageDetails: initialValues?.mortgageDetails || {
          isMortgaged: false,
          lenderName: "",
          mortgageAmount: 0,
          mortgageDate: "",
          mortgageDuration: 0,
          mortgageType: "bank",
          remarks: "",
        },
      })
    }
  }, [initialValues, mode])

  // Load countries on mount
  useEffect(() => {
    const loadCountries = async () => {
      setIsLoadingCountries(true)
      try {
  const res = await getCountries(backendToken)
        if (res.success && Array.isArray(res.data)) {
          setCountries(res.data)
          // Preselect country if present, else default to India if available
          const initialCountry = (initialValues as any)?.country || formData.country
          let code = ""
          if (initialCountry) {
            const match = res.data.find(c => c.name.toLowerCase() === String(initialCountry).toLowerCase())
            if (match) {
              code = match.code
              setSelectedCountryCode(code)
              setFormData(prev => ({ ...prev, country: match.name }))
            }
          } else {
            const india = res.data.find(c => c.code.toUpperCase() === "IN")
            if (india) {
              code = india.code
              setSelectedCountryCode(code)
              setFormData(prev => ({ ...prev, country: india.name }))
            }
          }

          // Load states for selected/default country
          if (code && code.trim().length > 0) {
            setIsLoadingStates(true)
            const st = await getStates(code, backendToken)
            if (st.success && Array.isArray(st.data)) {
              setStates(st.data)
              // Normalize and set the saved state if present
              const normalize = (v: string) => String(v).toLowerCase().replace(/[^a-z0-9]/g, '')
              const desiredState = ((initialValues as any)?.state || formData.state || '').trim()
              if (desiredState.length > 0) {
                const desiredNorm = normalize(desiredState)
                const match = st.data.find((s: any) => {
                  const n = normalize(s.name)
                  const c = normalize(s.code)
                  return n === desiredNorm || c === desiredNorm || n.includes(desiredNorm) || desiredNorm.includes(n)
                })
                if (match) {
                  setFormData(prev => ({ ...prev, state: match.name }))
                }
              }
            }
            setIsLoadingStates(false)
          }
        }
      } catch (e) {
        console.error('[UPLOAD_FORM] Failed to load countries/states', e)
      } finally {
        setIsLoadingCountries(false)
      }
    }
    loadCountries()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Once states are loaded, ensure the state's value matches an available option
  useEffect(() => {
    if (!states || states.length === 0) return
    const current = formData.state?.trim()
    const desired = ((initialValues as any)?.state || current || '').trim()
    if (!desired) return
    const hasOption = states.some(s => s.name === current)
    if (hasOption) return
    const normalize = (v: string) => String(v).toLowerCase().replace(/[^a-z0-9]/g, '')
    const desiredNorm = normalize(desired)
    const match = states.find(s => {
      const n = normalize(s.name)
      const c = normalize(s.code)
      return n === desiredNorm || c === desiredNorm || n.includes(desiredNorm) || desiredNorm.includes(n)
    })
    if (match) {
      setFormData(prev => ({ ...prev, state: match.name }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [states])

  const handleInputChange = (field: keyof PropertyFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear or update error when user types
    if (field === 'area') {
      const err = validateArea(value, formData.areaUnit)
      setErrors((prev) => ({ ...prev, area: err }))
    } else if (field === 'areaUnit') {
      const err = validateArea(formData.area, value)
      setErrors((prev) => ({ ...prev, area: err }))
    } else if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const addAmenity = () => {
    if (newAmenity.trim() && !formData.amenities.includes(newAmenity.trim())) {
      setFormData((prev) => ({
        ...prev,
        amenities: [...prev.amenities, newAmenity.trim()],
      }))
      setNewAmenity("")
    }
  }

  const removeAmenity = (amenity: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.filter((a) => a !== amenity),
    }))
  }

  // Document upload handlers
  const handleAddDocuments = (files: File[], category: DocumentCategory) => {
    const newDocuments: DocumentFile[] = files.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      name: file.name,
      type: file.type,
      category,
      status: "pending" as const,
      size: file.size, // Add file size
    }))

    setFormData((prev) => ({
      ...prev,
      documents: [...prev.documents, ...newDocuments],
    }))

    // Simulate upload progress
    newDocuments.forEach((doc) => {
      setTimeout(() => {
        setFormData((prev) => ({
          ...prev,
          documents: prev.documents.map((d) =>
            d.id === doc.id ? { ...d, status: "uploading" as const, uploadProgress: 0 } : d
          ),
        }))

        // Simulate progress updates
        const interval = setInterval(() => {
          setFormData((prev) => {
            const updatedDocs = prev.documents.map((d) => {
              if (d.id === doc.id && d.status === "uploading" && d.uploadProgress !== undefined) {
                const newProgress = Math.min(d.uploadProgress + 20, 100)
                return {
                  ...d,
                  uploadProgress: newProgress,
                  status: newProgress === 100 ? ("success" as const) : ("uploading" as const),
                }
              }
              return d
            })

            if (updatedDocs.find((d) => d.id === doc.id)?.status === "success") {
              clearInterval(interval)
            }

            return { ...prev, documents: updatedDocs }
          })
        }, 200)
      }, 500)
    })
  }

  const handleRemoveDocument = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.filter((doc) => doc.id !== id),
    }))
  }

  // Media (images and videos) upload handlers
  const handleAddMedia = (media: MediaFile[]) => {
    setFormData((prev) => ({
      ...prev,
      media: [...prev.media, ...media],
    }))
  }

  const handleRemoveMedia = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      media: prev.media.filter((m) => m.id !== id),
    }))
  }

  const handleUpdateMedia = (id: string, updates: Partial<MediaFile>) => {
    setFormData((prev) => ({
      ...prev,
      media: prev.media.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }))
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof PropertyFormData, string>> = {}

    if (!formData.title.trim()) {
      newErrors.title = "Property title is required"
    }

    if (!formData.description.trim()) {
      newErrors.description = "Property description is required"
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = "Valid price is required"
    }

  const areaError = validateArea(formData.area, formData.areaUnit)
  if (areaError) newErrors.area = areaError

    if (!formData.propertyType) {
      newErrors.propertyType = "Property type is required"
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required"
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required"
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required"
    }

    // Remove validation for contactName, contactPhone, and contactEmail
    // if (!formData.contactName.trim()) {
    //   newErrors.contactName = "Contact name is required"
    // }
    // if (!formData.contactPhone.trim()) {
    //   newErrors.contactPhone = "Contact phone is required"
    // }
    // if (!formData.contactEmail.trim()) {
    //   newErrors.contactEmail = "Contact email is required"
    // }

    // Check if all media (images and videos) are valid
    const invalidMedia = (formData.media || []).filter(m => m.status === "invalid" || m.status === "error")
    if (invalidMedia.length > 0) {
      newErrors.media = "Some files contain prohibited content and cannot be uploaded"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})
    
    if (!user || !user.id) {
      return (
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-red-600 mb-4">You must be logged in to add a property.</p>
          </div>
        </div>
      )
    }

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    // Check listing limits ONLY for new property creation, not for updates
    if (mode !== "edit") {
      const userPropertiesResponse = await getUserProperties(user.id)
      const propertiesArray = userPropertiesResponse.success && userPropertiesResponse.data ? userPropertiesResponse.data : []
      const userType = user?.userType ?? 'individual'
      
      if (!canCreateListing(propertiesArray.length, userType)) {
        const limitMessage = getListingLimitMessage(propertiesArray.length, userType)
        toast({
          title: "Listing Limit Reached",
          description: limitMessage,
          variant: "destructive",
        })
        setIsSubmitting(false)
        return
      }
    }

    try {
      
      // Prepare property data for the server action
      // Separate images and videos from media
      const imageIds = (formData.media || [])
        .filter(m => m.type === "image" && (m.status === "success" || m.status === "valid") && m.fileId)
        .map(m => m.fileId)
      
      const videoIds = (formData.media || [])
        .filter(m => m.type === "video" && (m.status === "success" || m.status === "valid") && m.fileId)
        .map(m => m.fileId)
      
      // Map area unit from UI labels to backend expected values
      const areaUnitMap: Record<string, string> = {
        'sq ft': 'sqft',
        'sq m': 'sqm',
        'acres': 'acres',
        'hectares': 'hectares',
      }
      const normalizedAreaUnit = areaUnitMap[formData.areaUnit] || formData.areaUnit

      const propertyData = {
        title: formData.title,
        description: formData.description,
        category: formData.propertyType as "agricultural" | "residential" | "commercial",
        type: formData.propertyType,
        purpose: formData.purpose,  // New field: sale or rent
        price: parseFloat(formData.price),
        area: parseFloat(formData.area),
        area_unit: normalizedAreaUnit as "sqft" | "sqm" | "acres" | "hectares",
        location: {
          village_city: formData.city,
          locality: formData.locality,
          district: formData.state, // If you have a separate district field, use it here
          state: formData.state,
          country: formData.country || (countries.find(c => c.code === selectedCountryCode)?.name ?? ""),
          pin_code: formData.pincode,
          address: formData.address,
        },
        image_ids: imageIds,
        video_ids: videoIds,
        amenities: formData.amenities,
        // Only include contact_info on create; backend update does not require it unless changed
      }
      let result
      if (mode === "edit" && initialValues?.id) {
        // Update property
        const { updateProperty } = await import("@/lib/api-service")
        // Send only fields accepted by backend PropertyUpdate
        const updatePayload: any = {
          title: propertyData.title,
          description: propertyData.description,
          category: propertyData.category,
          price: propertyData.price,
          purpose: propertyData.purpose,  // New field: sale or rent
          area: propertyData.area,
          area_unit: propertyData.area_unit,
          location: propertyData.location,
          amenities: propertyData.amenities,
          image_ids: propertyData.image_ids,
          video_ids: propertyData.video_ids,
        }
        console.log('[UPLOAD-FORM][UPDATE] Property ID:', initialValues.id)
        console.log('[UPLOAD-FORM][UPDATE] Update Payload:', JSON.stringify(updatePayload, null, 2))
        result = await updateProperty(initialValues.id, updatePayload)
      } else {
        // Create property
        const createPayload = {
          ...propertyData,
          owner_id: user.id,
          // Provide contact info only on create
          contact_info: {
            name: formData.contactName || user?.name || '',
            phone: user?.phone || '',
            email: formData.contactEmail || user?.email || '',
          },
        }
        
        result = await createProperty(createPayload)
      }

      if (result.success) {
        
        // After property create/update, upload documents if any pending files
        try {
          const propId = (mode === 'edit' ? initialValues?.id : (result.data?.id as string | undefined))
          // Only upload documents that are pending (not already uploaded)
          const pendingDocs = formData.documents.filter(d => d.file && d.status === 'pending')
          const pendingFiles: File[] = pendingDocs.map(d => d.file!)
          const categories = pendingDocs.map(d => d.category)
          
          console.log('[UPLOAD-FORM] Document upload - Property ID:', propId)
          console.log('[UPLOAD-FORM] Document upload - Pending documents count:', pendingDocs.length)
          
          if (propId && pendingFiles.length > 0) {
            console.log('[UPLOAD-FORM] Uploading property documents...')
            const { uploadPropertyDocuments } = await import("@/lib/api-service")
            await uploadPropertyDocuments(propId, pendingFiles, categories as any)
            console.log('[UPLOAD-FORM] Property documents uploaded successfully')
          } else {
            console.log('[UPLOAD-FORM] No documents to upload')
          }
        } catch (docError) {
          console.error('[UPLOAD-FORM] Document upload error:', docError)
        }
        
        console.log('[UPLOAD-FORM] Showing success toast and redirecting to /profile')
        toast({
          title: mode === "edit" ? "Property Updated Successfully!" : "Property Submitted Successfully!",
          description: mode === "edit"
            ? "Your property details have been updated."
            : "Your property is under validation. After admin approval, it will be listed in search results. You can view it in your profile.",
        })
        router.push("/profile")
      } else {
        console.error('[UPLOAD-FORM] API call FAILED')
        console.error('[UPLOAD-FORM] Error:', result.error)
        toast({
          title: "Error",
          description: result.error || (mode === "edit" ? "Failed to update property. Please try again." : "Failed to list property. Please try again."),
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error('[UPLOAD-FORM] ========================================')
      console.error('[UPLOAD-FORM] EXCEPTION CAUGHT:')
      console.error('[UPLOAD-FORM] Error:', error)
      console.error('[UPLOAD-FORM] Error stack:', (error as Error)?.stack)
      console.error('[UPLOAD-FORM] ========================================')
      toast({
        title: "Error",
        description: mode === "edit" ? "Failed to update property. Please try again." : "Failed to list property. Please try again.",
        variant: "destructive",
      })
    } finally {
      console.log('[UPLOAD-FORM] Setting isSubmitting to false')
      setIsSubmitting(false)
      console.log('[UPLOAD-FORM] ========================================')
      console.log('[UPLOAD-FORM] Form submission process COMPLETE')
      console.log('[UPLOAD-FORM] ========================================')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 lg:space-y-8">
      {/* User Info (removed welcome card, only show after first login elsewhere) */}

      {/* Basic Information */}
      <Card>
        <CardHeader className="pb-3 md:pb-6">
          <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
            <Home className="h-4 w-4 md:h-5 md:w-5" />
            Basic Information
          </CardTitle>
          <CardDescription className="text-xs md:text-sm">Provide basic details about your property</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 md:space-y-4">
          {/* General form error announcement for accessibility */}
          {Object.keys(errors).length > 0 && (
            <div role="alert" aria-live="assertive" aria-atomic="true" className="sr-only">
              Form validation error. {Object.keys(errors).length} field{Object.keys(errors).length !== 1 ? 's have' : ' has'} errors.
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm md:text-base">Property Title *</Label>
            <Input
              id="title"
              placeholder="e.g., Beautiful 3BHK Apartment"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              className={`h-10 md:h-11 text-sm md:text-base ${errors.title ? "border-red-500" : ""}`}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "title-error" : undefined}
            />
            {errors.title && (
              <p id="title-error" className="text-xs md:text-sm text-red-500" role="alert" aria-live="polite" aria-atomic="true">
                {errors.title}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm md:text-base">Description *</Label>
            <Textarea
              id="description"
              placeholder="Describe your property in detail..."
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              className={`min-h-[100px] text-sm md:text-base ${errors.description ? "border-red-500" : ""}`}
              aria-invalid={!!errors.description}
              aria-describedby={errors.description ? "description-error" : undefined}
            />
            {errors.description && (
              <p id="description-error" className="text-xs md:text-sm text-red-500" role="alert" aria-live="polite" aria-atomic="true">
                {errors.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div className="space-y-2">
              <Label htmlFor="propertyType" className="text-sm md:text-base">Property Type *</Label>
              <Select value={formData.propertyType} onValueChange={(value: string) => handleInputChange("propertyType", value)}>
                <SelectTrigger className={`h-10 md:h-11 text-sm md:text-base ${errors.propertyType ? "border-red-500" : ""}`} aria-invalid={!!errors.propertyType} aria-describedby={errors.propertyType ? "propertyType-error" : undefined}>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="agricultural">Agricultural</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                </SelectContent>
              </Select>
              {errors.propertyType && (
                <p id="propertyType-error" className="text-xs md:text-sm text-red-500" role="alert" aria-live="polite" aria-atomic="true">
                  {errors.propertyType}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="purpose" className="text-sm md:text-base">Listed For *</Label>
              <Select value={formData.purpose} onValueChange={(value: string) => handleInputChange("purpose", value as 'sale' | 'rent')}>
                <SelectTrigger className="h-10 md:h-11 text-sm md:text-base border-gray-300">
                  <SelectValue placeholder="Select purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sale">Sale</SelectItem>
                  <SelectItem value="rent">Rent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div className="space-y-2">
              <Label htmlFor="price" className="text-sm md:text-base">Price (₹) *</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="price"
                  type="number"
                  placeholder="e.g., 5000000"
                  value={formData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  className={`pl-10 h-10 md:h-11 text-sm md:text-base ${errors.price ? "border-red-500" : ""}`}
                  aria-invalid={!!errors.price}
                  aria-describedby={errors.price ? "price-error" : undefined}
                />
              </div>
              {errors.price && (
                <p id="price-error" className="text-xs md:text-sm text-red-500" role="alert" aria-live="polite" aria-atomic="true">
                  {errors.price}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div className="space-y-2">
              <Label htmlFor="area" className="text-sm md:text-base">Area *</Label>
              <div className="relative">
                <Square className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="area"
                  type="number"
                  placeholder="e.g., 1200"
                  value={formData.area}
                  onChange={(e) => handleInputChange("area", e.target.value)}
                  onBlur={(e) => {
                    // Normalize number formatting on blur
                    const v = e.target.value
                    if (v && Number.isFinite(Number(v))) {
                      const { step } = AREA_LIMITS[formData.areaUnit] || AREA_LIMITS['sq ft']
                      const decimals = (String(step).split('.')[1] || '').length
                      const n = Number(v)
                      handleInputChange('area', n.toFixed(decimals))
                    }
                  }}
                  min={(AREA_LIMITS[formData.areaUnit] || AREA_LIMITS['sq ft']).min}
                  step={(AREA_LIMITS[formData.areaUnit] || AREA_LIMITS['sq ft']).step}
                  inputMode="decimal"
                  className={`pl-10 h-10 md:h-11 text-sm md:text-base ${errors.area ? "border-red-500" : ""}`}
                  aria-invalid={!!errors.area}
                  aria-describedby={errors.area ? "area-error" : undefined}
                />
              </div>
              {errors.area && (
                <p id="area-error" className="text-xs md:text-sm text-red-500" role="alert" aria-live="polite" aria-atomic="true">
                  {errors.area}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="areaUnit" className="text-sm md:text-base">Area Unit</Label>
              <Select value={formData.areaUnit} onValueChange={(value: string) => handleInputChange("areaUnit", value)}>
                <SelectTrigger className="h-10 md:h-11 text-sm md:text-base">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sq ft">Square Feet</SelectItem>
                  <SelectItem value="sq m">Square Meters</SelectItem>
                  <SelectItem value="acres">Acres</SelectItem>
                  <SelectItem value="hectares">Hectares</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Information */}
      <Card>
        <CardHeader className="pb-3 md:pb-6">
          <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
            <MapPin className="h-4 w-4 md:h-5 md:w-5" />
            Location Details
          </CardTitle>
          <CardDescription className="text-xs md:text-sm">Provide location information for your property</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 md:space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div className="space-y-2">
              <Label htmlFor="country" className="text-sm md:text-base">Country *</Label>
              <Select
                value={selectedCountryCode || ''}
                onValueChange={async (code: string) => {
                  setSelectedCountryCode(code)
                  const selected = countries.find(c => c.code === code)
                  handleInputChange('country', selected?.name || '')
                  // reset state selection and load states
                  handleInputChange('state', '')
                  setIsLoadingStates(true)
                  try {
                    if (!code || code.trim().length === 0) {
                      setStates([])
                    } else {
                      const st = await getStates(code, backendToken)
                      if (st.success && Array.isArray(st.data)) {
                        setStates(st.data)
                      } else {
                        setStates([])
                      }
                    }
                  } catch (e) {
                    setStates([])
                  } finally {
                    setIsLoadingStates(false)
                  }
                }}
                disabled={isLoadingCountries}
              >
                <SelectTrigger id="country" className={`h-10 md:h-11 text-sm md:text-base ${errors.country ? "border-red-500" : ""}`} aria-invalid={!!errors.country} aria-describedby={errors.country ? "country-error" : undefined}>
                  <SelectValue placeholder={isLoadingCountries ? "Loading..." : "Select country"} />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.country && (
                <p id="country-error" className="text-xs md:text-sm text-red-500" role="alert" aria-live="polite" aria-atomic="true">
                  {errors.country}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="state" className="text-sm md:text-base">State *</Label>
              <Select
                value={formData.state}
                onValueChange={(value: string) => handleInputChange("state", value)}
                disabled={!selectedCountryCode || isLoadingStates}
              >
                <SelectTrigger id="state" className={`h-10 md:h-11 text-sm md:text-base ${errors.state ? "border-red-500" : ""}`} aria-invalid={!!errors.state} aria-describedby={errors.state ? "state-error" : undefined}>
                  <SelectValue placeholder={isLoadingStates ? "Loading..." : "Select state"} />
                </SelectTrigger>
                <SelectContent>
                  {states.map((s) => (
                    <SelectItem key={s.code} value={s.name}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.state && (
                <p id="state-error" className="text-xs md:text-sm text-red-500" role="alert" aria-live="polite" aria-atomic="true">
                  {errors.state}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div className="space-y-2">
              <Label htmlFor="city" className="text-sm md:text-base">City *</Label>
              <Input
                id="city"
                placeholder="e.g., Mumbai"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                className={`h-10 md:h-11 text-sm md:text-base ${errors.city ? "border-red-500" : ""}`}
                aria-invalid={!!errors.city}
                aria-describedby={errors.city ? "city-error" : undefined}
              />
              {errors.city && (
                <p id="city-error" className="text-xs md:text-sm text-red-500" role="alert" aria-live="polite" aria-atomic="true">
                  {errors.city}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="locality" className="text-sm md:text-base">Locality</Label>
              <Input
                id="locality"
                placeholder="e.g., Andheri West"
                value={formData.locality}
                onChange={(e) => handleInputChange("locality", e.target.value)}
                className="h-10 md:h-11 text-sm md:text-base"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div className="space-y-2">
              <Label htmlFor="pincode" className="text-sm md:text-base">Pincode</Label>
              <Input
                id="pincode"
                placeholder="e.g., 400050"
                value={formData.pincode}
                onChange={(e) => handleInputChange("pincode", e.target.value)}
                className="h-10 md:h-11 text-sm md:text-base"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="text-sm md:text-base">Full Address</Label>
            <Textarea
              id="address"
              placeholder="Complete address with landmarks..."
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              className="min-h-[80px] text-sm md:text-base"
            />
          </div>
        </CardContent>
      </Card>

      {/* Image Upload Section */}
      <Card>
        <CardHeader className="pb-3 md:pb-6">
          <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
            <ImageIcon className="h-4 w-4 md:h-5 md:w-5" />
            Property Media
          </CardTitle>
          <CardDescription className="text-xs md:text-sm">Upload high-quality images and videos of your property</CardDescription>
        </CardHeader>
        <CardContent>
          <MediaUpload
            media={formData.media || []}
            onAddMedia={handleAddMedia}
            onRemoveMedia={handleRemoveMedia}
            onUpdateMedia={handleUpdateMedia}
            disabled={isSubmitting}
            maxFiles={10}
            maxFileSize={50}
            propertyId={mode === "edit" ? initialValues?.id : undefined}
          />
          {errors.media && <p className="text-xs md:text-sm text-red-500 mt-2">{errors.media}</p>}
        </CardContent>
      </Card>

      {/* Document Upload Section */}
      <DocumentUpload
        documents={formData.documents}
        onAddDocuments={handleAddDocuments}
        onRemoveDocument={handleRemoveDocument}
        disabled={isSubmitting}
        initialActiveTab={(formData.documents.find(d => d.category) as any)?.category || 'registry'}
      />

      {/* Mortgage Details Section */}
      <MortgageDetailsForm
        value={formData.mortgageDetails}
        onChange={(details) => setFormData(prev => ({ ...prev, mortgageDetails: details }))}
        disabled={isSubmitting}
      />

      {/* Amenities */}
      <Card>
        <CardHeader className="pb-3 md:pb-6">
          <CardTitle className="text-lg md:text-xl">Amenities</CardTitle>
          <CardDescription className="text-xs md:text-sm">Add amenities and features of your property</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 md:space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newAmenity" className="text-sm md:text-base">Add New Amenity</Label>
            <div className="flex gap-2">
              <Input
                id="newAmenity"
                placeholder="e.g., Swimming Pool"
                value={newAmenity}
                onChange={(e) => setNewAmenity(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addAmenity())}
                className="h-10 md:h-11 text-sm md:text-base"
              />
              <Button type="button" onClick={addAmenity} variant="outline" aria-label="Add amenity" className="h-10 md:h-11 px-3 md:px-4">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {formData.amenities.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.amenities.map((amenity, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1 text-xs md:text-sm py-1 px-2 md:px-3">
                  {amenity}
                  <button type="button" onClick={() => removeAmenity(amenity)} className="ml-1 hover:text-red-500" aria-label={`Remove amenity: ${amenity}`}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader className="pb-3 md:pb-6">
          <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
            <Phone className="h-4 w-4 md:h-5 md:w-5" />
            Contact Information
          </CardTitle>
          <CardDescription className="text-xs md:text-sm">Provide contact details for interested buyers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 md:space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contactName" className="text-sm md:text-base">Contact Name</Label>
            <Input id="contactName" name="contactName" type="text" value={formData.contactName} disabled className="h-10 md:h-11 text-sm md:text-base" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactPhone" className="text-sm md:text-base">Contact Phone</Label>
            <Input id="contactPhone" name="contactPhone" type="tel" value={formData.contactPhone} disabled className="h-10 md:h-11 text-sm md:text-base" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactEmail" className="text-sm md:text-base">Contact Email</Label>
            <Input id="contactEmail" name="contactEmail" type="email" value={formData.contactEmail} disabled className="h-10 md:h-11 text-sm md:text-base" />
          </div>
        </CardContent>
      </Card>

      {/* Submit & Delete Buttons */}
      <Card className="sticky bottom-0 z-10 border-t-2 border-primary bg-white shadow-lg md:relative md:border-0 md:shadow-none md:bg-transparent">
        <CardContent className="pt-4 pb-4 md:pt-6">
          <div className="flex flex-col gap-3 md:flex-row md:justify-end md:space-x-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => router.back()}
              className="w-full md:w-auto order-3 md:order-1"
            >
              Cancel
            </Button>
            {mode === "edit" && (
              <Button 
                type="button" 
                variant="destructive" 
                onClick={() => setShowDeleteModal(true)} 
                disabled={isDeleting}
                className="w-full md:w-auto order-2"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <X className="mr-2 h-4 w-4" />
                    Delete Property
                  </>
                )}
              </Button>
            )}
            <Button 
              type="submit" 
              disabled={isSubmitting} 
              className="bg-green-600 hover:bg-green-700 w-full md:w-auto order-1 md:order-3"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {mode === "edit" ? "Updating..." : "Listing..."}
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  {mode === "edit" ? "Update Property" : "List Property"}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 max-w-sm w-full mx-4">
            <h2 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">Confirm Deletion</h2>
            <p className="mb-5 md:mb-6 text-sm md:text-base text-gray-700">
              Are you sure you want to delete this property? This action cannot be undone.
            </p>
            <div className="flex flex-col-reverse md:flex-row gap-3 md:justify-end md:space-x-3">
              <Button 
                variant="outline" 
                onClick={() => setShowDeleteModal(false)} 
                disabled={isDeleting}
                className="w-full md:w-auto"
              >
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                onClick={handleDeleteProperty} 
                disabled={isDeleting}
                className="w-full md:w-auto"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <X className="mr-2 h-4 w-4" />
                    Delete
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </form>
  )
}
