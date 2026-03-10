"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, MapPin, Check, X } from "lucide-react"
import { searchPinCodeByCity, getLocationByPinCode, debounce, type PinCodeData } from "@/lib/pincode-api"

// List of Indian states
const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
]

export interface LocationData {
  villageCity: string
  tehsil: string
  district: string
  state: string
  pinCode: string
  country: string
}

interface LocationInputProps {
  value: LocationData
  onChange: (location: LocationData) => void
  disabled?: boolean
}

export function LocationInput({ value, onChange, disabled = false }: LocationInputProps) {
  // Memoize initial location to prevent unnecessary re-renders
  const initialLocation = useMemo(() => {
    return (
      value || {
        villageCity: "",
        tehsil: "",
        district: "",
        state: "",
        pinCode: "",
        country: "India",
      }
    )
  }, []) // Only run once on mount

  const [location, setLocation] = useState<LocationData>(initialLocation)
  const [pinCodeSuggestions, setPinCodeSuggestions] = useState<PinCodeData[]>([])
  const [isLoadingPinCodes, setIsLoadingPinCodes] = useState(false)
  const [showPinCodeSuggestions, setShowPinCodeSuggestions] = useState(false)
  const [pinCodeError, setPinCodeError] = useState("")
  const [isValidatingPinCode, setIsValidatingPinCode] = useState(false)
  const [pinCodeValidation, setPinCodeValidation] = useState<{
    isValid: boolean
    message: string
  } | null>(null)

  // Only call onChange when location actually changes
  const handleLocationChange = useCallback(
    (newLocation: LocationData) => {
      setLocation(newLocation)

      // Only call onChange if the location actually changed
      if (onChange && typeof onChange === "function") {
        onChange(newLocation)
      }
    },
    [onChange],
  )

  // Update location when value prop changes (but prevent infinite loops)
  useEffect(() => {
    if (value && JSON.stringify(value) !== JSON.stringify(location)) {
      setLocation(value)
    }
  }, [value]) // Remove location from dependencies to prevent infinite loop

  const handleChange = useCallback(
    (field: keyof LocationData, newValue: string) => {
      const updatedLocation = {
        ...location,
        [field]: newValue,
      }

      setLocation(updatedLocation)

      // Clear PIN code validation when location fields change
      if (field !== "pinCode") {
        setPinCodeValidation(null)
      }

      // Call onChange with updated location
      if (onChange && typeof onChange === "function") {
        onChange(updatedLocation)
      }
    },
    [location, onChange],
  )

  // Debounced function to search PIN codes
  const debouncedSearchPinCodes = useCallback(
    debounce(async (cityName: string) => {
      if (!cityName || cityName.trim().length < 3) {
        setPinCodeSuggestions([])
        setShowPinCodeSuggestions(false)
        return
      }

      setIsLoadingPinCodes(true)
      setPinCodeError("")

      try {
        const suggestions = await searchPinCodeByCity(cityName)
        setPinCodeSuggestions(suggestions || [])
        setShowPinCodeSuggestions((suggestions || []).length > 0)

        if (!suggestions || suggestions.length === 0) {
          setPinCodeError("No PIN codes found for this location")
        }
      } catch (error) {
        setPinCodeError("Failed to fetch PIN codes. Please enter manually.")
        setPinCodeSuggestions([])
        setShowPinCodeSuggestions(false)
      } finally {
        setIsLoadingPinCodes(false)
      }
    }, 800),
    [],
  )

  // Search PIN codes when village/city changes
  useEffect(() => {
    if (location?.villageCity && location.villageCity.trim().length >= 3) {
      debouncedSearchPinCodes(location.villageCity)
    } else {
      setPinCodeSuggestions([])
      setShowPinCodeSuggestions(false)
      setPinCodeError("")
    }
  }, [location?.villageCity, debouncedSearchPinCodes])

  // Validate PIN code when it changes
  const validatePinCode = useCallback(
    debounce(async (pinCode: string) => {
      if (!pinCode || !/^\d{6}$/.test(pinCode)) {
        setPinCodeValidation(null)
        return
      }

      setIsValidatingPinCode(true)

      try {
        const locationData = await getLocationByPinCode(pinCode)

        if (locationData) {
          setPinCodeValidation({
            isValid: true,
            message: `Valid PIN code for ${locationData.district || "Unknown"}, ${locationData.state || "Unknown"}`,
          })

          // Auto-fill all location fields if they're empty
          const updatedLocation = { ...location }
          let hasChanges = false

          if (!location.villageCity && locationData.city) {
            updatedLocation.villageCity = locationData.city
            hasChanges = true
          }
          if (!location.district && locationData.district) {
            updatedLocation.district = locationData.district
            hasChanges = true
          }
          if (!location.state && locationData.state) {
            updatedLocation.state = locationData.state
            hasChanges = true
          }
          if (!location.tehsil && locationData.tehsil) {
            updatedLocation.tehsil = locationData.tehsil
            hasChanges = true
          }

          if (hasChanges) {
            setLocation(updatedLocation)
            if (onChange && typeof onChange === "function") {
              onChange(updatedLocation)
            }
          }
        } else {
          setPinCodeValidation({
            isValid: false,
            message: "Invalid PIN code",
          })
        }
      } catch (error) {
        setPinCodeValidation({
          isValid: false,
          message: "Could not validate PIN code",
        })
      } finally {
        setIsValidatingPinCode(false)
      }
    }, 1000),
    [location, onChange],
  )

  useEffect(() => {
    if (location?.pinCode) {
      validatePinCode(location.pinCode)
    } else {
      setPinCodeValidation(null)
    }
  }, [location?.pinCode, validatePinCode])

  const handlePinCodeSuggestionSelect = useCallback(
    (suggestion: PinCodeData) => {
      if (!suggestion) return

      const updatedLocation = {
        ...location,
        pinCode: suggestion.pinCode || "",
        district: suggestion.district || location.district,
        state: suggestion.state || location.state,
      }

      setLocation(updatedLocation)
      setShowPinCodeSuggestions(false)
      setPinCodeError("")

      if (onChange && typeof onChange === "function") {
        onChange(updatedLocation)
      }
    },
    [location, onChange],
  )

  const handleManualPinCodeEntry = useCallback(() => {
    setShowPinCodeSuggestions(false)
    setPinCodeError("")
  }, [])

  return (
    <Card className="border-none shadow-none">
      <CardHeader className="p-0 pb-2">
        <CardTitle className="text-base">Location Details</CardTitle>
      </CardHeader>
      <CardContent className="p-0 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="villageCity">
              Village/City <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Input
                id="villageCity"
                placeholder="Enter village or city name"
                value={location?.villageCity || ""}
                onChange={(e) => handleChange("villageCity", e.target.value)}
                disabled={disabled}
                required
              />
              {isLoadingPinCodes && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                </div>
              )}
            </div>

            {/* PIN Code Suggestions */}
            {showPinCodeSuggestions && pinCodeSuggestions.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3 inline mr-1" />
                    Suggested PIN codes:
                  </Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleManualPinCodeEntry}
                    className="text-xs h-6"
                  >
                    Enter manually
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
                  {pinCodeSuggestions.slice(0, 6).map((suggestion) => (
                    <Badge
                      key={suggestion.pinCode}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground text-xs"
                      onClick={() => handlePinCodeSuggestionSelect(suggestion)}
                    >
                      {suggestion.pinCode}
                      <span className="ml-1 text-xs opacity-70">{suggestion.district}</span>
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {pinCodeError && (
              <Alert variant="destructive" className="py-2">
                <AlertDescription className="text-xs">{pinCodeError}</AlertDescription>
              </Alert>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="tehsil">Tehsil/Taluka</Label>
            <Input
              id="tehsil"
              placeholder="Enter tehsil or taluka"
              value={location?.tehsil || ""}
              onChange={(e) => handleChange("tehsil", e.target.value)}
              disabled={disabled}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="district">
              District <span className="text-destructive">*</span>
            </Label>
            <Input
              id="district"
              placeholder="Enter district"
              value={location?.district || ""}
              onChange={(e) => handleChange("district", e.target.value)}
              disabled={disabled}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="state">
              State <span className="text-destructive">*</span>
            </Label>
            <Select
              value={location?.state || ""}
              onValueChange={(value) => handleChange("state", value)}
              disabled={disabled}
            >
              <SelectTrigger id="state">
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                {INDIAN_STATES.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="pinCode">
              PIN Code <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Input
                id="pinCode"
                placeholder="Enter 6-digit PIN code"
                value={location?.pinCode || ""}
                onChange={(e) => handleChange("pinCode", e.target.value)}
                maxLength={6}
                pattern="[0-9]{6}"
                disabled={disabled}
                required
              />
              {isValidatingPinCode && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                </div>
              )}
              {pinCodeValidation && !isValidatingPinCode && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  {pinCodeValidation.isValid ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <X className="h-4 w-4 text-red-500" />
                  )}
                </div>
              )}
            </div>

            {pinCodeValidation && (
              <p className={`text-xs ${pinCodeValidation.isValid ? "text-green-600" : "text-red-600"}`}>
                {pinCodeValidation.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="country">Country</Label>
            <Input
              id="country"
              value={location?.country || "India"}
              onChange={(e) => handleChange("country", e.target.value)}
              disabled={true}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Helper function to format location for display
export function formatLocation(location: LocationData | null): string {
  if (!location) return ""

  try {
    const parts = [
      location.villageCity,
      location.tehsil && `Tehsil ${location.tehsil}`,
      location.district && `Dist. ${location.district}`,
      location.state,
      location.pinCode,
      location.country !== "India" ? location.country : "",
    ].filter(Boolean)

    return parts.join(", ")
  } catch (error) {
    console.error("Error formatting location:", error)
    return ""
  }
}
