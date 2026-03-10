// Configuration for Real Estate Portal
// This file controls whether to use FastAPI backend or mock data

export interface AppConfig {
  // Data Source Configuration
  useFastAPI: boolean
  
  // FastAPI Configuration
  fastApiBaseUrl: string
  apiTimeout: number
  apiRetries: number
  
  // Feature Flags
  enableCaching: boolean
  enableDebug: boolean
  
  // Database Configuration
  databaseType: 'mongodb' | 'postgresql'
  mongodbUri: string
  
  // Payment Configuration
  razorpayKeyId: string
  razorpayKeySecret: string
  
  // File Upload Configuration
  maxFileSize: number
  allowedFileTypes: string[]
  uploadPath: string
  
  // Listing Limits Configuration
  listingLimits: {
    individual: number
    broker: number
    developer: number
    default: number
  }

  // Document Preview Configuration
  documentPreview: {
    // Duration in milliseconds for which a document can be previewed
    previewDuration: number
  }
}

// Default configuration
const defaultConfig: AppConfig = {
  // Data Source Configuration
  useFastAPI: true, // Always use FastAPI
  
  // FastAPI Configuration
  // Always use FASTAPI_BASE_URL from environment file (.env.local or .env.production)
  fastApiBaseUrl: process.env.FASTAPI_BASE_URL?.replace(/\/$/, '') || '',
  apiTimeout: parseInt(process.env.API_TIMEOUT || '10000'),
  apiRetries: parseInt(process.env.API_RETRIES || '3'),
  
  // Feature Flags
  enableCaching: process.env.ENABLE_CACHING === 'true',
  enableDebug: process.env.NODE_ENV === 'development',
  
  // Database Configuration
  databaseType: (process.env.DATABASE_TYPE as 'mongodb' | 'postgresql') || 'mongodb',
  mongodbUri: process.env.MONGODB_URI || '',
  
  // Payment Configuration
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || '',
  
  // File Upload Configuration
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'), // 10MB
  allowedFileTypes: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp,application/pdf').split(','),
  uploadPath: process.env.UPLOAD_PATH || './public/uploads',
  
  // Listing Limits Configuration
  listingLimits: {
    individual: parseInt(process.env.LISTING_LIMIT_INDIVIDUAL || '5'),
    broker: parseInt(process.env.LISTING_LIMIT_BROKER || '20'),
    developer: parseInt(process.env.LISTING_LIMIT_DEVELOPER || '50'),
    default: parseInt(process.env.LISTING_LIMIT_DEFAULT || '3')
  },

  // Document Preview Configuration
  documentPreview: {
    // Allow overriding via env vars (prefer NEXT_PUBLIC_* for client usage)
    previewDuration: parseInt(
      process.env.NEXT_PUBLIC_DOCUMENT_PREVIEW_MS ||
      process.env.DOCUMENT_PREVIEW_MS ||
      '10000' // default 10s
    )
  }
}

// Configuration presets for different environments
export const configPresets = {
  // Development with FastAPI backend
  development: {
    ...defaultConfig,
    useFastAPI: true,
    enableDebug: true,
    enableCaching: false
  },
  
  // Production with FastAPI only
  production: {
    ...defaultConfig,
    useFastAPI: true,
    enableDebug: false,
    enableCaching: true
  },
  
  // Testing with FastAPI
  testing: {
    ...defaultConfig,
    useFastAPI: true,
    enableDebug: true,
    enableCaching: false
  }
}

// Get current configuration based on environment
export function getConfig(): AppConfig {
  const env = process.env.NODE_ENV || ''
  const preset = process.env.CONFIG_PRESET || 'development' // Default to development with FastAPI
  
  if (preset in configPresets) {
    return configPresets[preset as keyof typeof configPresets]
  }
  
  return defaultConfig
}

// Export the current configuration
export const config = getConfig()

// Helper functions to check configuration
export const isFastAPIEnabled = () => config.useFastAPI
export const isDebugEnabled = () => config.enableDebug
export const isCachingEnabled = () => config.enableCaching

// Get data source type
export const getDataSourceType = (): 'fastapi' => {
  return 'fastapi'
}

// Validate configuration
export function validateConfig(): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (config.useFastAPI && !config.fastApiBaseUrl) {
    errors.push('FASTAPI_BASE_URL is required when USE_FASTAPI is true')
  }
  
  if (config.databaseType === 'mongodb' && !config.mongodbUri) {
    errors.push('MONGODB_URI is required when using MongoDB')
  }
  
  if (config.apiTimeout < 1000) {
    errors.push('API_TIMEOUT must be at least 1000ms')
  }
  
  if (config.apiRetries < 0) {
    errors.push('API_RETRIES must be non-negative')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// API Endpoints configuration
export const API_ENDPOINTS = {
  // Properties
  properties: '/api/properties',
  property: (id: string) => `/api/properties/${id}`,
  searchProperties: '/api/properties',
  userProperties: (userId: string) => `/api/properties/user/${userId}`,
  
  // Users
  users: '/api/users',
  user: (id: string) => `/api/users/${id}`,
  
  // Authentication
  login: '/api/auth/login',
  register: '/api/auth/register',
  logout: '/api/auth/logout',
  session: '/api/auth/me',
  refresh: '/api/auth/refresh',
  
  // File Upload
  upload: '/api/upload',
  
  // Health Check
  health: '/health'
}

// Helper function to get full API URL
export function getApiUrl(endpoint: string): string {
  return `${config.fastApiBaseUrl}${endpoint}`
}

// Configuration for different data sources
export const dataSourceConfig = {
  fastapi: {
    baseUrl: config.fastApiBaseUrl,
    timeout: config.apiTimeout,
    retries: config.apiRetries,
    endpoints: {
      properties: '/api/properties',
      property: '/api/properties/{id}',
      search: '/api/properties/search',
      users: '/api/users',
      user: '/api/users/{id}',
      locations: {
        countries: '/api/locations/countries',
        statesByCountry: (code: string) => code && code.trim().length > 0
          ? `/api/locations/states?country_code=${code}`
          : `/api/locations/states`,
      },
      auth: {
        login: '/api/auth/login',
        register: '/api/auth/register',
        logout: '/api/auth/logout',
        session: '/api/auth/session',
        refresh: '/api/auth/refresh'
      },
      upload: '/api/upload',
      health: '/health'
    }
  }
}

// Export configuration for use in other files
export default config 

export const USER_LISTING_LIMIT = Number(process.env.NEXT_PUBLIC_USER_LISTING_LIMIT || process.env.USER_LISTING_LIMIT || 5) 