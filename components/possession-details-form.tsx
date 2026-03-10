"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Info } from "lucide-react"
import type { PossessionDetails } from "@/components/possession-status"

interface PossessionDetailsFormProps {
  value: PossessionDetails
  onChange: (details: PossessionDetails) => void
  disabled?: boolean
}

export function PossessionDetailsForm({ value, onChange, disabled }: PossessionDetailsFormProps) {
  const handleChange = (field: keyof PossessionDetails, newValue: any) => {
    onChange({
      ...value,
      [field]: newValue,
    })
  }

  const handlePossessionTypeChange = (newValue: string) => {
    const possessionType = newValue as "full" | "partial" | "paper-only"
    onChange({
      ...value,
      possessionType,
      physicalPossession: possessionType !== "paper-only",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Home className="h-4 w-4" />
          Physical Possession
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <Label className="text-sm font-medium">What type of possession is available?</Label>
          <RadioGroup
            value={value.possessionType || "full"}
            onValueChange={handlePossessionTypeChange}
            disabled={disabled}
            className="space-y-3"
          >
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="full" id="possession-full" className="cursor-pointer" />
              <Label htmlFor="possession-full" className="text-sm cursor-pointer flex-1">
                Full Physical Possession Available
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="partial" id="possession-partial" className="cursor-pointer" />
              <Label htmlFor="possession-partial" className="text-sm cursor-pointer flex-1">
                Partial Physical Possession
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="paper-only" id="possession-paper" className="cursor-pointer" />
              <Label htmlFor="possession-paper" className="text-sm cursor-pointer flex-1">
                Paper Only (No Physical Possession)
              </Label>
            </div>
          </RadioGroup>
        </div>

        {(value.possessionType === "partial" || value.possessionType === "paper-only") && (
          <div className="space-y-4 pt-4 border-t">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="current-occupant" className="text-sm">
                  Current Occupant
                </Label>
                <Input
                  id="current-occupant"
                  placeholder="Who currently occupies the property?"
                  value={value.currentOccupant || ""}
                  onChange={(e) => handleChange("currentOccupant", e.target.value)}
                  disabled={disabled}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="possession-date" className="text-sm">
                  {value.possessionType === "partial" ? "Full Possession Date" : "Expected Possession Date"}
                </Label>
                <Input
                  id="possession-date"
                  type="date"
                  value={value.possessionDate || ""}
                  onChange={(e) => handleChange("possessionDate", e.target.value)}
                  disabled={disabled}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="possession-remarks" className="text-sm">
                Possession Details
              </Label>
              <Textarea
                id="possession-remarks"
                placeholder="Explain the possession situation in detail..."
                value={value.possessionRemarks || ""}
                onChange={(e) => handleChange("possessionRemarks", e.target.value)}
                disabled={disabled}
                rows={3}
              />
            </div>
          </div>
        )}

        <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-md">
          <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-blue-800">
            <p className="font-medium mb-1">Possession Information</p>
            <p>
              Clearly specify what type of possession the buyer will receive. Full possession means complete access to
              the property. Partial means some areas may be occupied. Paper only means only ownership documents are
              transferred.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
