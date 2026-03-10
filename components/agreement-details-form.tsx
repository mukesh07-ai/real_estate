"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Info } from "lucide-react"
import { AgreementDocumentUpload, type AgreementDocument } from "@/components/agreement-document-upload"
import type { AgreementDetails } from "@/components/agreement-status"
import { DatePicker } from "@/components/ui/date-picker"
import { format } from "date-fns"

interface AgreementDetailsFormProps {
  value: AgreementDetails
  onChange: (details: AgreementDetails) => void
  disabled?: boolean
  agreementDocuments: AgreementDocument[]
  onAddAgreementDocuments: (files: File[]) => void
  onRemoveAgreementDocument: (id: string) => void
}

export function AgreementDetailsForm({
  value,
  onChange,
  disabled = false,
  agreementDocuments = [], // Default to empty array
  onAddAgreementDocuments,
  onRemoveAgreementDocument,
}: AgreementDetailsFormProps) {
  // Ensure value has default properties
  const safeValue = {
    hasAgreement: false,
    agreementType: undefined,
    agreementParty: undefined,
    agreementDate: undefined,
    agreementDuration: undefined,
    agreementAmount: undefined,
    agreementRemarks: undefined,
    ...value, // Override with actual values
  }

  // Ensure agreementDocuments is always an array
  const safeAgreementDocuments = Array.isArray(agreementDocuments) ? agreementDocuments : []

  const handleChange = (field: keyof AgreementDetails, newValue: any) => {
    if (!onChange) return

    try {
      onChange({
        ...safeValue,
        [field]: newValue,
      })
    } catch (error) {
      console.error("Error updating agreement details:", error)
    }
  }

  const handleAddDocuments = (files: File[]) => {
    if (!onAddAgreementDocuments || !Array.isArray(files)) return

    try {
      onAddAgreementDocuments(files)
    } catch (error) {
      console.error("Error adding agreement documents:", error)
    }
  }

  const handleRemoveDocument = (id: string) => {
    if (!onRemoveAgreementDocument || !id) return

    try {
      onRemoveAgreementDocument(id)
    } catch (error) {
      console.error("Error removing agreement document:", error)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Agreement Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <Label className="text-sm font-medium">Is this property under any agreement?</Label>
          <RadioGroup
            value={safeValue.hasAgreement ? "yes" : "no"}
            onValueChange={(newValue) => handleChange("hasAgreement", newValue === "yes")}
            disabled={disabled}
            className="flex gap-6"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="agreement-no" />
              <Label htmlFor="agreement-no" className="text-sm">
                No, Agreement Free
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="agreement-yes" />
              <Label htmlFor="agreement-yes" className="text-sm">
                Yes, Under Agreement
              </Label>
            </div>
          </RadioGroup>
        </div>

        {safeValue.hasAgreement && (
          <div className="space-y-4 pt-2 border-t">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="agreement-type" className="text-sm">
                  Agreement Type <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={safeValue.agreementType || ""}
                  onValueChange={(newValue) => handleChange("agreementType", newValue)}
                  disabled={disabled}
                >
                  <SelectTrigger id="agreement-type">
                    <SelectValue placeholder="Select agreement type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sale">Sale Agreement</SelectItem>
                    <SelectItem value="lease">Lease Agreement</SelectItem>
                    <SelectItem value="partnership">Partnership Agreement</SelectItem>
                    <SelectItem value="development">Development Agreement</SelectItem>
                    <SelectItem value="other">Other Agreement</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="agreement-party" className="text-sm">
                  Agreement Party <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="agreement-party"
                  placeholder="Name of the other party"
                  value={safeValue.agreementParty || ""}
                  onChange={(e) => handleChange("agreementParty", e.target.value)}
                  disabled={disabled}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="agreement-date" className="text-sm">
                  Agreement Date <span className="text-red-500">*</span>
                </Label>
                <DatePicker
                  id="agreement-date"
                  value={safeValue.agreementDate}
                  onChange={(date) => handleChange("agreementDate", date ? format(date, "yyyy-MM-dd") : "")}
                  disabled={disabled}
                  placeholder="Select agreement date"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="agreement-amount" className="text-sm">
                  Agreement Amount (₹)
                </Label>
                <Input
                  id="agreement-amount"
                  type="number"
                  placeholder="e.g., 500000"
                  value={safeValue.agreementAmount || ""}
                  onChange={(e) => handleChange("agreementAmount", Number(e.target.value) || 0)}
                  disabled={disabled}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="agreement-duration" className="text-sm">
                Duration (months)
              </Label>
              <Input
                id="agreement-duration"
                type="number"
                placeholder="e.g., 12"
                value={safeValue.agreementDuration || ""}
                onChange={(e) => handleChange("agreementDuration", Number(e.target.value) || 0)}
                disabled={disabled}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="agreement-remarks" className="text-sm">
                Additional Remarks
              </Label>
              <Textarea
                id="agreement-remarks"
                placeholder="Any additional details about the agreement..."
                value={safeValue.agreementRemarks || ""}
                onChange={(e) => handleChange("agreementRemarks", e.target.value)}
                disabled={disabled}
                rows={3}
              />
            </div>

            {/* Agreement Document Upload Section */}
            <div className="pt-4 border-t">
              <AgreementDocumentUpload
                documents={safeAgreementDocuments}
                onAddDocuments={handleAddDocuments}
                onRemoveDocument={handleRemoveDocument}
                disabled={disabled}
                required={true}
              />
            </div>
          </div>
        )}

        <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-md">
          <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-blue-800">
            <p className="font-medium mb-1">Agreement Information</p>
            <p>
              Declare if your property is under any legal agreement such as sale agreement, lease, partnership, or
              development agreement.{" "}
              {safeValue.hasAgreement && <strong>Agreement document upload is mandatory for verification.</strong>}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
