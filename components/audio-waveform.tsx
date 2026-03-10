"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

interface AudioWaveformProps {
  src: string
  waveformData?: number[]
  className?: string
}

export function AudioWaveform({ src, waveformData = [], className }: AudioWaveformProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [generatedWaveform, setGeneratedWaveform] = useState<number[]>([])

  // Initialize audio
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onLoadedMetadata = () => {
      setDuration(audio.duration)
    }

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    audio.addEventListener("loadedmetadata", onLoadedMetadata)
    audio.addEventListener("timeupdate", onTimeUpdate)

    return () => {
      audio.removeEventListener("loadedmetadata", onLoadedMetadata)
      audio.removeEventListener("timeupdate", onTimeUpdate)
    }
  }, [])

  // Generate random waveform data if none provided
  useEffect(() => {
    if (waveformData && waveformData.length > 0) {
      setGeneratedWaveform(waveformData)
    } else {
      // Generate random waveform data for visualization
      const numPoints = 100
      const randomWaveform = Array.from({ length: numPoints }, () => Math.random() * 0.8 + 0.2)
      setGeneratedWaveform(randomWaveform)
    }
  }, [waveformData])

  // Draw waveform
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || generatedWaveform.length === 0) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()

    // Set canvas dimensions accounting for device pixel ratio
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height)

    const barWidth = rect.width / generatedWaveform.length
    const barGap = Math.max(1, barWidth * 0.2)
    const barWidthWithGap = barWidth - barGap

    // Calculate playback position
    const playbackPosition = duration > 0 ? (currentTime / duration) * generatedWaveform.length : 0

    // Draw waveform bars
    for (let i = 0; i < generatedWaveform.length; i++) {
      const amplitude = generatedWaveform[i]
      const barHeight = amplitude * (rect.height * 0.8)
      const x = i * barWidth
      const y = (rect.height - barHeight) / 2

      // Set color based on playback position
      if (i < playbackPosition) {
        ctx.fillStyle = "hsl(var(--primary))"
      } else {
        ctx.fillStyle = "hsl(var(--muted))"
      }

      ctx.fillRect(x, y, barWidthWithGap, barHeight)
    }
  }, [generatedWaveform, currentTime, duration])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (error: any) {
        // Handle play() interruption or user gesture requirement
        if (error?.name !== 'AbortError') {
          console.error('Audio play error:', error)
        }
        setIsPlaying(false)
      }
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    const newMutedState = !isMuted
    audio.muted = newMutedState
    setIsMuted(newMutedState)
  }

  const handleVolumeChange = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const newVolume = value[0]
    audio.volume = newVolume
    setVolume(newVolume)

    if (newVolume === 0) {
      setIsMuted(true)
      audio.muted = true
    } else if (isMuted) {
      setIsMuted(false)
      audio.muted = false
    }
  }

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const seekTime = (value[0] / 100) * duration
    audio.currentTime = seekTime
    setCurrentTime(seekTime)
  }

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60)
    const seconds = Math.floor(timeInSeconds % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div className={cn("space-y-2", className)}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label="Audio player"
      />

      <div
        className="relative h-20 cursor-pointer bg-background rounded-md overflow-hidden"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          const clickPosition = (e.clientX - rect.left) / rect.width
          const audio = audioRef.current
          if (audio) {
            audio.currentTime = clickPosition * duration
          }
        }}
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon" onClick={togglePlay} className="h-8 w-8">
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>

        <div className="flex-1">
          <Slider
            value={[duration ? (currentTime / duration) * 100 : 0]}
            min={0}
            max={100}
            step={0.1}
            onValueChange={handleSeek}
          />
        </div>

        <span className="text-xs min-w-[80px] text-right">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <Button variant="ghost" size="icon" onClick={toggleMute} className="h-8 w-8">
          {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </Button>

        <div className="w-20 hidden sm:block">
          <Slider value={[isMuted ? 0 : volume]} min={0} max={1} step={0.01} onValueChange={handleVolumeChange} />
        </div>
      </div>
    </div>
  )
}
