export async function uploadMedia(file: File, folder = "properties") {
  try {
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

    return {
      url: result.url,
      success: true,
    }
  } catch (error) {
    console.error("Error uploading file:", error)
    return {
      url: "",
      success: false,
      error: "Failed to upload file",
    }
  }
}
