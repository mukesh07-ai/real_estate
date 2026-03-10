"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Play, Music, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EnhancedVideoPlayer } from "@/components/enhanced-video-player"
import { AudioWaveform } from "@/components/audio-waveform"
import { useToast } from "@/hooks/use-toast"

type ImageType = string | { download_url?: string; id?: string; _id?: string; file_id?: string; fileId?: string; url?: string; path?: string }
type VideoType = string | { download_url?: string; id?: string; _id?: string; file_id?: string; fileId?: string; url?: string; path?: string }

interface PropertyGalleryProps {
  images?: ImageType[]
  videos?: VideoType[]
  audio?: string[]
  ownerId?: string
  propertyId?: string
}

export function PropertyGallery({ images = [], videos = [], audio = [], ownerId, propertyId }: PropertyGalleryProps) {
  const { toast } = useToast()
  // Normalize helper: keep absolute or API-relative paths, convert bare IDs to local proxy
  const toUrl = (item: ImageType | VideoType): string | null => {
    if (!item) return null
    if (typeof item === 'string') {
      const s = item.trim()
      if (s.startsWith('http://') || s.startsWith('https://') || s.startsWith('/')) {
        return s
      }
      // Treat as bare file id
      return `/api/files/${s}/download`
    }
    // object forms
    const o = item as any
    if (typeof o.download_url === 'string' && o.download_url.trim() !== '') return o.download_url
    const fid = o.id || o._id || o.file_id || o.fileId
    if (typeof fid === 'string' && fid.trim() !== '') return `/api/files/${fid}/download`
    if (typeof o.url === 'string' && o.url.trim() !== '') return o.url
    if (typeof o.path === 'string' && o.path.trim() !== '') return o.path
    return null
  }

  const validImages = (images || []).map(toUrl).filter(Boolean) as string[]
  const validVideos = (videos || []).map(toUrl).filter(Boolean) as string[]

  // Combine all media types with null checks
  const allMedia = [
    ...validImages.map((src) => ({ type: "image", src: src as string })),
    ...validVideos.map((src) => ({ type: "video", src: src as string })),
    ...(audio || []).map((src) => ({ type: "audio", src: src as string })),
  ];

  const [currentIndex, setCurrentIndex] = useState(0)
  const currentMedia = allMedia[currentIndex]

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? allMedia.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === allMedia.length - 1 ? 0 : prevIndex + 1))
  }

  const renderMedia = () => {
    if (!currentMedia) return null

    switch (currentMedia.type) {
      case "image":
        return (
          <div className="aspect-video relative rounded-2xl overflow-hidden shadow-lg bg-black">
            <Image
              src={currentMedia.src || "/placeholder.svg"}
              alt={`Property media ${currentIndex + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={currentIndex === 0}
            />
          </div>
        )

      case "video":
        return (
          <EnhancedVideoPlayer
            src={currentMedia.src}
            poster="/placeholder.svg"
            className="aspect-video rounded-2xl overflow-hidden shadow-lg w-full"
          />
        )

      case "audio":
        return (
          <div className="aspect-video flex flex-col items-center justify-center bg-muted/20 rounded-md p-6">
            <Music className="h-16 w-16 text-muted-foreground mb-4" />
            <AudioWaveform src={currentMedia.src} className="w-full max-w-md" />
          </div>
        )

      default:
        return null
    }
  }

  // If no media, show placeholder
  if (allMedia.length === 0) {
    return (
      <div className="aspect-video flex flex-col items-center justify-center bg-muted/20 rounded-2xl p-6 border border-border border-dashed">
        <div className="text-center">
          <div className="h-20 w-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center border-4 border-background">
            <Play className="h-10 w-10 text-primary" />
          </div>
          <p className="text-foreground font-semibold text-lg mb-2">No media available</p>
          <p className="text-sm text-muted-foreground max-w-xs mx-auto">Images and videos can be added by editing this listing</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {renderMedia()}

      {/* Share Button in top-right corner */}
      {propertyId && (
        <Button
          variant="secondary"
          size="icon"
          className="absolute top-4 right-4 bg-background/80 hover:bg-background/90 rounded-full z-10 backdrop-blur-md shadow-md"
          onClick={async () => {
            const shareUrl = `${window.location.origin}/share/${propertyId}`;
            try {
              await navigator.clipboard.writeText(shareUrl);
              toast({
                title: "Link Copied!",
                description: "Share link copied to clipboard",
              });
            } catch (err) {
              console.error('Failed to copy:', err);
              toast({
                title: "Failed to copy",
                description: "Please try again",
                variant: "destructive",
              });
            }
          }}
          title="Share Property"
        >
          <Share2 className="h-5 w-5" />
          <span className="sr-only">Share property</span>
        </Button>
      )}

      {allMedia.length > 1 && (
        <>
          <Button
            variant="secondary"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 rounded-full shadow-md backdrop-blur-md transition-transform hover:scale-105"
            onClick={goToPrevious}
          >
            <ChevronLeft className="h-6 w-6" />
            <span className="sr-only">Previous media</span>
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 rounded-full shadow-md backdrop-blur-md transition-transform hover:scale-105"
            onClick={goToNext}
          >
            <ChevronRight className="h-6 w-6" />
            <span className="sr-only">Next media</span>
          </Button>

          <div className="flex justify-center mt-4 gap-2">
            {allMedia.map((media, index) => (
              <button
                key={index}
                className={`h-2 rounded-full transition-all relative ${index === currentIndex ? "w-8 bg-primary" : "w-2 bg-muted hover:bg-primary/50"
                  }`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to ${media.type} ${index + 1}`}
              >
                {media.type === "video" && (
                  <Play className="h-2 w-2 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white" />
                )}
                {media.type === "audio" && (
                  <Music className="h-2 w-2 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

// Also export as default for backward compatibility
export default PropertyGallery
