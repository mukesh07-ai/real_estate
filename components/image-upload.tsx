"use client"

import { useState, useCallback } from "react"
import { Upload, X, AlertTriangle, CheckCircle, Loader2, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { validateMediaContent } from "@/lib/media-validation"
import { useToast } from "@/hooks/use-toast"

import { uploadFile } from "@/lib/api-service"

interface ImageFile {
  id: string
  file: File | null
  preview: string
  status: "pending" | "validating" | "valid" | "invalid" | "uploading" | "success" | "error"
  error?: string
  uploadProgress?: number
  fileId?: string // Backend file ID
  downloadUrl?: string // Backend download URL
}

interface ImageUploadProps {
  images: ImageFile[]
  onAddImages: (images: ImageFile[]) => void
  onRemoveImage: (id: string) => void
  onUpdateImage: (id: string, updates: Partial<ImageFile>) => void
  disabled?: boolean
  maxImages?: number
  maxFileSize?: number // in MB
}

export function ImageUpload({
  images,
  onAddImages,
  onRemoveImage,
  onUpdateImage,
  disabled = false,
  maxImages = 5,
  maxFileSize = 10,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const { toast } = useToast()

  const validateAndAddImages = useCallback(async (files: File[]) => {
    const validFiles: ImageFile[] = []
    const errors: string[] = []

    for (const file of files) {
      // Check file type
      if (!file.type.startsWith("image/")) {
        errors.push(`${file.name}: Only image files are allowed`)
        continue
      }

      // Check file size
      if (file.size > maxFileSize * 1024 * 1024) {
        errors.push(`${file.name}: File size must be less than ${maxFileSize}MB`)
        continue
      }

      // Check if we've reached the maximum number of images
      if (images.length + validFiles.length >= maxImages) {
        errors.push(`Maximum ${maxImages} images allowed`)
        break
      }

      const imageFile: ImageFile = {
        id: Math.random().toString(36).substr(2, 9),
        file,
        preview: URL.createObjectURL(file),
        status: "validating",
      }

      // Add to UI as validating
      onAddImages([imageFile])
      onUpdateImage(imageFile.id, { status: "validating" })

      try {
        // Validate image content for mobile numbers and other prohibited content
        const validation = await validateMediaContent(file)
        if (!validation.isValid) {
          onUpdateImage(imageFile.id, {
            status: "invalid",
            error: validation.reason || "Image contains prohibited content"
          })
          errors.push(`${file.name}: ${validation.reason}`)
          continue
        }

        // Start uploading
        onUpdateImage(imageFile.id, { status: "uploading", uploadProgress: 0 })
        // Upload to backend
        const uploadRes = await uploadFile(file, "properties")
        if (uploadRes.success && uploadRes.data) {
          onUpdateImage(imageFile.id, {
            status: "success",
            fileId: uploadRes.data.id,
            downloadUrl: uploadRes.data.download_url,
            uploadProgress: 100
          })
        } else {
          onUpdateImage(imageFile.id, {
            status: "error",
            error: uploadRes.error || "Failed to upload image"
          })
          errors.push(`${file.name}: Upload failed`)
        }
      } catch (error) {
        console.error("Validation/upload error:", error)
        onUpdateImage(imageFile.id, {
          status: "error",
          error: "Failed to validate or upload image"
        })
        errors.push(`${file.name}: Validation or upload failed`)
      }
    }

    // Show errors if any
    if (errors.length > 0) {
      toast({
        title: "Upload Errors",
        description: errors.slice(0, 3).join(", ") + (errors.length > 3 ? ` and ${errors.length - 3} more...` : ""),
        variant: "destructive",
      })
    }
  }, [images.length, maxImages, maxFileSize, onAddImages, onUpdateImage, toast])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files)
      validateAndAddImages(files)
      e.target.value = "" // Reset input
    }
  }, [validateAndAddImages])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files)
      validateAndAddImages(files)
    }
  }, [validateAndAddImages])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const getStatusIcon = (status: ImageFile["status"]) => {
    switch (status) {
      case "validating":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
      case "valid":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "invalid":
      case "error":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "uploading":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return null
    }
  }

  const getStatusText = (status: ImageFile["status"]) => {
    switch (status) {
      case "validating":
        return "Validating..."
      case "valid":
        return "Valid"
      case "invalid":
        return "Invalid content"
      case "error":
        return "Error"
      case "uploading":
        return "Uploading..."
      case "success":
        return "Uploaded"
      default:
        return ""
    }
  }

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 hover:border-gray-400"
        } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileSelect}
          disabled={disabled}
          id="image-upload"
        />
        <label htmlFor="image-upload" className="cursor-pointer">
          <ImageIcon className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <p className="text-lg font-medium text-gray-900 mb-2">
            Upload Property Images
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Drag and drop images here, or click to select files
          </p>
          <p className="text-xs text-gray-400">
            Max {maxImages} images, {maxFileSize}MB each. JPG, PNG, GIF supported.
          </p>
        </label>
      </div>

      {/* Content Guidelines */}
      <Alert className="bg-amber-50 border-amber-200">
        <AlertTriangle className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-amber-800">
          <p className="font-medium mb-1">Important Guidelines:</p>
          <ul className="text-sm space-y-1">
            <li>• Images must not contain phone numbers, email addresses, or contact information</li>
            <li>• No text overlays, watermarks, or business cards</li>
            <li>• Only property photos are allowed</li>
            <li>• Images will be automatically validated for prohibited content</li>
          </ul>
        </AlertDescription>
      </Alert>

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image) => (
            <div
              key={image.id}
              className={`relative group rounded-lg overflow-hidden border-2 ${
                image.status === "invalid" || image.status === "error"
                  ? "border-red-300 bg-red-50"
                  : image.status === "valid"
                  ? "border-green-300 bg-green-50"
                  : "border-gray-300"
              }`}
            >
              {/* Image Preview */}
              <div className="aspect-square relative">
                <img
                  src={image.preview}
                  alt="Property preview"
                  className="w-full h-full object-cover"
                />
                
                {/* Status Overlay */}
                <div className="absolute top-2 left-2 flex items-center gap-1 bg-white/90 rounded px-2 py-1">
                  {getStatusIcon(image.status)}
                  <span className="text-xs font-medium">
                    {getStatusText(image.status)}
                  </span>
                </div>

                {/* Remove Button */}
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => onRemoveImage(image.id)}
                  disabled={disabled}
                  aria-label="Remove image"
                >
                  <X className="h-3 w-3" />
                </Button>

                {/* Upload Progress */}
                {image.status === "uploading" && image.uploadProgress !== undefined && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 text-center">
                    {image.uploadProgress}%
                  </div>
                )}
              </div>

              {/* Error Message */}
              {image.error && (
                <div className="p-2 bg-red-100 border-t border-red-200">
                  <p className="text-xs text-red-700 font-medium">{image.error}</p>
                </div>
              )}

              {/* File Info */}
              <div className="p-2 bg-gray-50 border-t border-gray-200">
                <p className="text-xs text-gray-600 truncate">{image.file ? image.file.name : ""}</p>
                <p className="text-xs text-gray-500">
                  {image.file ? (image.file.size / 1024 / 1024).toFixed(1) : ""}MB
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Progress Summary */}
      {images.some(img => img.status === "uploading") && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
            <span className="text-sm font-medium text-blue-900">Uploading images...</span>
          </div>
          <div className="space-y-1">
            {images
              .filter(img => img.status === "uploading")
              .map(img => (
                <div key={img.id} className="flex items-center justify-between text-xs">
                  <span className="text-blue-700 truncate">{img.file ? img.file.name : ""}</span>
                  <span className="text-blue-600">
                    {img.uploadProgress || 0}%
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
} 