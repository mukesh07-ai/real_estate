"use client"

import React, { useEffect } from "react"
import { useToast } from "@/hooks/use-toast"
import { getAllProperties, searchProperties } from "@/lib/api-service"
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

interface TraditionalSearchHandlerProps {
  searchQuery: string
  filters: SearchFilters
  isAiSearch: boolean
  properties: Property[]
  setProperties: (props: Property[]) => void
  setFilteredProperties: (props: Property[]) => void
  setLoading: (loading: boolean) => void
}

interface TraditionalSearchHandlerPropsExtended extends TraditionalSearchHandlerProps {
  setIsAiSearch?: (flag: boolean) => void
  setAiPrompt?: (prompt: string) => void
  setAiResultsCount?: (count: number) => void
}

export function TraditionalSearchHandler({
  searchQuery,
  filters,
  isAiSearch,
  properties,
  setProperties,
  setFilteredProperties,
  setLoading,
  setIsAiSearch,
  setAiPrompt,
  setAiResultsCount,
}: TraditionalSearchHandlerPropsExtended) {
  const { toast } = useToast()
  const { data: session } = useSession()

  const loadProperties = async () => {
    try {
      setLoading(true)
      
      console.log('[TRADITIONAL_SEARCH] Starting search with params:', { searchQuery, filters, isAiSearch, authenticated: !!session?.user });
      console.log('[TRADITIONAL_SEARCH] Raw filters object:', JSON.stringify(filters, null, 2));
      
      // Don't load properties if AI search is active or if there are already filtered results from search
      if (isAiSearch) {
        console.log('[TRADITIONAL_SEARCH] Skipping load - AI search is active');
        setLoading(false);
        return;
      }
      
      // Clear AI search state when performing traditional search
      if (setIsAiSearch) setIsAiSearch(false)
      if (setAiPrompt) setAiPrompt("")
      if (setAiResultsCount) setAiResultsCount(0)
      
      // Clear previous results immediately to avoid showing stale data
      console.log('[TRADITIONAL_SEARCH] Clearing previous properties');
      setProperties([])
      setFilteredProperties([])

      let response;

      // Get the session token for authenticated requests
      const token = (session as any)?.token;
      console.log('[TRADITIONAL_SEARCH] Session token available:', !!token, token ? 'Token first 20 chars: ' + token.substring(0, 20) + '...' : 'No token');

      // For non-authenticated users, always load general properties (limit is enforced by backend)
      if (!session?.user) {
        console.log('[TRADITIONAL_SEARCH] Non-authenticated user - loading general properties with 25 limit');
        response = await getAllProperties();
        console.log('[TRADITIONAL_SEARCH] getAllProperties response for non-auth user:', { success: response.success, dataLength: response.data?.length, error: response.error });
      } else {
        // For authenticated users, check if we have search criteria or filters
        const hasSearchCriteria = searchQuery || 
          filters.location || 
          filters.type || 
          filters.minPrice || 
          filters.maxPrice || 
          filters.minArea || 
          filters.maxArea;

        console.log('[TRADITIONAL_SEARCH] Authenticated user - has search criteria:', hasSearchCriteria);

        if (hasSearchCriteria) {
          // Use searchProperties API with filters for filtered search
          const searchFilters = {
            location: filters.location,
            locality: filters.locality,
            propertyType: filters.type, // Use 'propertyType' as API expects this parameter name (maps to 'type' in backend)
            minPrice: filters.minPrice,
            maxPrice: filters.maxPrice,
            minArea: filters.minArea,
            maxArea: filters.maxArea
          };
          
          console.log('[TRADITIONAL_SEARCH] Performing filtered search with criteria:', { searchQuery, searchFilters });
          console.log('[TRADITIONAL_SEARCH] About to call searchProperties API...');
          response = await searchProperties(searchFilters, token);
          console.log('[TRADITIONAL_SEARCH] searchProperties API response received:', { success: response.success, dataLength: response.data?.length, error: response.error });
          
          // Client-side search query filtering for text search (title, description, location)
          if (response.success && response.data && searchQuery) {
            const beforeFilter = response.data.length;
            const filtered = response.data.filter(
              (property) => {
                const titleMatch = property.title?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
                const descMatch = property.description?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
                
                // Handle location search with better null checking and multiple location fields
                let locationMatch = false;
                if (property.location) {
                  locationMatch = property.location.toLowerCase().includes(searchQuery.toLowerCase());
                }
                if (!locationMatch && property.locationDetails) {
                  const locationStr = `${property.locationDetails.city} ${property.locationDetails.district} ${property.locationDetails.state} ${property.locationDetails.pincode}`.toLowerCase();
                  locationMatch = locationStr.includes(searchQuery.toLowerCase());
                }
                
                return titleMatch || descMatch || locationMatch;
              }
            );
            response.data = filtered;
            console.log('[TRADITIONAL_SEARCH] Text filtering applied:', { beforeFilter, afterFilter: filtered.length });
          }
        } else {
          // Load all properties if no search criteria
          console.log('[TRADITIONAL_SEARCH] Loading all properties (no search criteria)');
          
          // Only load if we don't already have properties loaded to avoid unnecessary calls
          if (properties.length === 0 || !session?.user) {
            console.log('[TRADITIONAL_SEARCH] About to call getAllProperties API...');
            response = await getAllProperties(token);
            console.log('[TRADITIONAL_SEARCH] getAllProperties API response received:', { success: response.success, dataLength: response.data?.length, error: response.error });
          } else {
            console.log('[TRADITIONAL_SEARCH] Skipping getAllProperties - already have properties loaded');
            setLoading(false);
            return;
          }
        }
      }
      
      if (response.success && response.data) {
        console.log('[TRADITIONAL_SEARCH] Setting properties:', response.data.length, 'properties found');
        console.log('[TRADITIONAL_SEARCH] Sample property data:', response.data[0]);
        setProperties(response.data)
        // Only set filteredProperties to response data if not in AI search mode
        if (!isAiSearch) {
          setFilteredProperties(response.data)
          console.log('[TRADITIONAL_SEARCH] Set filteredProperties:', response.data.length);
        }
      } else {
        console.log('[TRADITIONAL_SEARCH] Search failed or returned no data:', response.error);
        setProperties([])
        if (!isAiSearch) {
          setFilteredProperties([])
        }
        console.error("Failed to load properties:", response.error)
      }
    } catch (error) {
      console.error("[TRADITIONAL_SEARCH] Error loading properties:", error)
      setProperties([])
      if (!isAiSearch) {
        setFilteredProperties([])
      }
      toast({
        title: "Error",
        description: "Failed to load properties. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
      console.log('[TRADITIONAL_SEARCH] Loading completed');
    }
  }

  // Load properties when component mounts or when search criteria change
  useEffect(() => {
    console.log('[TRADITIONAL_SEARCH] useEffect triggered:', { 
      isAiSearch, 
      searchQuery, 
      filters, 
      authenticated: !!session?.user,
      hasSearchCriteria: !!(searchQuery || filters.location || filters.type || filters.minPrice || filters.maxPrice || filters.minArea || filters.maxArea)
    });
    
    if (!isAiSearch) {
      loadProperties()
    }
  }, [isAiSearch, searchQuery, filters, !!session?.user])

  // This component doesn't render anything visible
  // It only handles the logic for traditional search
  return null
} 