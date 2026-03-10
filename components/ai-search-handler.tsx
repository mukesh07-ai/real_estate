"use client"

import React, { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useSession } from "next-auth/react"
import { aiSearch } from "@/lib/ai-search"
import { getAllProperties } from "@/lib/api-service"
import type { Property } from "@/lib/api-service"

interface AiSearchHandlerProps {
  aiPrompt: string
  aiResultsCount: number
  isAiSearch: boolean
  setFilteredProperties: (props: Property[]) => void
  setAiResultsCount: (count: number) => void
  setIsAiSearch: (flag: boolean) => void
  setProperties: (props: Property[]) => void
  setLoading: (loading: boolean) => void
}

interface AiSearchHandlerPropsExtended extends AiSearchHandlerProps {
  setSearchQuery?: (query: string) => void
  setFilters?: (filters: any) => void
}

export function AiSearchHandler({
  aiPrompt,
  aiResultsCount,
  isAiSearch,
  setFilteredProperties,
  setAiResultsCount,
  setIsAiSearch,
  setProperties,
  setLoading,
  setSearchQuery,
  setFilters,
}: AiSearchHandlerPropsExtended) {
  const { toast } = useToast()
  const { data: session } = useSession()

  const performAiSearch = async (prompt: string) => {
    try {
      setLoading(true)
      
      // Clear traditional search state when performing AI search
      if (setSearchQuery) setSearchQuery("")
      if (setFilters) setFilters({})
      
      // Load all properties for reference (but don't set as filtered)
      const allPropertiesResponse = await getAllProperties()
      if (allPropertiesResponse.success && allPropertiesResponse.data) {
        setProperties(allPropertiesResponse.data)
        console.log('[AI_SEARCH] Loaded all properties for reference:', allPropertiesResponse.data.length);
      }
      
      // Perform AI search with authentication
      console.log('[AI_SEARCH] Performing AI search with prompt:', prompt);
      const token = (session as any)?.token;
      console.log('[AI_SEARCH] Using authentication token:', !!token);
      const response = await aiSearch(prompt, token)
      console.log('[AI_SEARCH] AI search response:', response);
      
      if (response.success && response.properties) {
        const properties = response.properties || [];
        const count = response.count || properties.length || 0;
        console.log('[AI_SEARCH] Setting AI results:', { propertiesCount: properties.length, count });
        setFilteredProperties(properties)
        setAiResultsCount(count)
        
        // Show success toast
        toast({
          title: "AI Search Complete",
          description: `Found ${count} properties matching your search.`,
        })
      } else {
        console.error('[AI_SEARCH] AI search failed:', response);
        toast({
          title: "AI Search Error",
          description: response.error || "Failed to perform AI search. Please try again.",
          variant: "destructive",
        })
        setFilteredProperties([])
        setAiResultsCount(0)
      }
    } catch (error) {
      console.error("AI search error:", error)
      toast({
        title: "AI Search Error",
        description: "Failed to perform AI search. Please try again.",
        variant: "destructive",
      })
      setFilteredProperties([])
      setAiResultsCount(0)
    } finally {
      setLoading(false)
    }
  }

  const clearAiSearch = () => {
    console.log('[AI_SEARCH_HANDLER] clearAiSearch called - about to call getAllProperties');
    setIsAiSearch(false)
    setAiResultsCount(0)
    // Load all properties when clearing AI search
    getAllProperties().then((response) => {
      if (response.success && response.data) {
        console.log('[AI_SEARCH_HANDLER] clearAiSearch - getAllProperties response:', response.data.length, 'properties');
        setProperties(response.data)
        setFilteredProperties(response.data)
      }
    })
  }

  // Perform AI search when component mounts with AI search parameters
  useEffect(() => {
    if (isAiSearch && aiPrompt) {
      performAiSearch(aiPrompt)
    }
  }, [isAiSearch, aiPrompt])

  if (!isAiSearch) {
    return null
  }

  return (
    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Sparkles className="h-5 w-5 text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-blue-900 mb-1">AI-Powered Search Results</h3>
          <p className="text-sm text-blue-700 mb-2">
            <span className="font-medium">Your requirements:</span> "{aiPrompt}"
          </p>
          <p className="text-sm text-blue-700">
            Found {aiResultsCount} properties matching your criteria
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={clearAiSearch}
        >
          Clear AI Search
        </Button>
      </div>
    </div>
  )
} 