"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, MapPin, Home, DollarSign, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function TraditionalSearchForm({ oldStyle = false }: { oldStyle?: boolean } = {}) {
  const [propertyType, setPropertyType] = useState("")
  const [location, setLocation] = useState("")
  const [locality, setLocality] = useState("")
  const [localities, setLocalities] = useState<Array<{ code: string; name: string }>>([])
  const [loadingLocalities, setLoadingLocalities] = useState(false)
  const [priceRange, setPriceRange] = useState("")
  const router = useRouter()
  const { toast } = useToast()

  // Fetch localities when location changes
  useEffect(() => {
    if (!location) {
      setLocalities([])
      setLocality("")
      return
    }

    const fetchLocalities = async () => {
      setLoadingLocalities(true)
      try {
        // Map display names to state codes
        const stateCodeMap: Record<string, string> = {
          mumbai: "MH",
          delhi: "DL",
          bangalore: "KA",
          pune: "MH",
          hyderabad: "TG",
          chennai: "TN",
          kolkata: "WB",
          ahmedabad: "GJ"
        }

        const stateCode = stateCodeMap[location.toLowerCase()] || location.toUpperCase()
        const response = await fetch(
          `/api/locations/localities?state_code=${stateCode}`,
          { headers: { "Content-Type": "application/json" } }
        )

        if (!response.ok) {
          console.error("Failed to fetch localities:", response.statusText)
          setLocalities([])
          return
        }

        const data = await response.json()
        setLocalities(data || [])
      } catch (error) {
        console.error("Error fetching localities:", error)
        setLocalities([])
      } finally {
        setLoadingLocalities(false)
      }
    }

    fetchLocalities()
  }, [location])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()

    const params = new URLSearchParams()
    if (propertyType) params.set("type", propertyType)
    if (location) params.set("location", location)
    if (locality) params.set("locality", locality)
    if (priceRange) params.set("price", priceRange)

    router.push(`/search?${params.toString()}`)

    // Show traditional search initiated toast
    toast({
      title: "Traditional Search Initiated",
      description: "Searching for properties matching your criteria...",
    })
  }

  const handleClearFilters = () => {
    // Reset all form fields
    setPropertyType("")
    setLocation("")
    setLocality("")
    setPriceRange("")

    // Navigate to search page without any parameters to load all properties
    router.push("/search")

    // Show clear filters toast
    toast({
      title: "Filters Cleared",
      description: "Loading all available properties...",
    })
  }

  return (
    <Card className="w-full max-w-4xl mx-auto border-border bg-card shadow-lg rounded-2xl overflow-hidden">
      <CardHeader className="bg-muted/30 border-b border-border pb-4">
        <CardTitle className="flex items-center gap-2 text-foreground font-display text-xl">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Search className="h-5 w-5 text-primary" />
          </div>
          Traditional Property Search
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 md:p-8">
        <form onSubmit={handleSearch} className="space-y-4">
          {/* Single Row - All Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative group">
              <Home className="absolute left-3 top-3 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors z-10" />
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger className="pl-10 h-11 rounded-xl bg-background border-border">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="agricultural">Agricultural</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative group">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors z-10" />
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="pl-10 h-11 rounded-xl bg-background border-border">
                  <SelectValue placeholder="City" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                  <SelectItem value="pune">Pune</SelectItem>
                  <SelectItem value="hyderabad">Hyderabad</SelectItem>
                  <SelectItem value="chennai">Chennai</SelectItem>
                  <SelectItem value="kolkata">Kolkata</SelectItem>
                  <SelectItem value="ahmedabad">Ahmedabad</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative group">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors z-10" />
              <Select value={locality} onValueChange={setLocality} disabled={!location || loadingLocalities}>
                <SelectTrigger className={`pl-10 h-11 rounded-xl bg-background border-border ${!location || loadingLocalities ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <SelectValue placeholder={loadingLocalities ? "Loading..." : (location ? "Select Locality" : "Select city first")} />
                </SelectTrigger>
                <SelectContent>
                  {localities.length > 0 ? (
                    localities.map((loc) => (
                      <SelectItem key={loc.code} value={loc.code}>
                        {loc.name}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>
                      {loadingLocalities ? "Loading..." : (location ? "No localities found" : "")}
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="relative group">
              <DollarSign className="absolute left-3 top-3 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors z-10" />
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="pl-10 h-11 rounded-xl bg-background border-border">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-1000000">Under ₹10 Lakh</SelectItem>
                  <SelectItem value="1000000-2500000">₹10L - ₹25L</SelectItem>
                  <SelectItem value="2500000-5000000">₹25L - ₹50L</SelectItem>
                  <SelectItem value="5000000-10000000">₹50L - ₹1 Cr</SelectItem>
                  <SelectItem value="10000000-99999999">Above ₹1 Cr</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-4 pt-4 mt-4 border-t border-border/50">
            <Button type="submit" size="lg" className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base transition-all hover:shadow-md h-12">
              <Search className="mr-2 h-5 w-5" />
              Search Properties
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleClearFilters}
              className="rounded-xl border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-all h-12 px-6"
              aria-label="Clear all search filters"
            >
              <X className="mr-2 h-5 w-5" />
              Clear
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}