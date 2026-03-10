import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, FileText, CheckCircle, AlertTriangle, User, Calendar } from "lucide-react"
import { formatDateDisplay } from "@/lib/date-utils"

export interface PossessionDetails {
  physicalPossession: boolean
  possessionType: "full" | "partial" | "paper-only"
  currentOccupant?: string
  possessionDate?: string
  possessionRemarks?: string
}

interface PossessionStatusProps {
  possessionDetails: PossessionDetails
  variant?: "badge" | "alert" | "card"
  showDetails?: boolean
}

export function PossessionStatus({ possessionDetails, variant = "alert", showDetails = true }: PossessionStatusProps) {
  const { physicalPossession, possessionType } = possessionDetails

  const getPossessionLabel = () => {
    switch (possessionType) {
      case "full":
        return "Full Possession"
      case "partial":
        return "Partial Possession"
      case "paper-only":
        return "Paper Only"
      default:
        return physicalPossession ? "Physical Possession" : "Paper Only"
    }
  }

  const getPossessionColor = () => {
    switch (possessionType) {
      case "full":
        return "bg-green-100 text-green-800 border-green-200"
      case "partial":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "paper-only":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return physicalPossession
          ? "bg-green-100 text-green-800 border-green-200"
          : "bg-red-100 text-red-800 border-red-200"
    }
  }

  const getIcon = () => {
    switch (possessionType) {
      case "full":
        return <Home className="h-3 w-3 mr-1" />
      case "partial":
        return <AlertTriangle className="h-3 w-3 mr-1" />
      case "paper-only":
        return <FileText className="h-3 w-3 mr-1" />
      default:
        return physicalPossession ? <Home className="h-3 w-3 mr-1" /> : <FileText className="h-3 w-3 mr-1" />
    }
  }

  if (variant === "badge") {
    return (
      <Badge className={getPossessionColor()}>
        {getIcon()}
        {getPossessionLabel()}
      </Badge>
    )
  }

  if (variant === "alert") {
    return (
      <Alert variant={possessionType === "paper-only" ? "destructive" : "default"}>
        {possessionType === "full" ? (
          <CheckCircle className="h-4 w-4" />
        ) : possessionType === "partial" ? (
          <AlertTriangle className="h-4 w-4" />
        ) : (
          <FileText className="h-4 w-4" />
        )}
        <AlertDescription>
          <div className="font-medium mb-1">{getPossessionLabel()} Available</div>
          {showDetails && (
            <div className="text-sm space-y-1">
              {possessionType === "full" && <p>Buyer will get complete physical possession of the property.</p>}
              {possessionType === "partial" && (
                <p>Buyer will get partial physical possession. Some areas may be occupied.</p>
              )}
              {possessionType === "paper-only" && (
                <p>Only ownership documents will be transferred. Physical possession not available.</p>
              )}
              {possessionDetails.currentOccupant && (
                <p>
                  <span className="font-medium">Current Occupant:</span> {possessionDetails.currentOccupant}
                </p>
              )}
              {possessionDetails.possessionDate && (
                <p>
                  <span className="font-medium">Possession Date:</span>{" "}
                  {formatDateDisplay(possessionDetails.possessionDate)}
                </p>
              )}
            </div>
          )}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          {possessionType === "full" ? (
            <>
              <Home className="h-4 w-4 text-green-600" />
              Physical Possession
            </>
          ) : possessionType === "partial" ? (
            <>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              Partial Possession
            </>
          ) : (
            <>
              <FileText className="h-4 w-4 text-red-600" />
              Paper Only
            </>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="text-sm">
            {possessionType === "full" && (
              <p>Buyer will get complete physical possession of the property upon purchase.</p>
            )}
            {possessionType === "partial" && (
              <p>Buyer will get partial physical possession. Some areas may be occupied or restricted.</p>
            )}
            {possessionType === "paper-only" && (
              <p>Only ownership documents will be transferred. Physical possession is not available.</p>
            )}
          </div>
          {possessionDetails.currentOccupant && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{possessionDetails.currentOccupant}</span>
            </div>
          )}
          {possessionDetails.possessionDate && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                Available from: {formatDateDisplay(possessionDetails.possessionDate)}
              </span>
            </div>
          )}
          {possessionDetails.possessionRemarks && (
            <div className="text-sm text-muted-foreground">
              <span className="font-medium">Remarks:</span> {possessionDetails.possessionRemarks}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
