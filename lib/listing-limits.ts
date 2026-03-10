import { USER_LISTING_LIMIT } from './config'

export interface ListingLimitInfo {
  current: number
  limit: number
  remaining: number
  userType: string
  hasReachedLimit: boolean
}

/**
 * Returns the max number of listings allowed for a user.
 * If userType is missing, returns the global USER_LISTING_LIMIT.
 */
export function getListingLimit(userType?: string | null): number {
  if (!userType) return USER_LISTING_LIMIT
  switch (userType.toLowerCase()) {
    case 'individual':
    case 'broker':
    case 'developer':
      return USER_LISTING_LIMIT
    default:
      return USER_LISTING_LIMIT
  }
}

/**
 * Check if a user has reached their listing limit
 */
export function hasReachedListingLimit(currentCount: number, userType: string): boolean {
  const limit = getListingLimit(userType)
  return currentCount >= limit
}

/**
 * Get listing limit information for a user
 */
export function getListingLimitInfo(currentCount: number, userType: string): ListingLimitInfo {
  const limit = getListingLimit(userType)
  const remaining = Math.max(0, limit - currentCount)
  const hasReachedLimit = currentCount >= limit

  return {
    current: currentCount,
    limit,
    remaining,
    userType,
    hasReachedLimit,
  }
}

/**
 * Get a user-friendly message about listing limits
 */
export function getListingLimitMessage(currentCount: number, userType: string): string {
  const limitInfo = getListingLimitInfo(currentCount, userType)
  
  if (limitInfo.hasReachedLimit) {
    return `You've reached the maximum of ${limitInfo.limit} listings for ${userType} accounts. To add a new listing, please delete an existing one.`
  }
  
  return `You have ${limitInfo.remaining} listing${limitInfo.remaining !== 1 ? 's' : ''} remaining out of ${limitInfo.limit} allowed for ${userType} accounts.`
}

/**
 * Validate if a user can create a new listing
 */
export function canCreateListing(currentCount: number, userType: string): boolean {
  return !hasReachedListingLimit(currentCount, userType)
} 