import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function ContentGuidelines() {
  return (
    <Alert className="bg-muted/50 border-muted">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Content Guidelines</AlertTitle>
      <AlertDescription>
        <p className="mb-2">To maintain platform integrity, please follow these guidelines when uploading media:</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li>No text overlays or watermarks on images or videos</li>
          <li>No contact information (phone numbers, emails, etc.) in media</li>
          <li>No personally identifiable information in filenames</li>
          <li>Videos must be 30 seconds or less</li>
          <li>Maximum 3 images and 1 video per property</li>
        </ul>
      </AlertDescription>
    </Alert>
  )
}
