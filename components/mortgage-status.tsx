import { LockKeyhole, Unlock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDateDisplay } from "@/lib/date-utils"

export interface MortgageDetails {
  isMortgaged: boolean
  lenderName?: string
  mortgageAmount?: number
  mortgageDate?: string
  mortgageDuration?: number // in years
  mortgageType?: "bank" | "private" | "cooperative" | "other"
  remarks?: string
}

interface MortgageStatusProps {
  mortgageDetails: MortgageDetails
  showDetails?: boolean
  variant?: "badge" | "alert" | "card"
}

export function MortgageStatus({ mortgageDetails, showDetails = true, variant = "alert" }: MortgageStatusProps) {
  const { isMortgaged, lenderName, mortgageAmount, mortgageDate, mortgageDuration, mortgageType, remarks } =
    mortgageDetails

  if (variant === "badge") {
    return (
      <Badge variant={isMortgaged ? "destructive" : undefined} className="gap-1">
        {isMortgaged ? (
          <>
            <LockKeyhole className="h-3 w-3" />
            <span>Bandhak/Mortgaged</span>
          </>
        ) : (
          <>
            <Unlock className="h-3 w-3" />
            <span>Free from Mortgage</span>
          </>
        )}
      </Badge>
    )
  }

  if (variant === "alert") {
    if (!isMortgaged) {
      return (
        <Alert variant="outline" className="border-green-200 bg-green-50 dark:bg-green-950/20">
          <Unlock className="h-4 w-4 text-green-600 dark:text-green-400" />
          <AlertTitle className="text-green-600 dark:text-green-400">Free from Mortgage</AlertTitle>
          <AlertDescription className="text-green-600/80 dark:text-green-400/80">
            This property is free from any mortgage or bandhak.
          </AlertDescription>
        </Alert>
      )
    }

    return (
      <Alert variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20">
        <LockKeyhole className="h-4 w-4" />
        <AlertTitle>Property under Bandhak/Mortgage</AlertTitle>
        <AlertDescription>
          {showDetails && lenderName ? (
            <div className="mt-2 space-y-1 text-sm">
              <p>
                <span className="font-medium">Lender:</span> {lenderName}
              </p>
              {mortgageAmount && (
                <p>
                  <span className="font-medium">Amount:</span> ₹{mortgageAmount.toLocaleString()}
                </p>
              )}
              {mortgageDate && (
                <p>
                  <span className="font-medium">Date:</span> {formatDateDisplay(mortgageDate)}
                </p>
              )}
              {mortgageDuration && (
                <p>
                  <span className="font-medium">Duration:</span> {mortgageDuration} years
                </p>
              )}
              {remarks && <p className="italic">{remarks}</p>}
            </div>
          ) : (
            "This property is currently under mortgage (bandhak). Contact the owner for more details."
          )}
        </AlertDescription>
      </Alert>
    )
  }

  // Card variant
  return (
    <Card className={isMortgaged ? "border-destructive/50" : "border-green-200"}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          {isMortgaged ? (
            <>
              <LockKeyhole className="h-4 w-4 text-destructive" />
              <span>Property under Bandhak/Mortgage</span>
            </>
          ) : (
            <>
              <Unlock className="h-4 w-4 text-green-600" />
              <span>Free from Mortgage</span>
            </>
          )}
        </CardTitle>
        {isMortgaged && (
          <CardDescription>This property is currently mortgaged to a financial institution</CardDescription>
        )}
      </CardHeader>
      {isMortgaged && showDetails && (
        <CardContent>
          <div className="space-y-2 text-sm">
            {lenderName && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lender:</span>
                <span className="font-medium">{lenderName}</span>
              </div>
            )}
            {mortgageAmount && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount:</span>
                <span className="font-medium">₹{mortgageAmount.toLocaleString()}</span>
              </div>
            )}
            {mortgageDate && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-medium">{formatDateDisplay(mortgageDate)}</span>
              </div>
            )}
            {mortgageDuration && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration:</span>
                <span className="font-medium">{mortgageDuration} years</span>
              </div>
            )}
            {mortgageType && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type:</span>
                <span className="font-medium capitalize">{mortgageType}</span>
              </div>
            )}
            {remarks && (
              <div className="pt-2 border-t">
                <p className="text-muted-foreground text-xs mb-1">Remarks:</p>
                <p className="italic">{remarks}</p>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  )
}
