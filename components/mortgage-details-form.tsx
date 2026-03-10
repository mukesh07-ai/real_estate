"use client"
import { LockKeyhole, Unlock } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { MortgageDetails } from "@/components/mortgage-status"

interface MortgageDetailsFormProps {
  value: MortgageDetails
  onChange: (details: MortgageDetails) => void
  disabled?: boolean
}

export function MortgageDetailsForm({ value, onChange, disabled = false }: MortgageDetailsFormProps) {
  // Safety check for undefined value
  const safeValue = value || {
    isMortgaged: false,
    lenderName: "",
    mortgageAmount: 0,
    mortgageDate: "",
    mortgageDuration: 0,
    mortgageType: "bank" as const,
    remarks: "",
  }

  const handleChange = (field: keyof MortgageDetails, newValue: any) => {
    onChange({
      ...safeValue,
      [field]: newValue,
    })
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Mortgage/Bandhak Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <RadioGroup
          value={safeValue.isMortgaged ? "mortgaged" : "free"}
          onValueChange={(val) => handleChange("isMortgaged", val === "mortgaged")}
          disabled={disabled}
          className="flex flex-col space-y-1"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="free" id="free" />
            <Label htmlFor="free" className="flex items-center gap-1 cursor-pointer">
              <Unlock className="h-4 w-4 text-green-600" />
              <span>Free from Mortgage/Bandhak</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="mortgaged" id="mortgaged" />
            <Label htmlFor="mortgaged" className="flex items-center gap-1 cursor-pointer">
              <LockKeyhole className="h-4 w-4 text-destructive" />
              <span>Under Mortgage/Bandhak</span>
            </Label>
          </div>
        </RadioGroup>

        {safeValue.isMortgaged && (
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="lenderName">Lender Name</Label>
                <Input
                  id="lenderName"
                  placeholder="e.g., State Bank of India"
                  value={safeValue.lenderName || ""}
                  onChange={(e) => handleChange("lenderName", e.target.value)}
                  disabled={disabled}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mortgageType">Lender Type</Label>
                <Select
                  value={safeValue.mortgageType || "bank"}
                  onValueChange={(val) => handleChange("mortgageType", val)}
                  disabled={disabled}
                >
                  <SelectTrigger id="mortgageType">
                    <SelectValue placeholder="Select lender type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank">Bank</SelectItem>
                    <SelectItem value="cooperative">Cooperative Society</SelectItem>
                    <SelectItem value="private">Private Lender</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="mortgageAmount">Mortgage Amount (₹)</Label>
                <Input
                  id="mortgageAmount"
                  type="number"
                  placeholder="e.g., 1000000"
                  value={safeValue.mortgageAmount || ""}
                  onChange={(e) => handleChange("mortgageAmount", Number(e.target.value))}
                  disabled={disabled}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mortgageDate">Mortgage Date</Label>
                <Input
                  id="mortgageDate"
                  type="date"
                  value={safeValue.mortgageDate || ""}
                  onChange={(e) => handleChange("mortgageDate", e.target.value)}
                  disabled={disabled}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mortgageDuration">Mortgage Duration (Years)</Label>
              <Select
                value={safeValue.mortgageDuration?.toString() || ""}
                onValueChange={(val) => handleChange("mortgageDuration", Number(val))}
                disabled={disabled}
              >
                <SelectTrigger id="mortgageDuration">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 5, 7, 10, 15, 20, 25, 30].map((years) => (
                    <SelectItem key={years} value={years.toString()}>
                      {years} {years === 1 ? "year" : "years"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Additional Remarks</Label>
              <Textarea
                id="remarks"
                placeholder="Any additional information about the mortgage..."
                value={safeValue.remarks || ""}
                onChange={(e) => handleChange("remarks", e.target.value)}
                disabled={disabled}
                rows={3}
              />
              <p className="text-xs text-muted-foreground">
                Include any relevant details about the mortgage that potential buyers should know.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
