import { v4 as uuidv4 } from "uuid"

export async function uploadToBlob(file: File, folder: string): Promise<string> {
  try {
    if (!file || file.size === 0) {
      throw new Error("No file provided")
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', folder)

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`)
    }

    const result = await response.json()
    return result.url
  } catch (error) {
    console.error("Error uploading to blob storage:", error)
    throw new Error("Failed to upload file")
  }
} 