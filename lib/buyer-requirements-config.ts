/**
 * Buyer Requirements Configuration
 * All configurable options for buyer requirements feature
 */

// Property type options - matches backend PropertyType enum
export const PROPERTY_TYPES = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "agricultural", label: "Agricultural" },
  { value: "industrial", label: "Industrial" },
] as const

// Sub-types for residential properties
export const RESIDENTIAL_SUB_TYPES = [
  { value: "plot", label: "Plot/Land" },
  { value: "house", label: "Independent House" },
  { value: "flat", label: "Flat/Apartment" },
  { value: "villa", label: "Villa" },
  { value: "farmhouse", label: "Farmhouse" },
  { value: "penthouse", label: "Penthouse" },
  { value: "studio", label: "Studio Apartment" },
] as const

// Sub-types for commercial properties
export const COMMERCIAL_SUB_TYPES = [
  { value: "office", label: "Office Space" },
  { value: "shop", label: "Shop/Showroom" },
  { value: "warehouse", label: "Warehouse" },
  { value: "industrial-plot", label: "Industrial Plot" },
  { value: "commercial-land", label: "Commercial Land" },
  { value: "mall", label: "Mall Space" },
  { value: "restaurant", label: "Restaurant Space" },
] as const

// Sub-types for agricultural properties
export const AGRICULTURAL_SUB_TYPES = [
  { value: "farmland", label: "Farmland" },
  { value: "agricultural-plot", label: "Agricultural Plot" },
  { value: "orchard", label: "Orchard" },
  { value: "plantation", label: "Plantation" },
] as const

// Sub-types for industrial properties
export const INDUSTRIAL_SUB_TYPES = [
  { value: "factory", label: "Factory" },
  { value: "industrial-shed", label: "Industrial Shed" },
  { value: "industrial-land", label: "Industrial Land" },
  { value: "manufacturing-unit", label: "Manufacturing Unit" },
] as const

// Area unit options
export const AREA_UNITS = [
  { value: "sqft", label: "Square Feet (sq ft)" },
  { value: "sqm", label: "Square Meters (sq m)" },
  { value: "acres", label: "Acres" },
  { value: "hectares", label: "Hectares" },
  { value: "bigha", label: "Bigha" },
  { value: "gaj", label: "Gaj" },
  { value: "marla", label: "Marla" },
  { value: "kanal", label: "Kanal" },
] as const

// Time to close deal options
export const TIME_TO_CLOSE_OPTIONS = [
  { value: "urgent", label: "Urgent (Within 1 month)" },
  { value: "1-3-months", label: "1-3 Months" },
  { value: "3-6-months", label: "3-6 Months" },
  { value: "6-12-months", label: "6-12 Months" },
  { value: "flexible", label: "Flexible/No Rush" },
] as const

// Verification status options
export const VERIFICATION_STATUS = {
  PENDING: "pending",
  VERIFIED: "verified",
  REJECTED: "rejected",
} as const

// Minimum description length
export const MIN_DESCRIPTION_LENGTH = 20

// Form validation rules
export const VALIDATION_RULES = {
  description: {
    minLength: MIN_DESCRIPTION_LENGTH,
    maxLength: 2000,
  },
  phone: {
    pattern: /^[0-9]{10}$/,
    message: "Please enter a valid 10-digit phone number",
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address",
  },
} as const

// Helper function to get sub-types based on property type
export const getSubTypesByPropertyType = (propertyType: string) => {
  switch (propertyType) {
    case "residential":
      return RESIDENTIAL_SUB_TYPES
    case "commercial":
      return COMMERCIAL_SUB_TYPES
    case "agricultural":
      return AGRICULTURAL_SUB_TYPES
    case "industrial":
      return INDUSTRIAL_SUB_TYPES
    default:
      return []
  }
}

// Helper function to get property type color class
export const getPropertyTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    residential: "bg-green-100 text-green-800",
    commercial: "bg-blue-100 text-blue-800",
    agricultural: "bg-yellow-100 text-yellow-800",
    industrial: "bg-purple-100 text-purple-800",
  }
  return colors[type] || "bg-gray-100 text-gray-800"
}

// Helper function to format price
export const formatPrice = (price: number | null) => {
  if (!price) return "N/A"
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`
  return `₹${price.toLocaleString("en-IN")}`
}

// Helper function to format date
export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

// Helper function to format relative date
export const formatRelativeDate = (dateString: string) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return "Today"
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  return formatDate(dateString)
}

// API endpoints configuration
export const BUYER_REQUIREMENTS_ENDPOINTS = {
  create: "/api/buyer-requirements",
  list: "/api/buyer-requirements",
  myRequirements: "/api/buyer-requirements/my-requirements",
  single: (id: string) => `/api/buyer-requirements/${id}`,
  update: (id: string) => `/api/buyer-requirements/${id}`,
  delete: (id: string) => `/api/buyer-requirements/${id}`,
  verify: "/api/buyer-requirements/verify",
  adminPending: "/api/buyer-requirements/admin/pending",
} as const

// Page routes
export const BUYER_REQUIREMENTS_ROUTES = {
  post: "/buyer-requirement",
  browse: "/buyer-requirements",
  myRequirements: "/buyer-requirements/my-requirements",
  admin: "/admin/buyer-requirements",
} as const

export type PropertyType = typeof PROPERTY_TYPES[number]["value"]
export type VerificationStatus = typeof VERIFICATION_STATUS[keyof typeof VERIFICATION_STATUS]
