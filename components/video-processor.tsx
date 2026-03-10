"use client"

import { useState, useRef, useEffect } from "react"
import { Scissors, Play, Pause, Check, X, Upload, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { generateVideoThumbnail, transcodeVideo, trimVideo } from "@/lib/ffmpeg-utils"

interface VideoProcessorProps {
  file: File
  onProcessed: (processedFile: File, thumbnail: Blob) => void
  onCancel: () => void
  maxDuration?: number
}

export function VideoProcessor({ file, onProcessed, onCancel, maxDuration = 30 }: VideoProcessorProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState<string>("")
  const [videoUrl, setVideoUrl] = useState<string>("")
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [startTime, setStartTime] = useState(0)
  const [endTime, setEndTime] = useState(maxDuration)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [needsTrimming, setNeedsTrimming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Initialize video
  useEffect(() => {
    const videoObjectUrl = URL.createObjectURL(file)
    setVideoUrl(videoObjectUrl)

    // Get video metadata
    const video = document.createElement("video")
    video.preload = "metadata"

    video.onloadedmetadata = () => {
      setDuration(video.duration)

      // Check if video needs trimming
      if (video.duration > maxDuration) {
        setNeedsTrimming(true)
        setEndTime(maxDuration)
        setIsDialogOpen(true)
      }
    }

    video.src = videoObjectUrl

    return () => {
      URL.revokeObjectURL(videoObjectUrl)
    }
  }, [file, maxDuration])

  // Handle video time updates
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime)
    }

    video.addEventListener("timeupdate", handleTimeUpdate)

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate)
    }
  }, [])

  const togglePlay = async () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
      setIsPlaying(false)
    } else {
      try {
        await video.play()
        setIsPlaying(true)
      } catch (error: any) {
        // Handle play() interruption or user gesture requirement
        if (error?.name !== 'AbortError') {
          console.error('Video play error:', error)
        }
        setIsPlaying(false)
      }
    }
  }

  const handleSeek = (value: number[]) => {
    const video = videoRef.current
    if (!video) return

    const seekTime = value[0]
    video.currentTime = seekTime
    setCurrentTime(seekTime)
  }

  const handleStartTimeChange = (value: number[]) => {
    setStartTime(value[0])

    // Ensure end time is at least 1 second after start time
    if (value[0] >= endTime - 1) {
      setEndTime(Math.min(value[0] + 1, duration))
    }
  }

  const handleEndTimeChange = (value: number[]) => {
    setEndTime(value[0])

    // Ensure start time is at least 1 second before end time
    if (value[0] <= startTime + 1) {
      setStartTime(Math.max(value[0] - 1, 0))
    }
  }

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60)
    const seconds = Math.floor(timeInSeconds % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const processVideo = async () => {
    setIsProcessing(true)
    setCurrentStep("Preparing video...")
    setProgress(0)

    try {
      let processedVideo: Blob

      // If video needs trimming, trim it first
      if (needsTrimming) {
        setCurrentStep("Trimming video...")
        processedVideo = await trimVideo(file, startTime, endTime, (p) => setProgress(p * 0.5))
      } else {
        processedVideo = file
      }

      // Transcode video for optimal web playback
      setCurrentStep("Optimizing video...")
      setProgress(50)

      const optimizedVideo = await transcodeVideo(new File([processedVideo], file.name, { type: file.type }), {
        format: "mp4",
        bitrate: "1M",
        onProgress: (p) => setProgress(50 + p * 0.4),
      })

      // Generate thumbnail
      setCurrentStep("Generating thumbnail...")
      setProgress(90)

      const thumbnailTime = startTime + (endTime - startTime) / 2
      const thumbnail = await generateVideoThumbnail(
        new File([optimizedVideo], file.name, { type: "video/mp4" }),
        thumbnailTime,
      )

      setProgress(100)
      setCurrentStep("Processing complete!")

      // Create a new File object from the processed blob
      const processedFile = new File([optimizedVideo], `processed-${file.name}`, { type: "video/mp4" })

      // Pass the processed file and thumbnail back
      onProcessed(processedFile, thumbnail)
    } catch (err) {
      console.error("Video processing error:", err)
      setError("Failed to process video. Please try again or use a different file.")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <>
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video relative">
            <video
              ref={videoRef}
              src={videoUrl}
              className="w-full h-full object-contain bg-black"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            {!isProcessing && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full bg-black/50 hover:bg-black/70"
                  onClick={togglePlay}
                >
                  {isPlaying ? <Pause className="h-6 w-6 text-white" /> : <Play className="h-6 w-6 text-white" />}
                </Button>
              </div>
            )}

            {isProcessing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 p-4">
                <Clock className="h-8 w-8 text-white mb-2 animate-pulse" />
                <p className="text-white text-center mb-2">{currentStep}</p>
                <Progress value={progress} className="w-full max-w-xs" />
                <p className="text-white text-sm mt-2">{progress}%</p>
              </div>
            )}
          </div>

          {!isProcessing && (
            <div className="p-4 space-y-4">
              <div className="flex items-center space-x-2">
                <Slider value={[currentTime]} min={0} max={duration} step={0.1} onValueChange={handleSeek} />
                <span className="text-sm min-w-[60px] text-right">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              {needsTrimming && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Trim Video</span>
                    <span className="text-sm text-muted-foreground">Duration: {formatTime(endTime - startTime)}</span>
                  </div>

                  <Button variant="outline" size="sm" className="w-full" onClick={() => setIsDialogOpen(true)}>
                    <Scissors className="h-4 w-4 mr-2" />
                    Trim Video
                  </Button>
                </div>
              )}

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="flex justify-between">
                <Button variant="outline" onClick={onCancel}>
                  Cancel
                </Button>
                <Button onClick={processVideo} disabled={isProcessing}>
                  <Upload className="h-4 w-4 mr-2" />
                  Process Video
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Trim Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Trim Video</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              Your video is {formatTime(duration)} long. Please trim it to {formatTime(maxDuration)} or less.
            </p>

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Start Time: {formatTime(startTime)}</span>
                  <span className="text-sm">End Time: {formatTime(endTime)}</span>
                </div>

                <div className="relative pt-5">
                  {/* Video timeline representation */}
                  <div className="h-2 bg-muted rounded-full">
                    {/* Selected range */}
                    <div
                      className="absolute h-2 bg-primary rounded-full"
                      style={{
                        left: `${(startTime / duration) * 100}%`,
                        width: `${((endTime - startTime) / duration) * 100}%`,
                      }}
                    />
                  </div>

                  {/* Start handle */}
                  <Slider
                    value={[startTime]}
                    min={0}
                    max={Math.max(0, duration - 1)}
                    step={0.1}
                    onValueChange={handleStartTimeChange}
                    className="absolute top-0 left-0 right-0"
                  />

                  {/* End handle */}
                  <Slider
                    value={[endTime]}
                    min={1}
                    max={duration}
                    step={0.1}
                    onValueChange={handleEndTimeChange}
                    className="absolute bottom-0 left-0 right-0"
                  />
                </div>
              </div>

              <div className="text-sm text-center">
                Selected duration: <span className="font-medium">{formatTime(endTime - startTime)}</span>
                {endTime - startTime > maxDuration && (
                  <p className="text-destructive">Please select a duration of {formatTime(maxDuration)} or less</p>
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} aria-label="Cancel video trim">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={() => setIsDialogOpen(false)} disabled={endTime - startTime > maxDuration}>
              <Check className="h-4 w-4 mr-2" />
              Apply Trim
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
