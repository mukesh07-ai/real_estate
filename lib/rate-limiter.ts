/**
 * Client-side rate limiter to prevent abuse and DDoS attacks
 * Uses localStorage to track request counts per endpoint
 */

interface RateLimitConfig {
  maxRequests: number
  windowMs: number
  blockDurationMs?: number
}

interface RateLimitEntry {
  count: number
  resetTime: number
  blockedUntil?: number
}

// Get rate limit config from environment variables with fallback defaults
const getEnvNumber = (key: string, defaultValue: number): number => {
  const value = process.env[key]
  return value ? parseInt(value, 10) : defaultValue
}

const DEFAULT_CONFIGS: Record<string, RateLimitConfig> = {
  'ai-search': { 
    maxRequests: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_MAX', 5),
    windowMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_WINDOW_MS', 60000),
    blockDurationMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_BLOCK_MS', 300000)
  },
  'search': { 
    maxRequests: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_SEARCH_MAX', 30),
    windowMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_SEARCH_WINDOW_MS', 60000),
    blockDurationMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_SEARCH_BLOCK_MS', 120000)
  },
  'contact': { 
    maxRequests: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_CONTACT_MAX', 3),
    windowMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_CONTACT_WINDOW_MS', 300000),
    blockDurationMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_CONTACT_BLOCK_MS', 600000)
  },
  'upload': { 
    maxRequests: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_UPLOAD_MAX', 5),
    windowMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_UPLOAD_WINDOW_MS', 300000),
    blockDurationMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_UPLOAD_BLOCK_MS', 900000)
  },
  'property-view': { 
    maxRequests: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_PROPERTY_VIEW_MAX', 100),
    windowMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_PROPERTY_VIEW_WINDOW_MS', 60000)
  },
  'api-default': { 
    maxRequests: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_API_DEFAULT_MAX', 60),
    windowMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_API_DEFAULT_WINDOW_MS', 60000),
    blockDurationMs: getEnvNumber('NEXT_PUBLIC_RATE_LIMIT_API_DEFAULT_BLOCK_MS', 180000)
  },
}

class RateLimiter {
  private storageKey = 'rate_limiter_v1'

  private getStorage(): Record<string, RateLimitEntry> {
    try {
      const data = localStorage.getItem(this.storageKey)
      return data ? JSON.parse(data) : {}
    } catch {
      return {}
    }
  }

  private setStorage(data: Record<string, RateLimitEntry>): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data))
    } catch {
      // Storage full or disabled
    }
  }

  /**
   * Check if request is allowed and increment counter
   * @param endpoint - Endpoint identifier (e.g., 'ai-search', 'contact')
   * @param customConfig - Optional custom rate limit config
   * @returns Object with allowed flag and retry info
   */
  public checkLimit(
    endpoint: string,
    customConfig?: RateLimitConfig
  ): { allowed: boolean; retryAfter?: number; remaining?: number; resetAt?: number } {
    const config = customConfig || DEFAULT_CONFIGS[endpoint] || DEFAULT_CONFIGS['api-default']
    const now = Date.now()
    const storage = this.getStorage()
    const entry = storage[endpoint]

    // Check if currently blocked
    if (entry?.blockedUntil && entry.blockedUntil > now) {
      return {
        allowed: false,
        retryAfter: Math.ceil((entry.blockedUntil - now) / 1000),
      }
    }

    // Initialize or reset if window expired
    if (!entry || entry.resetTime <= now) {
      storage[endpoint] = {
        count: 1,
        resetTime: now + config.windowMs,
      }
      this.setStorage(storage)
      return {
        allowed: true,
        remaining: config.maxRequests - 1,
        resetAt: now + config.windowMs,
      }
    }

    // Increment counter
    entry.count++

    // Check if limit exceeded
    if (entry.count > config.maxRequests) {
      // Block the endpoint if blockDuration is configured
      if (config.blockDurationMs) {
        entry.blockedUntil = now + config.blockDurationMs
      }
      this.setStorage(storage)
      return {
        allowed: false,
        retryAfter: config.blockDurationMs
          ? Math.ceil(config.blockDurationMs / 1000)
          : Math.ceil((entry.resetTime - now) / 1000),
      }
    }

    this.setStorage(storage)
    return {
      allowed: true,
      remaining: config.maxRequests - entry.count,
      resetAt: entry.resetTime,
    }
  }

  /**
   * Reset rate limit for specific endpoint (for testing or manual reset)
   */
  public reset(endpoint: string): void {
    const storage = this.getStorage()
    delete storage[endpoint]
    this.setStorage(storage)
  }

  /**
   * Clear all rate limit data
   */
  public clearAll(): void {
    try {
      localStorage.removeItem(this.storageKey)
    } catch {
      // Ignore
    }
  }

  /**
   * Get current status for an endpoint
   */
  public getStatus(endpoint: string): RateLimitEntry | null {
    const storage = this.getStorage()
    return storage[endpoint] || null
  }
}

// Singleton instance
export const rateLimiter = new RateLimiter()

/**
 * Hook for rate limiting in React components
 */
export function useRateLimiter(endpoint: string, config?: RateLimitConfig) {
  const checkLimit = () => rateLimiter.checkLimit(endpoint, config)
  const reset = () => rateLimiter.reset(endpoint)
  const getStatus = () => rateLimiter.getStatus(endpoint)

  return { checkLimit, reset, getStatus }
}
