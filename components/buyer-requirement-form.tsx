"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Send, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useSession } from "next-auth/react"
import {
  PROPERTY_TYPES,
  AREA_UNITS,
  TIME_TO_CLOSE_OPTIONS,
  getSubTypesByPropertyType,
  VALIDATION_RULES,
  BUYER_REQUIREMENTS_ENDPOINTS,
  BUYER_REQUIREMENTS_ROUTES,
} from "@/lib/buyer-requirements-config"

interface BuyerRequirementFormData {
  description: string
  priceMin: string
  priceMax: string
  city: string
  locality: string
  propertyType: string
  subType: string
  areaMin: string
  areaMax: string
  areaUnit: string
  timeToClose: string
  contactName: string
  contactPhone: string
  contactEmail: string
}

export function BuyerRequirementForm() {
  const { data: session } = useSession()
  const user = session?.user
  const backendToken = (session as any)?.token || ''
  const router = useRouter()
  const { toast } = useToast()
  
  const [formData, setFormData] = useState<BuyerRequirementFormData>({
    description: "",
    priceMin: "",
    priceMax: "",
    city: "",
    locality: "",
    propertyType: "",
    subType: "",
    areaMin: "",
    areaMax: "",
    areaUnit: "sqft",
    timeToClose: "",
    contactName: user?.name || "",
    contactPhone: "",
    contactEmail: user?.email || "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Update contact info when user session loads
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        contactName: user.name || prev.contactName,
        contactEmail: user.email || prev.contactEmail,
      }))
    }
  }, [user])

  const getSubTypes = () => {
    return getSubTypesByPropertyType(formData.propertyType)
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.description.trim()) {
      newErrors.description = "Please describe what you're looking for"
    } else if (formData.description.trim().length < 20) {
      newErrors.description = "Please provide more details (at least 20 characters)"
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required"
    }

    if (!formData.propertyType) {
      newErrors.propertyType = "Please select property type"
    }

    if (!formData.contactName.trim()) {
      newErrors.contactName = "Contact name is required"
    }

    if (!formData.contactPhone.trim()) {
      newErrors.contactPhone = "Contact phone is required"
    } else if (!VALIDATION_RULES.phone.pattern.test(formData.contactPhone.replace(/[^0-9]/g, ""))) {
      newErrors.contactPhone = VALIDATION_RULES.phone.message
    }

    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = "Contact email is required"
    } else if (!VALIDATION_RULES.email.pattern.test(formData.contactEmail)) {
      newErrors.contactEmail = VALIDATION_RULES.email.message
    }

    if (formData.priceMin && formData.priceMax) {
      const min = parseFloat(formData.priceMin)
      const max = parseFloat(formData.priceMax)
      if (min > max) {
        newErrors.priceMin = "Minimum price cannot be greater than maximum"
      }
    }

    if (formData.areaMin && formData.areaMax) {
      const min = parseFloat(formData.areaMin)
      const max = parseFloat(formData.areaMax)
      if (min > max) {
        newErrors.areaMin = "Minimum area cannot be greater than maximum"
      }
    }

    if (formData.description.trim().length < VALIDATION_RULES.description.minLength) {
      newErrors.description = `Please provide more details (at least ${VALIDATION_RULES.description.minLength} characters)`
    } else if (formData.description.trim().length > VALIDATION_RULES.description.maxLength) {
      newErrors.description = `Description too long (max ${VALIDATION_RULES.description.maxLength} characters)`
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      
      const payload = {
        buyer_id: user?.id,
        description: formData.description.trim(),
        price_min: formData.priceMin ? parseInt(formData.priceMin) : null,
        price_max: formData.priceMax ? parseInt(formData.priceMax) : null,
        city: formData.city.trim(),
        locality: formData.locality.trim() || null,
        property_type: formData.propertyType,
        sub_type: formData.subType || null,
        area_min: formData.areaMin ? parseInt(formData.areaMin) : null,
        area_max: formData.areaMax ? parseInt(formData.areaMax) : null,
        area_unit: formData.areaUnit,
        time_to_close: formData.timeToClose || null,
        contact_info: {
          name: formData.contactName.trim(),
          phone: formData.contactPhone.trim(),
          email: formData.contactEmail.trim(),
        },
      }

      const response = await fetch(`${backendUrl}${BUYER_REQUIREMENTS_ENDPOINTS.create}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${backendToken}`,
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.detail || "Failed to submit requirement")
      }

      const result = await response.json()

      toast({
        title: "Success!",
        description: "Your requirement has been submitted for verification. You'll be notified once it's approved.",
      })

      // Redirect to my requirements page

      router.push("/buyer-requirements/my-requirements")

    } catch (error) {
      console.error("Error submitting requirement:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to submit requirement. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof BuyerRequirementFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">
          What are you looking for? <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Describe your property requirement in detail... e.g., 'Looking for a 3 BHK flat in good locality with parking, near schools and markets. Budget flexible for right property.'"
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          rows={6}
          className={errors.description ? "border-destructive" : ""}
        />
        {errors.description && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <AlertCircle className="h-4 w-4" />
            {errors.description}
          </p>
        )}
        <p className="text-xs text-muted-foreground">
          Be specific about what you're looking for to get better matches
        </p>
      </div>

      {/* Property Type */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="propertyType">
            Property Type <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.propertyType}
            onValueChange={(value) => {
              handleInputChange("propertyType", value)
              // Reset subType when property type changes
              handleInputChange("subType", "")
            }}
          >
            <SelectTrigger className={errors.propertyType ? "border-destructive" : ""}>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {PROPERTY_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.propertyType && (
            <p className="text-sm text-destructive">{errors.propertyType}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="subType">Property Category</Label>
          <Select
            value={formData.subType}
            onValueChange={(value) => handleInputChange("subType", value)}
            disabled={!formData.propertyType || getSubTypes().length === 0}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {getSubTypes().map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <Label>Budget Range (₹)</Label>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Input
              type="number"
              placeholder="Minimum price"
              value={formData.priceMin}
              onChange={(e) => handleInputChange("priceMin", e.target.value)}
              className={errors.priceMin ? "border-destructive" : ""}
            />
            {errors.priceMin && (
              <p className="text-sm text-destructive">{errors.priceMin}</p>
            )}
          </div>
          <div className="space-y-2">
            <Input
              type="number"
              placeholder="Maximum price"
              value={formData.priceMax}
              onChange={(e) => handleInputChange("priceMax", e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Area Range */}
      <div className="space-y-2">
        <Label>Area Range</Label>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <Input
              type="number"
              placeholder="Min area"
              value={formData.areaMin}
              onChange={(e) => handleInputChange("areaMin", e.target.value)}
              className={errors.areaMin ? "border-destructive" : ""}
            />
            {errors.areaMin && (
              <p className="text-sm text-destructive mt-1">{errors.areaMin}</p>
            )}
          </div>
          <div>
            <Input
              type="number"
              placeholder="Max area"
              value={formData.areaMax}
              onChange={(e) => handleInputChange("areaMax", e.target.value)}
            />
          </div>
          <div>
            <Select
              value={formData.areaUnit}
              onValueChange={(value) => handleInputChange("areaUnit", value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AREA_UNITS.map((unit) => (
                  <SelectItem key={unit.value} value={unit.value}>
                    {unit.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">
            City <span className="text-destructive">*</span>
          </Label>
          <Input
            id="city"
            placeholder="Enter city"
            value={formData.city}
            onChange={(e) => handleInputChange("city", e.target.value)}
            className={errors.city ? "border-destructive" : ""}
          />
          {errors.city && (
            <p className="text-sm text-destructive">{errors.city}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="locality">Locality/Area (Optional)</Label>
          <Input
            id="locality"
            placeholder="Enter locality or area"
            value={formData.locality}
            onChange={(e) => handleInputChange("locality", e.target.value)}
          />
        </div>
      </div>

      {/* Time to Close */}
      <div className="space-y-2">
        <Label htmlFor="timeToClose">When do you want to close the deal?</Label>
        <Select
          value={formData.timeToClose}
          onValueChange={(value) => handleInputChange("timeToClose", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select timeframe" />
          </SelectTrigger>
          <SelectContent>
            {TIME_TO_CLOSE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Contact Information */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-semibold">Your Contact Information</h3>
            <span className="text-xs text-muted-foreground">(Will be kept private)</span>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactName">
              Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="contactName"
              placeholder="Your name"
              value={formData.contactName}
              onChange={(e) => handleInputChange("contactName", e.target.value)}
              className={errors.contactName ? "border-destructive" : ""}
            />
            {errors.contactName && (
              <p className="text-sm text-destructive">{errors.contactName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactPhone">
              Phone <span className="text-destructive">*</span>
            </Label>
            <Input
              id="contactPhone"
              type="tel"
              placeholder="Your phone number"
              value={formData.contactPhone}
              onChange={(e) => handleInputChange("contactPhone", e.target.value)}
              className={errors.contactPhone ? "border-destructive" : ""}
            />
            {errors.contactPhone && (
              <p className="text-sm text-destructive">{errors.contactPhone}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactEmail">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="contactEmail"
              type="email"
              placeholder="Your email"
              value={formData.contactEmail}
              onChange={(e) => handleInputChange("contactEmail", e.target.value)}
              className={errors.contactEmail ? "border-destructive" : ""}
            />
            {errors.contactEmail && (
              <p className="text-sm text-destructive">{errors.contactEmail}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Info Alert */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Your requirement will be reviewed by our admin team before being published. You'll receive an email notification once it's approved.
        </AlertDescription>
      </Alert>

      {/* Submit Button */}
      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Submit Requirement
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
