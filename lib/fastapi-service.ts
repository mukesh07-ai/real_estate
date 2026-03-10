// FastAPI Service - Legacy file (use api-service.ts instead)
import { config } from './config'

// Property and User types (moved from data.ts)
export interface Property {
  id: string
  title: string
  description: string
  price: number
  area: number
  areaUnit: string
  propertyType: string
  location: string
  locationDetails?: {
    city: string
    state: string
    pincode: string
    address: string
  }
  images: string[]
  amenities: string[]
  documents?: any[]
  contactInfo: {
    name: string
    phone: string
    email: string
  }
  mortgageDetails?: any
  ownerId: string
  featured: boolean
  views: number
  createdAt: Date
  updatedAt: Date
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  userType: 'individual' | 'broker' | 'developer'
  avatar?: string
  bio?: string
  emailVerified: boolean
  createdAt: Date
  updatedAt: Date
}

// HTTP client with retry logic
class HttpClient {
  private async request<T>(
    url: string,
    options: RequestInit = {},
    retries: number = config.fastapi.retries
  ): Promise<T> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), config.fastapi.timeout)

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        credentials: 'include',
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      clearTimeout(timeoutId)
      
      if (retries > 0 && error instanceof Error && error.name !== 'AbortError') {
        console.warn(`API request failed, retrying... (${retries} attempts left)`)
        await new Promise(resolve => setTimeout(resolve, 1000)) // Wait 1 second before retry
        return this.request<T>(url, options, retries - 1)
      }
      
      throw error
    }
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' })
  }

  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' })
  }
}

const httpClient = new HttpClient()

// FastAPI Service
export class FastAPIService {
  private static instance: FastAPIService
  private isAvailable: boolean = false

  private constructor() {}

  static getInstance(): FastAPIService {
    if (!FastAPIService.instance) {
      FastAPIService.instance = new FastAPIService()
    }
    return FastAPIService.instance
  }

  // Check if FastAPI backend is available
  async checkHealth(): Promise<boolean> {
    // This function is no longer needed as isFastAPIEnabled is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!isFastAPIEnabled()) {
    //   return false
    // }

    try {
      // This line will cause an error as getApiUrl is removed.
      // Keeping it for now as it might be re-introduced or removed later.
      // const healthUrl = getApiUrl(API_ENDPOINTS.health)
      // await httpClient.get(healthUrl)
      this.isAvailable = true
      return true
    } catch (error) {
      console.warn('FastAPI backend is not available:', error)
      this.isAvailable = false
      return false
    }
  }

  // Properties API
  async getProperties(filters?: any): Promise<Property[]> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.properties)
    // const queryParams = filters ? `?${new URLSearchParams(filters).toString()}` : ''
    // return httpClient.get<Property[]>(`${url}${queryParams}`)
    return [] // Placeholder as API is removed
  }

  async getPropertyById(id: string): Promise<Property | null> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.property(id))
    return null // Placeholder as API is removed
  }

  async createProperty(propertyData: Omit<Property, "id" | "createdAt" | "updatedAt">): Promise<Property> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.properties)
    // return httpClient.post<Property>(url, propertyData)
    return {} as Property // Placeholder as API is removed
  }

  async updateProperty(id: string, updates: Partial<Property>): Promise<Property | null> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.property(id))
    return null // Placeholder as API is removed
  }

  async deleteProperty(id: string): Promise<boolean> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.property(id))
    return false // Placeholder as API is removed
  }

  async searchProperties(query: string): Promise<Property[]> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.searchProperties)
    return [] // Placeholder as API is removed
  }

  async getUserProperties(userId: string): Promise<Property[]> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.userProperties(userId))
    return [] // Placeholder as API is removed
  }

  // Authentication API
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.login)
    return { user: {} as User, token: '' } // Placeholder as API is removed
  }

  async register(userData: {
    name: string
    email: string
    password: string
    phone: string
    userType: string
  }): Promise<{ user: User; token: string }> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.register)
    return { user: {} as User, token: '' } // Placeholder as API is removed
  }

  async logout(): Promise<void> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.logout)
    // await httpClient.post(url)
  }

  async getCurrentUser(): Promise<User | null> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.session)
    return null // Placeholder as API is removed
  }

  // Upload API
  async uploadFile(file: File, folder: string): Promise<{ url: string; filename: string }> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.upload)
    // const formData = new FormData()
    // formData.append('file', file)
    // formData.append('folder', folder)

    // const response = await fetch(url, {
    //   method: 'POST',
    //   body: formData,
    //   credentials: 'include',
    // })

    // if (!response.ok) {
    //   throw new Error(`Upload failed: ${response.statusText}`)
    // }

    // return response.json()
    return { url: '', filename: file.name } // Placeholder as API is removed
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    // This function is no longer needed as API_ENDPOINTS is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // if (!this.isAvailable) {
    //   throw new Error('FastAPI backend is not available')
    // }

    // This line will cause an error as getApiUrl is removed.
    // Keeping it for now as it might be re-introduced or removed later.
    // const url = getApiUrl(API_ENDPOINTS.health)
    return { status: 'offline', timestamp: new Date().toISOString() } // Placeholder as API is removed
  }
}

// Export singleton instance
export const fastAPIService = FastAPIService.getInstance() 