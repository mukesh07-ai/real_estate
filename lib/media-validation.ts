// Enhanced patterns for detecting contact information
// Pattern specifically for Indian phone numbers: +91 followed by 10 digits
const PHONE_PATTERN = /(\+91\s?)?[6-9]\d{9}/
// More comprehensive phone patterns
const PHONE_PATTERNS = [
  /(\+91\s?)?[6-9]\d{9}/, // Indian mobile numbers
  /(\+91\s?)?[2-9]\d{9}/, // Indian landline numbers
  /\b\d{10}\b/, // Any 10-digit number
  /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/, // US/International format
  /\b\d{4}[-.\s]?\d{3}[-.\s]?\d{3}\b/, // Alternative format
]
const EMAIL_PATTERN = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/

// Function to detect text in an image using canvas and simple analysis
// Accept threshold as parameter for flexibility
export async function detectTextInImage(file: File, customThreshold?: number): Promise<{ hasText: boolean; reason?: string }> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      // Create canvas and draw image
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d", { willReadFrequently: true })

      if (!ctx) {
        resolve({ hasText: false })
        return
      }

      // Resize for performance (smaller is faster to process)
      const MAX_SIZE = 400
      let width = img.width
      let height = img.height

      if (width > height && width > MAX_SIZE) {
        height = Math.round((height * MAX_SIZE) / width)
        width = MAX_SIZE
      } else if (height > MAX_SIZE) {
        width = Math.round((width * MAX_SIZE) / height)
        height = MAX_SIZE
      }

      canvas.width = width
      canvas.height = height
      ctx.drawImage(img, 0, 0, width, height)

      // Get image data
      const imageData = ctx.getImageData(0, 0, width, height)
      const data = imageData.data

      // Simple edge detection to find potential text
      // This is a simplified approach - real OCR would be more accurate
      let edgeCount = 0
      const threshold = 30 // Sensitivity for edge detection

      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const idx = (y * width + x) * 4
          const idxUp = ((y - 1) * width + x) * 4
          const idxDown = ((y + 1) * width + x) * 4
          const idxLeft = (y * width + (x - 1)) * 4
          const idxRight = (y * width + (x + 1)) * 4

          // Calculate differences with neighboring pixels
          const diffUp =
            Math.abs(data[idx] - data[idxUp]) +
            Math.abs(data[idx + 1] - data[idxUp + 1]) +
            Math.abs(data[idx + 2] - data[idxUp + 2])

          const diffDown =
            Math.abs(data[idx] - data[idxDown]) +
            Math.abs(data[idx + 1] - data[idxDown + 1]) +
            Math.abs(data[idx + 2] - data[idxDown + 2])

          const diffLeft =
            Math.abs(data[idx] - data[idxLeft]) +
            Math.abs(data[idx + 1] - data[idxLeft + 1]) +
            Math.abs(data[idx + 2] - data[idxLeft + 2])

          const diffRight =
            Math.abs(data[idx] - data[idxRight]) +
            Math.abs(data[idx + 1] - data[idxRight + 1]) +
            Math.abs(data[idx + 2] - data[idxRight + 2])

          // If any difference is above threshold, count as edge
          if (diffUp > threshold || diffDown > threshold || diffLeft > threshold || diffRight > threshold) {
            edgeCount++
          }
        }
      }

      // Calculate edge density (percentage of pixels that are edges)
      const edgeDensity = edgeCount / (width * height)

      // Text typically has a higher edge density than natural images
      // This threshold can be adjusted based on testing
      const textThreshold = typeof customThreshold === 'number' ? customThreshold : 0.1
      const hasText = edgeDensity > textThreshold

      if (hasText) {
        resolve({
          hasText: true,
          reason: "Image appears to contain text or contact information",
        })
      } else {
        resolve({ hasText: false })
      }
    }

    img.onerror = () => {
      resolve({ hasText: false })
    }

    img.src = URL.createObjectURL(file)
  })
}

// Function to check filename for potential contact info
export function checkFilenameForContactInfo(filename: string): { hasContactInfo: boolean; reason?: string } {
  // Remove extension and check for patterns
  const nameWithoutExt = filename.substring(0, filename.lastIndexOf("."))

  // Check for phone numbers using enhanced patterns
  for (const pattern of PHONE_PATTERNS) {
    if (pattern.test(nameWithoutExt)) {
      return {
        hasContactInfo: true,
        reason: "Filename appears to contain a phone number",
      }
    }
  }

  if (EMAIL_PATTERN.test(nameWithoutExt)) {
    return {
      hasContactInfo: true,
      reason: "Filename appears to contain an email address",
    }
  }

  return { hasContactInfo: false }
}

// Main function to check media for prohibited content
export async function validateMediaContent(file: File): Promise<{ isValid: boolean; reason?: string }> {
  // Text detection temporarily disabled due to high false positives.
  // Always allow image upload. To re-enable, restore filename/text checks.
  return { isValid: true }
}
