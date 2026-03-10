// Property utility functions for formatting and display

/**
 * Format price in Indian currency format (lakhs, crores)
 */
export function formatPrice(price: number): string {
  if (price === 0) return 'Price on request'
  
  if (price >= 10000000) {
    // Convert to crores
    const crores = price / 10000000
    return `₹${crores.toFixed(2)} crore${crores !== 1 ? 's' : ''}`
  } else if (price >= 100000) {
    // Convert to lakhs
    const lakhs = price / 100000
    return `₹${lakhs.toFixed(2)} lakh${lakhs !== 1 ? 's' : ''}`
  } else {
    // Show in thousands
    const thousands = price / 1000
    return `₹${thousands.toFixed(0)}k`
  }
}

/**
 * Format area with appropriate unit
 */
export function formatArea(area: number, unit: string = 'sq ft'): string {
  if (area === 0) return 'Area not specified'
  
  if (unit === 'acres' || unit === 'acre') {
    return `${area.toFixed(2)} acre${area !== 1 ? 's' : ''}`
  } else if (unit === 'sq ft' || unit === 'sqft') {
    if (area >= 10000) {
      const acres = area / 43560 // Convert sq ft to acres
      return `${area.toLocaleString()} sq ft (${acres.toFixed(2)} acres)`
    } else {
      return `${area.toLocaleString()} sq ft`
    }
  } else if (unit === 'sq m' || unit === 'sqm') {
    return `${area.toLocaleString()} sq m`
  } else {
    return `${area.toLocaleString()} ${unit}`
  }
}

/**
 * Get property type display name
 */
export function getPropertyTypeDisplay(type: string): string {
  const typeMap: Record<string, string> = {
    'residential': 'Residential',
    'commercial': 'Commercial',
    'agricultural': 'Agricultural',
    'industrial': 'Industrial',
    'land': 'Land',
    'apartment': 'Apartment',
    'house': 'House',
    'villa': 'Villa',
    'office': 'Office',
    'shop': 'Shop',
    'warehouse': 'Warehouse',
    'factory': 'Factory'
  }
  
  return typeMap[type.toLowerCase()] || type.charAt(0).toUpperCase() + type.slice(1)
}

/**
 * Get property type color class for badges
 */
export function getPropertyTypeColor(type: string): string {
  const colors: Record<string, string> = {
    residential: "bg-blue-100 text-blue-800",
    commercial: "bg-purple-100 text-purple-800",
    agricultural: "bg-green-100 text-green-800",
    industrial: "bg-orange-100 text-orange-800",
    land: "bg-yellow-100 text-yellow-800",
    apartment: "bg-indigo-100 text-indigo-800",
    house: "bg-teal-100 text-teal-800",
    villa: "bg-pink-100 text-pink-800",
    office: "bg-gray-100 text-gray-800",
    shop: "bg-red-100 text-red-800",
    warehouse: "bg-amber-100 text-amber-800",
    factory: "bg-slate-100 text-slate-800"
  }
  
  return colors[type.toLowerCase()] || "bg-gray-100 text-gray-800"
}

/**
 * Get color coding for property purpose (Sale vs Rent)
 */
export function getPurposeColor(purpose: string): { bg: string; text: string; border: string } {
  const purpose_lower = (purpose || 'sale').toLowerCase()
  
  if (purpose_lower === 'rent') {
    return {
      bg: 'bg-orange-50',
      text: 'text-orange-900',
      border: 'border-orange-300'
    }
  }
  
  // Default to sale
  return {
    bg: 'bg-green-50',
    text: 'text-green-900',
    border: 'border-green-300'
  }
}

/**
 * Get badge styling for purpose
 */
export function getPurposeBadgeColor(purpose: string): string {
  const purpose_lower = (purpose || 'sale').toLowerCase()
  
  if (purpose_lower === 'rent') {
    return 'bg-orange-500 text-white hover:bg-orange-600'
  }
  
  // Default to sale
  return 'bg-green-500 text-white hover:bg-green-600'
}

/**
 * Format location display
 */
export function formatLocation(property: any): string {
  if (property.locationDetails) {
    const { city, state } = property.locationDetails
    if (city && state) {
      return `${city}, ${state}`
    } else if (city) {
      return city
    } else if (state) {
      return state
    }
  }
  
  if (property.location) {
    return property.location
  }
  
  return "Location not specified"
}

/**
 * Get property status display
 */
export function getPropertyStatus(status: string): string {
  const statusMap: Record<string, string> = {
    'active': 'Available',
    'inactive': 'Not Available',
    'sold': 'Sold',
    'rented': 'Rented',
    'pending': 'Pending',
    'under_construction': 'Under Construction'
  }
  
  return statusMap[status.toLowerCase()] || status.charAt(0).toUpperCase() + status.slice(1)
}

/**
 * Get property status color
 */
export function getPropertyStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'active': "bg-green-100 text-green-800",
    'inactive': "bg-gray-100 text-gray-800",
    'sold': "bg-red-100 text-red-800",
    'rented': "bg-blue-100 text-blue-800",
    'pending': "bg-yellow-100 text-yellow-800",
    'under_construction': "bg-orange-100 text-orange-800"
  }
  
  return colors[status.toLowerCase()] || "bg-gray-100 text-gray-800"
} 