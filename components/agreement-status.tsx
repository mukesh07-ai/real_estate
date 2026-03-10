import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, CheckCircle, AlertTriangle, Calendar, Users } from "lucide-react"
import { formatDateDisplay } from "@/lib/date-utils"

export interface AgreementDetails {
  hasAgreement: boolean
  agreementType?: "sale" | "lease" | "partnership" | "development" | "other"
  agreementParty?: string
  agreementDate?: string
  agreementDuration?: number // in months
  agreementAmount?: number
  agreementRemarks?: string
  agreementDocuments?: Array<{
    id: string
    name: string
    url: string
    type: string
  }>
}

interface AgreementStatusProps {
  agreementDetails?: AgreementDetails
  variant?: "badge" | "alert" | "card"
  showDetails?: boolean
}

export function AgreementStatus({ agreementDetails, variant = "alert", showDetails = true }: AgreementStatusProps) {
  // Handle undefined agreementDetails by providing a default
  const details = agreementDetails || { hasAgreement: false }
  const { hasAgreement } = details

  if (variant === "badge") {
    return (
      <Badge
        variant={hasAgreement ? "destructive" : "secondary"}
        className={
          hasAgreement
            ? "bg-orange-100 text-orange-800 border-orange-200"
            : "bg-green-100 text-green-800 border-green-200"
        }
      >
        {hasAgreement ? (
          <>
            <FileText className="h-3 w-3 mr-1" />
            Under Agreement
          </>
        ) : (
          <>
            <CheckCircle className="h-3 w-3 mr-1" />
            Agreement Free
          </>
        )}
      </Badge>
    )
  }

  if (variant === "alert") {
    return (
      <Alert variant={hasAgreement ? "destructive" : "default"}>
        {hasAgreement ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
        <AlertDescription>
          <div className="font-medium mb-1">
            {hasAgreement ? "Property Under Agreement" : "Agreement Free Property"}
          </div>
          {hasAgreement && showDetails && details.agreementType && (
            <div className="text-sm space-y-1">
              <p>
                <span className="font-medium">Type:</span>{" "}
                {details.agreementType === "sale"
                  ? "Sale Agreement"
                  : details.agreementType === "lease"
                    ? "Lease Agreement"
                    : details.agreementType === "partnership"
                      ? "Partnership Agreement"
                      : details.agreementType === "development"
                        ? "Development Agreement"
                        : "Other Agreement"}
              </p>
              {details.agreementParty && (
                <p>
                  <span className="font-medium">Party:</span> {details.agreementParty}
                </p>
              )}
              {details.agreementDate && (
                <p>
                  <span className="font-medium">Date:</span> {formatDateDisplay(details.agreementDate)}
                </p>
              )}
              {details.agreementAmount && (
                <p>
                  <span className="font-medium">Amount:</span> ₹{details.agreementAmount.toLocaleString()}
                </p>
              )}
            </div>
          )}
          {!hasAgreement && (
            <p className="text-sm">
              This property is free from any agreements and can be transferred without complications.
            </p>
          )}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          {hasAgreement ? (
            <>
              <FileText className="h-4 w-4 text-orange-600" />
              Agreement Status
            </>
          ) : (
            <>
              <CheckCircle className="h-4 w-4 text-green-600" />
              Agreement Free
            </>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        {hasAgreement ? (
          <div className="space-y-3">
            {details.agreementType && (
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {details.agreementType === "sale"
                    ? "Sale Agreement"
                    : details.agreementType === "lease"
                      ? "Lease Agreement"
                      : details.agreementType === "partnership"
                        ? "Partnership Agreement"
                        : details.agreementType === "development"
                          ? "Development Agreement"
                          : "Other Agreement"}
                </span>
              </div>
            )}
            {details.agreementParty && (
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{details.agreementParty}</span>
              </div>
            )}
            {details.agreementDate && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{formatDateDisplay(details.agreementDate)}</span>
              </div>
            )}
            {details.agreementAmount && (
              <div className="text-sm">
                <span className="font-medium">Amount:</span> ₹{details.agreementAmount.toLocaleString()}
              </div>
            )}
            {details.agreementRemarks && (
              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Remarks:</span> {details.agreementRemarks}
              </div>
            )}
            {details.agreementDocuments && details.agreementDocuments.length > 0 && (
              <div className="pt-3 border-t">
                <h4 className="text-sm font-medium mb-2">Agreement Documents</h4>
                <div className="space-y-2">
                  {details.agreementDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center gap-2 text-sm">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="truncate">{doc.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        PDF
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            This property is free from any agreements and can be transferred without complications.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
