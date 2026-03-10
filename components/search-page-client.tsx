"use client"

import React, { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { SearchFormWrapper } from "./search-form-wrapper"
import { TraditionalSearchHandler } from "./traditional-search-handler"
import { AiSearchHandler } from "./ai-search-handler"
import { SearchResults } from "./search-results"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Sparkles } from "lucide-react"
import type { Property } from "@/lib/api-service"
import { useSession } from "next-auth/react"

interface SearchFilters {
  location?: string
  locality?: string
  type?: string
  minPrice?: number
  maxPrice?: number
  minArea?: number
  maxArea?: number
}


export function SearchPageClient() {
  const { data: session } = useSession()
  const [properties, setProperties] = useState<Property[]>([])
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<SearchFilters>({})
  const [isAiSearch, setIsAiSearch] = useState(false)
  const [aiPrompt, setAiPrompt] = useState("")
  const [aiResultsCount, setAiResultsCount] = useState(0)
  const searchParams = useSearchParams()

  // Read rate limit from env (in minutes) - disabled for development
  const PROPERTY_SEARCH_RATE_LIMIT_MINUTES = parseInt(process.env.NEXT_PUBLIC_PROPERTY_SEARCH_RATE_LIMIT_MINUTES || "0", 10) // Disabled for testing
  // LocalStorage key for last search timestamp
  const LAST_SEARCH_KEY = "last_property_search_time"

  // Parse URL parameters on component mount
  useEffect(() => {
    const now = Date.now()

    // For non-authenticated users, load location-based properties without search functionality
    if (!session?.user) {
      console.log('[SEARCH_PAGE] Non-authenticated user - loading location-based properties')
      // TODO: Implement geolocation-based property loading
      // For now, load general properties with 25 limit (backend enforces this)
      setIsAiSearch(false)
      setAiPrompt("")
      setAiResultsCount(0)
      setSearchQuery("")
      setFilters({})
      // Don't set loading to false here - let the traditional search handler load properties
      return
    }

    // Check for AI search parameters first – always honor AI mode regardless of rate limiting
    const aiSearch = searchParams.get('ai') === 'true'
    const prompt = searchParams.get('prompt')
    const results = searchParams.get('results')

    if (aiSearch && prompt) {
      // Clear traditional search state when AI search is active
      setSearchQuery("")
      setFilters({})
      
      setIsAiSearch(true)
      setAiPrompt(prompt)
      setAiResultsCount(parseInt(results || '0'))
      // Record search time but do not early-return; AI handler will fetch and show only AI results
      localStorage.setItem(LAST_SEARCH_KEY, now.toString())
      return
    }

    // Clear AI search state when traditional search is active
    setIsAiSearch(false)
    setAiPrompt("")
    setAiResultsCount(0)

    const query = searchParams.get('q') || ''
    const type = searchParams.get('type') || ''
    const location = searchParams.get('location') || ''
    const locality = searchParams.get('locality') || ''
    const price = searchParams.get('price') || ''
    
    // Traditional search path: apply rate limiting only for identical consecutive searches
    const currentSearchKey = `${query}-${type}-${location}-${locality}-${price}`
    const lastSearchParams = localStorage.getItem(LAST_SEARCH_KEY + '_params')
    const lastSearch = localStorage.getItem(LAST_SEARCH_KEY)
    
    // Only apply rate limiting if the exact same search was performed recently
    if (lastSearch && lastSearchParams === currentSearchKey) {
      const diffMinutes = (now - parseInt(lastSearch, 10)) / 60000
      if (diffMinutes < PROPERTY_SEARCH_RATE_LIMIT_MINUTES) {
        console.log('[SEARCH_PAGE] Rate limiting identical search - last search was', diffMinutes, 'minutes ago')
        setLoading(false)
        // Keep existing properties instead of clearing them for identical searches
        return
      }
    }

    setSearchQuery(query)
    const newFilters: SearchFilters = {}
    if (type) newFilters.type = type
    if (location) newFilters.location = location
    if (locality) newFilters.locality = locality
    if (price) {
      const [minPrice, maxPrice] = price.split('-').map(p => parseInt(p))
      if (!isNaN(minPrice)) newFilters.minPrice = minPrice
      if (!isNaN(maxPrice)) newFilters.maxPrice = maxPrice
    }
    setFilters(newFilters)

    console.log('Parsed search parameters:', { query, type, location, locality, price, newFilters })

    // Set last search time and parameters
    localStorage.setItem(LAST_SEARCH_KEY, now.toString())
    localStorage.setItem(LAST_SEARCH_KEY + '_params', currentSearchKey)
  }, [searchParams, PROPERTY_SEARCH_RATE_LIMIT_MINUTES, !!session?.user])

  return (
    <div className="space-y-8">
      {/* Modular Search UI */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <SearchFormWrapper />
      </div>

      {/* AI Search Handler - manages AI search logic */}
      <AiSearchHandler
        aiPrompt={aiPrompt}
        aiResultsCount={aiResultsCount}
        isAiSearch={isAiSearch}
        setFilteredProperties={setFilteredProperties}
        setAiResultsCount={setAiResultsCount}
        setIsAiSearch={setIsAiSearch}
        setProperties={setProperties}
        setLoading={setLoading}
        setSearchQuery={setSearchQuery}
        setFilters={setFilters}
      />

      {/* Traditional Search Handler - manages traditional search logic */}
      <TraditionalSearchHandler
        searchQuery={searchQuery}
        filters={filters}
        isAiSearch={isAiSearch}
        properties={properties}
        setProperties={setProperties}
        setFilteredProperties={setFilteredProperties}
        setLoading={setLoading}
        setIsAiSearch={setIsAiSearch}
        setAiPrompt={setAiPrompt}
        setAiResultsCount={setAiResultsCount}
      />

      {/* Search Results */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <SearchResults
          properties={filteredProperties}
          loading={loading}
          searchQuery={isAiSearch ? aiPrompt : searchQuery}
          totalCount={isAiSearch ? aiResultsCount : properties.length}
        />
      </div>
    </div>
  )
} 