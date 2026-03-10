"use client"

import { useState, useCallback } from "react"
import { Upload, X, AlertTriangle, CheckCircle, Loader2, Image as ImageIcon, Film } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { validateMediaContent } from "@/lib/media-validation"
import { useToast } from "@/hooks/use-toast"
import { uploadFile } from "@/lib/api-service"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export interface MediaFile {
  id: string
  file: File | null
  preview: string
  type: "image" | "video" // New field to distinguish media type
  status: "pending" | "validating" | "valid" | "invalid" | "uploading" | "success" | "error"
  error?: string
  uploadProgress?: number
  fileId?: string // Backend file ID
  downloadUrl?: string // Backend download URL
}

interface MediaUploadProps {
  media: MediaFile[]
  onAddMedia: (files: MediaFile[]) => void
  onRemoveMedia: (id: string) => void
  onUpdateMedia: (id: string, updates: Partial<MediaFile>) => void
  disabled?: boolean
  maxFiles?: number
  maxFileSize?: number // in MB
  propertyId?: string // Optional property ID for quota tracking
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"]
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/mpeg", "audio/mpeg"]

export function MediaUpload({
  media,
  onAddMedia,
  onRemoveMedia,
  onUpdateMedia,
  disabled = false,
  maxFiles = 10,
  maxFileSize = 50,
  propertyId,
}: MediaUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [activeTab, setActiveTab] = useState<"images" | "videos">("images")
  const { toast } = useToast()

  // Debug logging
  if (typeof window !== 'undefined') {
    console.log('[MediaUpload] Received media prop:', {
      total: media?.length,
      images: media?.filter(m => m.type === "image")?.length,
      videos: media?.filter(m => m.type === "video")?.length,
      media: media?.map(m => ({
        id: m.id,
        type: m.type,
        status: m.status,
        hasPreview: !!m.preview,
        hasFile: !!m.file,
        hasFileId: !!m.fileId,
        hasDownloadUrl: !!m.downloadUrl
      }))
    })
  }

  const getMediaType = (file: File): "image" | "video" | null => {
    if (ALLOWED_IMAGE_TYPES.includes(file.type)) return "image"
    if (ALLOWED_VIDEO_TYPES.includes(file.type)) return "video"
    return null
  }

  const validateAndAddMedia = useCallback(async (files: File[]) => {
    const validFiles: MediaFile[] = []
    const errors: string[] = []

    for (const file of files) {
      // Determine media type
      const mediaType = getMediaType(file)
      if (!mediaType) {
        errors.push(`${file.name}: File type not supported. Use JPG, PNG, GIF, WebP for images or MP4, MP3 for videos`)
        continue
      }

      // Check file size
      if (file.size > maxFileSize * 1024 * 1024) {
        errors.push(`${file.name}: File size must be less than ${maxFileSize}MB`)
        continue
      }

      // Check if we've reached the maximum number of files
      if (media.length + validFiles.length >= maxFiles) {
        errors.push(`Maximum ${maxFiles} files allowed`)
        break
      }

      let preview = ""
      if (mediaType === "image") {
        preview = URL.createObjectURL(file)
      } else {
        // For videos, create a thumbnail or use a placeholder
        preview = URL.createObjectURL(file)
      }

      const mediaFile: MediaFile = {
        id: Math.random().toString(36).substr(2, 9),
        file,
        preview,
        type: mediaType,
        status: "validating",
      }

      // Add to UI as validating
      onAddMedia([mediaFile])
      onUpdateMedia(mediaFile.id, { status: "validating" })

      try {
        // Validate image content for mobile numbers (skip for videos for now)
        if (mediaType === "image") {
          const validation = await validateMediaContent(file)
          if (!validation.isValid) {
            onUpdateMedia(mediaFile.id, {
              status: "invalid",
              error: validation.reason || "Media contains prohibited content"
            })
            errors.push(`${file.name}: ${validation.reason}`)
            continue
          }
        }

        // Start uploading
        onUpdateMedia(mediaFile.id, { status: "uploading", uploadProgress: 0 })

        // Upload to backend with optional propertyId for quota tracking
        const uploadRes = await uploadFile(file, "properties", propertyId)
        if (uploadRes.success && uploadRes.data) {
          onUpdateMedia(mediaFile.id, {
            status: "success",
            fileId: uploadRes.data.id,
            downloadUrl: uploadRes.data.download_url,
            uploadProgress: 100
          })
        } else {
          onUpdateMedia(mediaFile.id, {
            status: "error",
            error: uploadRes.error || "Failed to upload media"
          })
          errors.push(`${file.name}: Upload failed`)
        }
      } catch (error) {
        console.error("Validation/upload error:", error)
        onUpdateMedia(mediaFile.id, {
          status: "error",
          error: "Failed to validate or upload media"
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
  }, [media.length, maxFiles, maxFileSize, onAddMedia, onUpdateMedia, toast])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files)
      validateAndAddMedia(files)
      e.target.value = ""
    }
  }, [validateAndAddMedia])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files)
      validateAndAddMedia(files)
    }
  }, [validateAndAddMedia])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const getStatusIcon = (status: MediaFile["status"]) => {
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

  const getStatusText = (status: MediaFile["status"]) => {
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

  const images = media.filter(m => m.type === "image")
  const videos = media.filter(m => m.type === "video")

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={(value: any) => setActiveTab(value)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="images">
            <ImageIcon className="h-4 w-4 mr-2" />
            Images ({images.length})
          </TabsTrigger>
          <TabsTrigger value="videos">
            <Film className="h-4 w-4 mr-2" />
            Videos ({videos.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="images" className="space-y-4">
          {/* Upload Area for Images */}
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
                Max {maxFiles} total files, {maxFileSize}MB each. JPG, PNG, GIF, WebP supported.
              </p>
            </label>
          </div>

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
                  <div className="aspect-square relative">
                    <img
                      src={image.preview}
                      alt="Property preview"
                      className="w-full h-full object-cover"
                    />
                    
                    <div className="absolute top-2 left-2 flex items-center gap-1 bg-white/90 rounded px-2 py-1">
                      {getStatusIcon(image.status)}
                      <span className="text-xs font-medium">
                        {getStatusText(image.status)}
                      </span>
                    </div>

                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => onRemoveMedia(image.id)}
                      disabled={disabled}
                      aria-label="Remove image"
                    >
                      <X className="h-3 w-3" />
                    </Button>

                    {image.status === "uploading" && image.uploadProgress !== undefined && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 text-center">
                        {image.uploadProgress}%
                      </div>
                    )}
                  </div>

                  {image.error && (
                    <div className="p-2 bg-red-100 border-t border-red-200">
                      <p className="text-xs text-red-700 font-medium">{image.error}</p>
                    </div>
                  )}

                  <div className="p-2 bg-gray-50 border-t border-gray-200">
                    <p className="text-xs text-gray-600 truncate">
                      {image.file ? image.file.name : image.downloadUrl ? "Existing image" : "Image"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {image.file ? (image.file.size / 1024 / 1024).toFixed(1) : image.downloadUrl ? "Uploaded" : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="videos" className="space-y-4">
          {/* Upload Area for Videos */}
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
              accept="video/mp4,video/mpeg,audio/mpeg"
              multiple
              className="hidden"
              onChange={handleFileSelect}
              disabled={disabled}
              id="video-upload"
            />
            <label htmlFor="video-upload" className="cursor-pointer">
              <Film className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">
                Upload Property Videos
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Drag and drop videos here, or click to select files
              </p>
              <p className="text-xs text-gray-400">
                Max {maxFiles} total files, {maxFileSize}MB each. MP4, MP3 supported.
              </p>
            </label>
          </div>

          {/* Video Preview Grid */}
          {videos.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className={`relative group rounded-lg overflow-hidden border-2 ${
                    video.status === "invalid" || video.status === "error"
                      ? "border-red-300 bg-red-50"
                      : video.status === "valid"
                      ? "border-green-300 bg-green-50"
                      : "border-gray-300"
                  }`}
                >
                  <div className="aspect-square relative bg-gray-900 flex items-center justify-center overflow-hidden">
                    {video.preview ? (
                      <>
                        <img
                          src={video.preview}
                          alt="Video preview"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                          <Film className="h-12 w-12 text-white drop-shadow" />
                        </div>
                      </>
                    ) : (
                      <Film className="h-12 w-12 text-gray-400" />
                    )}
                    
                    <div className="absolute top-2 left-2 flex items-center gap-1 bg-white/90 rounded px-2 py-1">
                      {getStatusIcon(video.status)}
                      <span className="text-xs font-medium">
                        {getStatusText(video.status)}
                      </span>
                    </div>

                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => onRemoveMedia(video.id)}
                      disabled={disabled}
                      aria-label="Remove video"
                    >
                      <X className="h-3 w-3" />
                    </Button>

                    {video.status === "uploading" && video.uploadProgress !== undefined && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 text-center">
                        {video.uploadProgress}%
                      </div>
                    )}
                  </div>

                  {video.error && (
                    <div className="p-2 bg-red-100 border-t border-red-200">
                      <p className="text-xs text-red-700 font-medium">{video.error}</p>
                    </div>
                  )}

                  <div className="p-2 bg-gray-50 border-t border-gray-200">
                    <p className="text-xs text-gray-600 truncate">
                      {video.file ? video.file.name : video.downloadUrl ? "Existing video" : "Video"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {video.file ? (video.file.size / 1024 / 1024).toFixed(1) : video.downloadUrl ? "Uploaded" : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Guidelines */}
      <Alert className="bg-amber-50 border-amber-200">
        <AlertTriangle className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-amber-800">
          <p className="font-medium mb-1">Guidelines:</p>
          <ul className="text-sm space-y-1">
            <li>• Images must not contain phone numbers, email addresses, or contact information</li>
            <li>• Upload clear property photos and videos for better visibility</li>
            <li>• Supported: JPG, PNG, GIF, WebP for images | MP4, MP3 for videos</li>
            <li>• Max {maxFiles} total files ({maxFileSize}MB each)</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  )
}
