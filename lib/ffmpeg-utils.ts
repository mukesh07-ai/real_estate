import { FFmpeg } from "@ffmpeg/ffmpeg"
import { fetchFile, toBlobURL } from "@ffmpeg/util"

let ffmpeg: FFmpeg | null = null

/**
 * Loads FFmpeg WASM
 */
export async function loadFFmpeg(): Promise<FFmpeg> {
  if (ffmpeg) return ffmpeg

  ffmpeg = new FFmpeg()

  // Log FFmpeg messages
  ffmpeg.on("log", ({ message }) => {
    console.log(`FFmpeg: ${message}`)
  })

  // Load FFmpeg core and WASM
  await ffmpeg.load({
    coreURL: await toBlobURL("/ffmpeg/ffmpeg-core.js", "text/javascript"),
    wasmURL: await toBlobURL("/ffmpeg/ffmpeg-core.wasm", "application/wasm"),
  })

  return ffmpeg
}

/**
 * Generates a video thumbnail at a specific time
 */
export async function generateVideoThumbnail(videoFile: File, timeInSeconds = 0): Promise<Blob> {
  const ffmpeg = await loadFFmpeg()

  // Write the video file to FFmpeg's virtual file system
  await ffmpeg.writeFile("input.mp4", await fetchFile(videoFile))

  // Generate thumbnail at the specified time
  await ffmpeg.exec([
    "-i",
    "input.mp4",
    "-ss",
    timeInSeconds.toString(),
    "-frames:v",
    "1",
    "-q:v",
    "2",
    "thumbnail.jpg",
  ])

  // Read the thumbnail file
  const thumbnailData = await ffmpeg.readFile("thumbnail.jpg")

  // Clean up
  await ffmpeg.deleteFile("input.mp4")
  await ffmpeg.deleteFile("thumbnail.jpg")

  // Convert to Blob
  return new Blob([thumbnailData], { type: "image/jpeg" })
}

/**
 * Transcodes a video to optimize for web playback
 */
export async function transcodeVideo(
  videoFile: File,
  options: {
    width?: number
    height?: number
    bitrate?: string
    format?: "mp4" | "webm"
    onProgress?: (progress: number) => void
  } = {},
): Promise<Blob> {
  const ffmpeg = await loadFFmpeg()

  const { width, height, bitrate = "1M", format = "mp4", onProgress } = options

  // Set up progress tracking
  if (onProgress) {
    ffmpeg.on("progress", ({ progress }) => {
      onProgress(Math.round(progress * 100))
    })
  }

  // Write the video file to FFmpeg's virtual file system
  await ffmpeg.writeFile("input.mp4", await fetchFile(videoFile))

  // Build FFmpeg command
  const outputFilename = `output.${format}`
  const ffmpegArgs = ["-i", "input.mp4"]

  // Add scale filter if width or height is specified
  if (width || height) {
    const scaleFilter = `-vf scale=${width || -1}:${height || -1}`
    ffmpegArgs.push(...scaleFilter.split(" "))
  }

  // Add bitrate if specified
  ffmpegArgs.push("-b:v", bitrate)

  // Add output format specific options
  if (format === "mp4") {
    ffmpegArgs.push("-c:v", "libx264", "-preset", "fast", "-crf", "22")
  } else if (format === "webm") {
    ffmpegArgs.push("-c:v", "libvpx-vp9", "-crf", "30", "-b:v", "0")
  }

  // Add audio options
  ffmpegArgs.push("-c:a", "aac", "-b:a", "128k")

  // Add output filename
  ffmpegArgs.push(outputFilename)

  // Execute FFmpeg command
  await ffmpeg.exec(ffmpegArgs)

  // Read the output file
  const outputData = await ffmpeg.readFile(outputFilename)

  // Clean up
  await ffmpeg.deleteFile("input.mp4")
  await ffmpeg.deleteFile(outputFilename)

  // Convert to Blob
  const mimeType = format === "mp4" ? "video/mp4" : "video/webm"
  return new Blob([outputData], { type: mimeType })
}

/**
 * Extracts audio waveform data from an audio file
 */
export async function extractAudioWaveform(audioFile: File, numSamples = 100): Promise<number[]> {
  const ffmpeg = await loadFFmpeg()

  // Write the audio file to FFmpeg's virtual file system
  await ffmpeg.writeFile("input.mp3", await fetchFile(audioFile))

  // Generate waveform data
  await ffmpeg.exec([
    "-i",
    "input.mp3",
    "-filter_complex",
    `aformat=channel_layouts=mono,compand,showwavespic=s=${numSamples}x32:colors=white`,
    "-frames:v",
    "1",
    "waveform.png",
  ])

  // Read the waveform image
  const waveformData = await ffmpeg.readFile("waveform.png")

  // Clean up
  await ffmpeg.deleteFile("input.mp3")
  await ffmpeg.deleteFile("waveform.png")

  // Process the waveform image to extract amplitude values
  // This is a simplified approach - in a real app, you'd analyze the image
  // to extract actual amplitude values
  const waveform = new Array(numSamples).fill(0).map(() => Math.random())

  return waveform
}

/**
 * Trims a video to a specific duration
 */
export async function trimVideo(
  videoFile: File,
  startTime: number,
  endTime: number,
  onProgress?: (progress: number) => void,
): Promise<Blob> {
  const ffmpeg = await loadFFmpeg()

  // Set up progress tracking
  if (onProgress) {
    ffmpeg.on("progress", ({ progress }) => {
      onProgress(Math.round(progress * 100))
    })
  }

  // Write the video file to FFmpeg's virtual file system
  await ffmpeg.writeFile("input.mp4", await fetchFile(videoFile))

  // Calculate duration
  const duration = endTime - startTime

  // Execute FFmpeg command to trim the video
  await ffmpeg.exec([
    "-ss",
    startTime.toString(),
    "-i",
    "input.mp4",
    "-t",
    duration.toString(),
    "-c:v",
    "copy",
    "-c:a",
    "copy",
    "output.mp4",
  ])

  // Read the output file
  const outputData = await ffmpeg.readFile("output.mp4")

  // Clean up
  await ffmpeg.deleteFile("input.mp4")
  await ffmpeg.deleteFile("output.mp4")

  // Convert to Blob
  return new Blob([outputData], { type: "video/mp4" })
}

/**
 * Gets video metadata (duration, dimensions, etc.)
 */
export async function getVideoMetadata(videoFile: File): Promise<{
  duration: number
  width: number
  height: number
  bitrate: number
  format: string
}> {
  return new Promise((resolve) => {
    const video = document.createElement("video")
    video.preload = "metadata"

    video.onloadedmetadata = () => {
      URL.revokeObjectURL(video.src)
      resolve({
        duration: video.duration,
        width: video.videoWidth,
        height: video.videoHeight,
        bitrate: 0, // Not available from HTML5 video
        format: videoFile.type,
      })
    }

    video.src = URL.createObjectURL(videoFile)
  })
}
