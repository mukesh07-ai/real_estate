import { config, dataSourceConfig } from './config'
import { getSession } from "next-auth/react"

// Types for API responses
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  source: 'fastapi'
}

export interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy'
  source: 'fastapi'
  timestamp: string
  version: string
}

// Property and User types (moved from data.ts)
export interface Property {
  id: string
  title: string
  description: string
  price: number
  area: number
  areaUnit: string
  propertyType: string
  purpose: 'sale' | 'rent'  // New field: indicates if property is for sale or rent
  location: string
  locationDetails?: {
    city: string
    state: string
    district: string
    pincode: string
    address: string
    country?: string
  }
  images: Array<{ download_url?: string; id?: string; filename?: string; original_name?: string }>
  imageIds?: string[]
  imagesMeta?: Array<{ id: string; download_url: string }>
  videos: Array<{ download_url?: string; id?: string; filename?: string; original_name?: string }>
  videoIds?: string[]
  videosMeta?: Array<{ id: string; download_url: string; thumbnail_url?: string }>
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

// Add a transformUser function to map backend 'type' to frontend 'userType'
function transformUser(apiUser: any): User {
  return {
    id: apiUser.id || apiUser._id,
    name: apiUser.name,
    email: apiUser.email,
    phone: apiUser.phone,
  userType: apiUser.userType || apiUser.user_type || apiUser.type || 'individual',
    avatar: apiUser.avatar,
    bio: apiUser.bio,
    emailVerified: apiUser.email_verified ?? apiUser.emailVerified ?? false,
    createdAt: new Date(apiUser.created_at || apiUser.createdAt),
    updatedAt: new Date(apiUser.updated_at || apiUser.updatedAt),
  }
}

// FastAPI Service - Only Service
class FastAPIService {
  private baseUrl: string
  private timeout: number
  private retries: number
  private configLoaded: boolean = false

  constructor() {
    this.baseUrl = dataSourceConfig.fastapi.baseUrl // fallback
    this.timeout = dataSourceConfig.fastapi.timeout
    this.retries = dataSourceConfig.fastapi.retries
    
    // Load config asynchronously for client-side
    if (typeof window !== 'undefined') {
      this.loadClientConfig()
    }
  }

  private async loadClientConfig() {
    if (this.configLoaded) return
    
    try {
      const response = await fetch('/api/config')
      if (response.ok) {
        const config = await response.json()
        this.baseUrl = config.fastApiBaseUrl
        this.configLoaded = true
      }
    } catch (error) {
      // Config load failed, using default baseUrl
    }
  }

  private async ensureConfigLoaded() {
    if (typeof window !== 'undefined' && !this.configLoaded) {
      await this.loadClientConfig()
    }
  }

  // Transform FastAPI property response to frontend Property interface
  private transformProperty(apiProperty: any): Property {
    // Normalize images to URL strings
    const ownerId = apiProperty.owner_id || apiProperty.ownerId
    let normalizedImages: string[] = []
    let imagesMeta: Array<{ id: string; download_url: string }> = []
    if (Array.isArray(apiProperty.images) && apiProperty.images.length > 0) {
      imagesMeta = apiProperty.images
        .map((img: any) => {
          if (!img) return null
          const fid = (typeof img === 'object') ? (img.id || img._id || img.file_id || img.fileId) : undefined
          const dl = (typeof img === 'object') ? (img.download_url || img.url || undefined) : undefined
          if (fid) {
            return { id: String(fid), download_url: typeof dl === 'string' ? dl : `/api/files/${fid}/download` }
          }
          return null
        })
        .filter((v: any): v is { id: string; download_url: string } => !!v)

      normalizedImages = apiProperty.images
        .map((img: any) => {
          if (!img) return null
          if (typeof img === 'string') return img
          if (typeof img === 'object') {
            if (typeof img.download_url === 'string' && img.download_url.length > 0) return img.download_url
            const fid = img.id || img._id || img.file_id || img.fileId
            if (typeof fid === 'string' && fid.length > 0) return `/api/files/${fid}/download`
            if (typeof img.url === 'string' && img.url.length > 0) return img.url
            if (typeof img.path === 'string' && img.path.length > 0) return img.path
          }
          return null
        })
        .filter((v: any): v is string => typeof v === 'string' && v.length > 0)
        .map((src: string) => {
          // If already absolute, keep as is
          if (src.startsWith('http://') || src.startsWith('https://')) {
            return src
          }
          // If it's our API-relative file route already, use as is; otherwise use local proxy
          if (src.startsWith('/api/files/')) {
            return src
          }
          // Treat anything else as a bare file id and point to local proxy route
          return `/api/files/${src}/download`
        })
    } else if (Array.isArray(apiProperty.image_ids) && apiProperty.image_ids.length > 0) {
      normalizedImages = apiProperty.image_ids.map((fid: string) => `/api/files/${fid}/download`)
      imagesMeta = apiProperty.image_ids.map((fid: string) => ({ id: String(fid), download_url: `/api/files/${fid}/download` }))
    }

    // Normalize videos to URL strings
    let normalizedVideos: Array<{ download_url?: string; id?: string }> = []
    let videosMeta: Array<{ id: string; download_url: string; thumbnail_url?: string }> = []
    if (Array.isArray(apiProperty.videos) && apiProperty.videos.length > 0) {
      videosMeta = apiProperty.videos
        .map((vid: any) => {
          if (!vid) return null
          const fid = (typeof vid === 'object') ? (vid.id || vid._id || vid.file_id || vid.fileId) : undefined
          const dl = (typeof vid === 'object') ? (vid.download_url || vid.url || undefined) : undefined
          const thumb = (typeof vid === 'object') ? (vid.thumbnail_url || undefined) : undefined
          if (fid) {
            return {
              id: String(fid),
              download_url: typeof dl === 'string' ? dl : `/api/files/${fid}/download`,
              thumbnail_url: thumb
            }
          }
          return null
        })
        .filter((v: any): v is { id: string; download_url: string; thumbnail_url?: string } => !!v)

      normalizedVideos = apiProperty.videos
        .map((vid: any) => {
          if (!vid) return null
          if (typeof vid === 'string') return { download_url: vid }
          if (typeof vid === 'object') {
            if (typeof vid.download_url === 'string' && vid.download_url.length > 0) return { download_url: vid.download_url, id: vid.id }
            const fid = vid.id || vid._id || vid.file_id || vid.fileId
            if (typeof fid === 'string' && fid.length > 0) return { download_url: `/api/files/${fid}/download`, id: fid }
            if (typeof vid.url === 'string' && vid.url.length > 0) return { download_url: vid.url, id: vid.id }
            if (typeof vid.path === 'string' && vid.path.length > 0) return { download_url: vid.path, id: vid.id }
          }
          return null
        })
        .filter((v: any): v is { download_url?: string; id?: string } => v !== null)
    } else if (Array.isArray(apiProperty.video_ids) && apiProperty.video_ids.length > 0) {
      normalizedVideos = apiProperty.video_ids.map((fid: string) => ({ download_url: `/api/files/${fid}/download`, id: fid }))
      videosMeta = apiProperty.video_ids.map((fid: string) => ({ id: String(fid), download_url: `/api/files/${fid}/download` }))
    }

    return {
      id: apiProperty.id || apiProperty._id,
      title: apiProperty.title,
      description: apiProperty.description,
      price: apiProperty.price,
      area: apiProperty.area,
      areaUnit: apiProperty.area_unit || apiProperty.areaUnit,
      propertyType: apiProperty.type || apiProperty.propertyType,
      purpose: apiProperty.purpose || 'sale',  // New field: defaults to 'sale'
      location: apiProperty.location?.village_city || apiProperty.location || '',
      locationDetails: apiProperty.location ? {
        city: apiProperty.location.village_city || '',
        state: apiProperty.location.state || '',
        district: apiProperty.location.district || '',
        pincode: apiProperty.location.pin_code || '',
        address: `${apiProperty.location.village_city}, ${apiProperty.location.district}, ${apiProperty.location.state} ${apiProperty.location.pin_code}`,
        country: apiProperty.location.country || undefined
      } : undefined,
      images: imagesMeta, // Use metadata which has the correct structure
      imageIds: Array.isArray(apiProperty.image_ids) ? apiProperty.image_ids : undefined,
      imagesMeta,
      videos: videosMeta, // Use metadata which has the correct structure

      videoIds: Array.isArray(apiProperty.video_ids) ? apiProperty.video_ids : undefined,
      videosMeta,
      amenities: apiProperty.amenities || [],
      documents: apiProperty.documents || [],
      contactInfo: apiProperty.contact_info || apiProperty.contactInfo || {
        name: '',
        phone: '',
        email: ''
      },
      mortgageDetails: apiProperty.mortgage_details || apiProperty.mortgageDetails,
      ownerId: apiProperty.owner_id || apiProperty.ownerId,
      featured: apiProperty.featured || false,
      views: apiProperty.views || 0,
      createdAt: new Date(apiProperty.created_at || apiProperty.createdAt),
      updatedAt: new Date(apiProperty.updated_at || apiProperty.updatedAt)
    }
  }

  // Transform array of FastAPI properties
  private transformProperties(apiProperties: any): Property[] {
    // Handle different response structures
    if (!apiProperties) {
      console.warn('transformProperties: apiProperties is null or undefined')
      return []
    }
    
    // If it's already an array, use it directly
    if (Array.isArray(apiProperties)) {
      return apiProperties.map(prop => this.transformProperty(prop))
    }
    
    // If it's an object with an items property (paginated response)
    if (apiProperties.items && Array.isArray(apiProperties.items)) {
      return apiProperties.items.map((prop: any) => this.transformProperty(prop))
    }
    
    // If it's an object with a data property
    if (apiProperties.data && Array.isArray(apiProperties.data)) {
      return apiProperties.data.map((prop: any) => this.transformProperty(prop))
    }
    
    // If it's an object with a properties property
    if (apiProperties.properties && Array.isArray(apiProperties.properties)) {
      return apiProperties.properties.map((prop: any) => this.transformProperty(prop))
    }
    
    // If it's a single property object, wrap it in an array
    if (typeof apiProperties === 'object' && apiProperties.id) {
      return [this.transformProperty(apiProperties)]
    }
    
    console.warn('transformProperties: Unexpected response structure:', apiProperties)
    return []
  }

  // Utility to get NextAuth JWT token
  async getAuthHeaders(token?: string) {
    if (token) {
      return { Authorization: `Bearer ${token}` };
    }
    // fallback for client-side
    const session = await getSession();
    if (session && (session as any).token) {
      return { Authorization: `Bearer ${(session as any).token}` };
    }
    return {};
  }

  // Update makeRequest and retryRequest to include Authorization header
  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {},
    token?: string
  ): Promise<ApiResponse<T>> {
    // Ensure config is loaded for client-side requests
    await this.ensureConfigLoaded()
    
    // Build request URL in a safe way to avoid accidental double-slashes.
    // If endpoint is absolute (starts with http), use it directly.
    let url: string
    try {
      if (/^https?:\/\//i.test(endpoint)) {
        url = endpoint
      } else {
        // Use URL constructor for robust joining; base must be a full origin
        url = new URL(endpoint, this.baseUrl).toString()
      }
    } catch (e) {
      // Fallback to simple concat if URL constructor fails
      url = `${this.baseUrl}${endpoint}`.replace(/([^:])\/\/+/, "$1/")
    }
    
    console.log('[API_SERVICE][MAKE_REQUEST] Final URL:', url);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      // Handle headers properly for different content types
      const headers: Record<string, string> = {};

      // For FormData, don't set Content-Type - let browser set it with boundary
      if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
      }

      const authHeaders = await this.getAuthHeaders(token);
      Object.assign(headers, authHeaders);

      console.log('[API_SERVICE][MAKE_REQUEST] Headers:', headers);
      console.log('[API_SERVICE][MAKE_REQUEST] Body:', options.body);

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          ...headers,
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      // Handle JWT session timeout and unauthorized errors
      if (response.status === 401) {
        console.warn('JWT session expired or unauthorized.');
        // Do NOT clear token or redirect here. Let the UI handle it.
        return {
          success: false,
          error: 'Session expired. Please login again.',
          source: 'fastapi' as const,
        };
      }

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      return {
        success: true,
        data,
        source: 'fastapi' as const,
      };
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  private async retryRequest<T>(
    endpoint: string,
    options: RequestInit = {},
    token?: string
  ): Promise<ApiResponse<T>> {
    let lastError: Error | null = null;
    for (let attempt = 0; attempt <= this.retries; attempt++) {
      try {
        return await this.makeRequest<T>(endpoint, options, token);
      } catch (error) {
        lastError = error as Error;
        if (attempt === this.retries) {
          break;
        }
        // Wait before retrying (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
      }
    }
    throw lastError || new Error('Request failed after all retries');
  }

  // Properties
  async getAllProperties(token?: string): Promise<ApiResponse<Property[]>> {
    const response = await this.retryRequest<any>(`${dataSourceConfig.fastapi.endpoints.properties}?limit=100`, {}, token)
    if (response.success && response.data) {
      return {
        success: true,
        data: this.transformProperties(response.data),
        source: 'fastapi' as const
      }
    }
    return response
  }

  async getPropertyById(id: string, token?: string): Promise<ApiResponse<Property>> {
    const endpoint = dataSourceConfig.fastapi.endpoints.property.replace('{id}', id)
    const response = await this.retryRequest<any>(endpoint, {}, token)
    if (response.success && response.data) {
      return {
        success: true,
        data: this.transformProperty(response.data),
        source: 'fastapi' as const
      }
    }
    return response
  }

  async createProperty(propertyData: any, token?: string): Promise<ApiResponse<Property>> {
    console.log('[API_SERVICE][CREATE_PROPERTY] ========== START ==========');
    console.log('[API_SERVICE][CREATE_PROPERTY] Property Data:', JSON.stringify(propertyData, null, 2));
    console.log('[API_SERVICE][CREATE_PROPERTY] Token provided:', !!token);
    console.log('[API_SERVICE][CREATE_PROPERTY] Token (first 20 chars):', token?.substring(0, 20));
    console.log('[API_SERVICE][CREATE_PROPERTY] Endpoint:', dataSourceConfig.fastapi.endpoints.properties);
    console.log('[API_SERVICE][CREATE_PROPERTY] Method: POST');
    console.log('[API_SERVICE][CREATE_PROPERTY] Content-Type: application/json');
    
    const response = await this.retryRequest<any>(dataSourceConfig.fastapi.endpoints.properties, {
      method: 'POST',
      body: JSON.stringify(propertyData)
    }, token)
    
    console.log('[API_SERVICE][CREATE_PROPERTY] Response:', JSON.stringify(response, null, 2));
    console.log('[API_SERVICE][CREATE_PROPERTY] ========== END ==========');
    
    if (response.success && response.data) {
      return {
        success: true,
        data: this.transformProperty(response.data),
        source: 'fastapi' as const
      }
    }
    return response
  }

  async searchProperties(filters: {
    location?: string
    propertyType?: string
    minPrice?: number
    maxPrice?: number
    minArea?: number
    maxArea?: number
  }, token?: string): Promise<ApiResponse<Property[]>> {
    console.log('[API_SERVICE] searchProperties called with filters:', JSON.stringify(filters, null, 2));
    console.trace('[API_SERVICE] searchProperties call stack');
    
    const queryParams = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        // Map propertyType to type for backend compatibility
        const backendKey = key === 'propertyType' ? 'type' : key
        console.log('[API_SERVICE] Adding URL param:', backendKey, '=', value);
        queryParams.append(backendKey, value.toString())
      }
    })
    
    // Add limit parameter for consistency (authenticated users can get up to 100, non-auth get 25)
    queryParams.append('limit', '100')
    
    const endpoint = `${dataSourceConfig.fastapi.endpoints.properties}?${queryParams.toString()}`
    console.log('[API_SERVICE] Search Properties Endpoint:', endpoint)
    const response = await this.retryRequest<any>(endpoint, {}, token)
    if (response.success && response.data) {
      return {
        success: true,
        data: this.transformProperties(response.data),
        source: 'fastapi' as const
      }
    }
    return response
  }

  // Users
  async getUserById(id: string, token?: string): Promise<ApiResponse<User>> {
    const endpoint = dataSourceConfig.fastapi.endpoints.user.replace('{id}', id);
    const response = await this.retryRequest<any>(endpoint, {}, token);
    if (response.success && response.data) {
      return {
        success: true,
        data: transformUser(response.data),
        source: 'fastapi' as const
      };
    }
    return response;
  }

  async getUserByEmail(email: string, token?: string): Promise<ApiResponse<User>> {
    const endpoint = `${dataSourceConfig.fastapi.endpoints.users}/email/${encodeURIComponent(email)}`;
    const response = await this.retryRequest<any>(endpoint, {}, token);
    if (response.success && response.data) {
      return {
        success: true,
        data: transformUser(response.data),
        source: 'fastapi' as const
      };
    }
    return response;
  }

  async createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>, token?: string): Promise<ApiResponse<User>> {
    return await this.retryRequest<User>(dataSourceConfig.fastapi.endpoints.users, {
      method: 'POST',
      body: JSON.stringify(user)
    }, token);
  }

  async updateUser(userId: string, updateData: any, token?: string): Promise<ApiResponse<User>> {
    // If the user is authenticated with Google, prevent name modification
    // We assume a convention: updateData.authProvider or updateData.googleUser is set for Google users
    // If not, you may need to adjust this logic based on your session/user object
    if (updateData.authProvider === 'google' || updateData.googleUser === true) {
      // Remove 'name' field if present
      if ('name' in updateData) {
        delete updateData.name;
      }
    }
    const endpoint = dataSourceConfig.fastapi.endpoints.user.replace('{id}', userId);
    const response = await this.retryRequest<any>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(updateData)
    }, token);
    if (response.success && response.data) {
      return {
        success: true,
        data: transformUser(response.data),
        source: 'fastapi' as const
      };
    }
    return response;
  }

  // Property management
  async updateProperty(propertyId: string, updateData: any): Promise<ApiResponse<Property>> {
    const endpoint = dataSourceConfig.fastapi.endpoints.property.replace('{id}', propertyId)
    // Always require token for updateProperty
    const session = await getSession();
    const token = session && (session as any).token ? (session as any).token : undefined;
    const response = await this.retryRequest<any>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(updateData)
    }, token)
    if (response.success && response.data) {
      return {
        success: true,
        data: this.transformProperty(response.data),
        source: 'fastapi' as const
      }
    }
    return response
  }

  async deleteProperty(propertyId: string, token?: string): Promise<ApiResponse<boolean>> {
    const endpoint = dataSourceConfig.fastapi.endpoints.property.replace('{id}', propertyId)
    // Use provided token if available, otherwise fallback to session
    let authToken: string | undefined = token;
    if (!authToken) {
      const session = await getSession();
      if (session && (session as any).token) {
        authToken = (session as any).token;
      }
    }
    const response = await this.retryRequest<any>(endpoint, {
      method: 'DELETE'
    }, authToken)
    if (response.success) {
      return {
        success: true,
        data: true,
        source: 'fastapi' as const
      }
    }
    return response
  }

  async incrementViews(propertyId: string): Promise<ApiResponse<void>> {
    const endpoint = `${dataSourceConfig.fastapi.endpoints.property.replace('{id}', propertyId)}/views`
    const response = await this.retryRequest<any>(endpoint, {
      method: 'POST'
    })
    if (response.success) {
      return {
        success: true,
        source: 'fastapi' as const
      }
    }
    return response
  }

  async getStats(): Promise<ApiResponse<any>> {
    const endpoint = `${dataSourceConfig.fastapi.endpoints.properties}/stats`
    const response = await this.retryRequest<any>(endpoint)
    if (response.success) {
      return {
        success: true,
        data: response.data,
        source: 'fastapi' as const
      }
    }
    return response
  }

  async getUserProperties(userId: string, token?: string): Promise<ApiResponse<Property[]>> {
    const response = await this.retryRequest<any>(`${dataSourceConfig.fastapi.endpoints.properties}?owner_id=${userId}`, {}, token)
    if (response.success && response.data) {
      return {
        success: true,
        data: this.transformProperties(response.data),
        source: 'fastapi' as const
      }
    }
    return response
  }

  // Get current user profile with properties
  async getCurrentUserProfile(token?: string): Promise<ApiResponse<any>> {
    return await this.retryRequest<any>('/api/auth/me', {}, token)
  }

  // AI Search functionality
  async aiSearch(prompt: string, token?: string): Promise<ApiResponse<any>> {
    console.log('[API_SERVICE] AI Search called with prompt:', prompt, 'token present:', !!token);
    return await this.retryRequest<any>('/api/ai-search/nlp', {
      method: 'POST',
      body: JSON.stringify({ prompt })
    }, token)
  }

  // Speech-to-Text functionality
  async speechToText(audioFile: File): Promise<ApiResponse<any>> {
    const formData = new FormData()
    formData.append('file', audioFile)
    return await this.retryRequest<any>('/api/speech-to-text/', {
      method: 'POST',
      body: formData
    })
  }

  // File Upload functionality
  async uploadFile(file: File, folder: string = 'properties', propertyId?: string): Promise<ApiResponse<any>> {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', folder)
    try {
      const session = await getSession();
      const userId = (session as any)?.user?.id || (session as any)?.user?._id;
      if (userId) {
        formData.append('uploaded_by', userId);
      }
    } catch {}
    
    // Add property_id if provided
    if (propertyId) {
      formData.append('property_id', propertyId);
    }
    
  // Use single-attempt request to avoid slow exponential backoff on failures
  return await this.makeRequest<any>('/api/upload/', {
      method: 'POST',
      body: formData
    })
  }

  async uploadMultipleFiles(files: File[], folder: string = 'properties', propertyId?: string): Promise<ApiResponse<any>> {
    const formData = new FormData()
    files.forEach(file => formData.append('files', file))
    formData.append('folder', folder)
    try {
      const session = await getSession();
      const userId = (session as any)?.user?.id || (session as any)?.user?._id;
      if (userId) {
        formData.append('uploaded_by', userId);
      }
    } catch {}
    
    // Add property_id if provided
    if (propertyId) {
      formData.append('property_id', propertyId);
    }
    
  // Use single-attempt request to avoid slow exponential backoff on failures
  return await this.makeRequest<any>('/api/upload/multiple', {
      method: 'POST',
      body: formData
    })
  }

  // File Download functionality
  async getFileInfo(fileId: string): Promise<ApiResponse<any>> {
    return await this.retryRequest<any>(`/api/files/${fileId}`)
  }

  async downloadFile(fileId: string): Promise<ApiResponse<any>> {
    return await this.retryRequest<any>(`/api/files/${fileId}/download`)
  }

  // Payment functionality
  async contactAccessPayment(data: any): Promise<ApiResponse<any>> {
    return await this.retryRequest<any>('/api/payments/contact-access', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Locations
  async getCountries(token?: string): Promise<ApiResponse<Array<{ code: string; name: string }>>> {
    return await this.retryRequest<any>(dataSourceConfig.fastapi.endpoints.locations.countries, {}, token)
  }

  async getStates(countryCode: string, token?: string): Promise<ApiResponse<Array<{ code: string; name: string; country_code: string }>>> {
    // Defensive: avoid calling backend with empty country code
    if (!countryCode || countryCode.trim().length === 0) {
      console.warn('[API_SERVICE][DEBUG] getStates: empty countryCode, returning empty list without request')
      return { success: true, data: [], source: 'fastapi' as const }
    }
    const url = dataSourceConfig.fastapi.endpoints.locations.statesByCountry(countryCode)
    return await this.retryRequest<any>(url, {}, token)
  }

  async contactInfoPayment(propertyId: string, data: any): Promise<ApiResponse<any>> {
    return await this.retryRequest<any>(`/api/payments/contact-info/${propertyId}`, {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  async documentAccessPayment(data: any): Promise<ApiResponse<any>> {
    return await this.retryRequest<any>('/api/payments/document-access', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Property Documents functionality
  async getPropertyDocuments(propertyId: string): Promise<ApiResponse<any>> {
    return await this.retryRequest<any>(`/api/property-documents/${propertyId}`)
  }

  async getPropertyDocument(propertyId: string, documentId: string): Promise<ApiResponse<any>> {
    return await this.retryRequest<any>(`/api/property-documents/${propertyId}/${documentId}`)
  }
  
  async uploadPropertyDocuments(propertyId: string, files: File[], categories?: string[]): Promise<ApiResponse<any>> {
    const form = new FormData()
    for (const f of files) form.append('documents', f)
    // Send categories as comma-separated string
    if (categories && categories.length) {
      form.append('categories', categories.join(','))
    }
    // Always include auth
    const session = await getSession()
    const token = session && (session as any).token
    return await this.makeRequest(`/api/property-documents/${propertyId}`, { method: 'POST', body: form }, token)
  }

  // Delete property document
  async deletePropertyDocument(propertyId: string, documentId: string): Promise<ApiResponse<any>> {
    const session = await getSession()
    const token = session && (session as any).token
    return await this.makeRequest(`/api/property-documents/${propertyId}/${documentId}`, { method: 'DELETE' }, token)
  }

  // Featured properties
  async getFeaturedProperties(limit: number = 6): Promise<ApiResponse<Property[]>> {
    const response = await this.retryRequest<any>(`${dataSourceConfig.fastapi.endpoints.properties}?featured=true&limit=${limit}`)
    if (response.success && response.data) {
      return {
        success: true,
        data: this.transformProperties(response.data),
        source: 'fastapi' as const
      }
    }
    return response
  }

  // Get data source type
  getDataSourceType() {
    return 'fastapi'
  }

  // Generic HTTP methods for custom endpoints (e.g., admin endpoints)
  async get<T = any>(endpoint: string, token?: string): Promise<T> {
    const session = await getSession()
    const authToken = token || (session && (session as any).token)
    const response = await this.retryRequest<T>(endpoint, {}, authToken)
    if (response.success && response.data) {
      return response.data
    }
    throw new Error(response.error || 'Request failed')
  }

  async post<T = any>(endpoint: string, data?: any, token?: string): Promise<T> {
    const session = await getSession()
    const authToken = token || (session && (session as any).token)
    const response = await this.retryRequest<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined
    }, authToken)
    if (response.success && response.data) {
      return response.data
    }
    throw new Error(response.error || 'Request failed')
  }
}

// Create singleton instance
const apiService = new FastAPIService()

// Export all methods
export const getAllProperties = (token?: string) => apiService.getAllProperties(token)
export const getPropertyById = (id: string, token?: string) => apiService.getPropertyById(id, token)
export const createProperty = (propertyData: any, token?: string) => apiService.createProperty(propertyData, token)
export const searchProperties = (filters: any, token?: string) => apiService.searchProperties(filters, token)
export const getUserById = (id: string, token?: string) => apiService.getUserById(id, token)
export const getUserByEmail = (email: string, token?: string) => apiService.getUserByEmail(email, token)
export const createUser = (userData: any, token?: string) => apiService.createUser(userData, token)
export const updateUser = (userId: string, updateData: any, token?: string) => apiService.updateUser(userId, updateData, token)
export const getUserProperties = (userId: string, token?: string) => apiService.getUserProperties(userId, token)
export const getCurrentUserProfile = (token?: string) => apiService.getCurrentUserProfile(token)
export const getFeaturedProperties = (limit?: number) => apiService.getFeaturedProperties(limit)
export const updateProperty = (propertyId: string, updateData: any) => apiService.updateProperty(propertyId, updateData)
export const deleteProperty = (propertyId: string, token?: string) => apiService.deleteProperty(propertyId, token)
export const incrementViews = (propertyId: string) => apiService.incrementViews(propertyId)
export const getStats = () => apiService.getStats()
// Updated to accept token for server-side authenticated calls
export const aiSearch = (prompt: string, token?: string) => apiService.aiSearch(prompt, token)
export const speechToText = (audioFile: File) => apiService.speechToText(audioFile)
export const uploadFile = (file: File, folder?: string, propertyId?: string) => apiService.uploadFile(file, folder, propertyId)
export const uploadMultipleFiles = (files: File[], folder?: string, propertyId?: string) => apiService.uploadMultipleFiles(files, folder, propertyId)
export const getFileInfo = (fileId: string) => apiService.getFileInfo(fileId)
export const downloadFile = (fileId: string) => apiService.downloadFile(fileId)
export const contactAccessPayment = (data: any) => apiService.contactAccessPayment(data)
export const contactInfoPayment = (propertyId: string, data: any) => apiService.contactInfoPayment(propertyId, data)
export const documentAccessPayment = (data: any) => apiService.documentAccessPayment(data)
export const getPropertyDocuments = (propertyId: string) => apiService.getPropertyDocuments(propertyId)
export const getPropertyDocument = (propertyId: string, documentId: string) => apiService.getPropertyDocument(propertyId, documentId)
export const uploadPropertyDocuments = (propertyId: string, files: File[], categories?: string[]) => apiService.uploadPropertyDocuments(propertyId, files, categories)
export const deletePropertyDocument = (propertyId: string, documentId: string) => apiService.deletePropertyDocument(propertyId, documentId)
export const getCountries = (token?: string) => apiService.getCountries(token)
export const getStates = (countryCode: string, token?: string) => apiService.getStates(countryCode, token)

// Export the service instance for direct access
export default apiService

export async function getCurrentUser() {
  // Get session from NextAuth
  let sessionRes = await fetch('/api/auth/session', { credentials: 'include' })
  if (!sessionRes.ok) {
    sessionRes = await fetch('/api/auth/me', { credentials: 'include' })
    if (!sessionRes.ok) {
      return { success: false, error: 'Not authenticated', data: null }
    }
  }
  const session = await sessionRes.json()
  const email = session?.user?.email || session?.email
  if (!email) {
    return { success: false, error: 'No email in session', data: null }
  }
  // Fetch user profile from backend by email
  const userResp = await apiService.getUserByEmail(email)
  if (userResp.success && userResp.data) {
    return { success: true, data: userResp.data }
  }
  return { success: false, error: userResp.error || 'User not found', data: null }
}
