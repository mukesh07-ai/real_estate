// AI Search functionality - FastAPI only
import { aiSearch as apiAiSearch } from './api-service'

export interface AISearchResult {
  success: boolean
  properties: any[]
  count: number
  prompt: string
  source: string
}

export async function searchWithAI(prompt: string, token?: string): Promise<AISearchResult> {
  try {
    const response = await apiAiSearch(prompt, token)
    console.log('[AI_SEARCH] Full API response:', JSON.stringify(response, null, 2));
    
    if (response.success && response.data) {
      // The backend returns the properties directly in the data field
      const data = response.data;
      const properties = data.properties || [];
      const count = data.count || properties.length || 0;
      
      console.log('[AI_SEARCH] Extracted properties:', { count, propertiesLength: properties.length });
      
      return {
        success: true,
        properties: properties,
        count: count,
        prompt: data.prompt || prompt,
        source: data.source || 'fastapi'
      }
    } else {
      console.error('[AI_SEARCH] API response failed:', response);
      throw new Error(response.error || 'AI search failed')
    }
  } catch (error) {
    console.error('AI search error:', error)
    return {
      success: false,
      properties: [],
      count: 0,
      prompt,
      source: 'fastapi'
    }
  }
}

export const aiSearch = (prompt: string, token?: string) => searchWithAI(prompt, token) 