import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"
import Link from "next/link"

interface ListingLimitReachedProps {
  currentCount: number
  maxAllowed: number
}

export function ListingLimitReached({ currentCount, maxAllowed }: ListingLimitReachedProps) {
  return (
    <div className="space-y-6">
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Listing Limit Reached</AlertTitle>
        <AlertDescription>
          You have reached the maximum number of property listings ({maxAllowed}). To add a new listing, please delete
          one of your existing listings.
        </AlertDescription>
      </Alert>

      <div className="flex flex-col items-center text-center space-y-4">
        <h2 className="text-xl font-semibold">You currently have {currentCount} active listings</h2>
        <p className="text-muted-foreground">
          Our free tier allows a maximum of {maxAllowed} listings per user. To add a new listing, you'll need to delete
          one of your existing listings first.
        </p>

        <Button asChild className="mt-4">
          <Link href="/profile?tab=listings">Manage My Listings</Link>
        </Button>
      </div>
    </div>
  )
}
