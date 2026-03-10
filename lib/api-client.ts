/**
 * Secure API client with rate limiting, request signing, and abuse prevention
 */

import { rateLimiter } from './rate-limiter'

interface RequestOptions extends RequestInit {
  endpoint?: string
  skipRateLimit?: boolean
  timeout?: number
}

interface ApiResponse<T = any> {
  data?: T
  error?: string
  statusCode: number
}

class SecureApiClient {
  private readonly baseUrl: string
  private readonly defaultTimeout = 30000 // 30 seconds

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || process.env.NEXT_PUBLIC_FASTAPI_BASE_URL || ''
  }

  /**
   * Generate request signature for additional security
   */
  private generateSignature(method: string, path: string, timestamp: number): string {
    // Simple signature - in production, use HMAC with secret key
    const data = `${method}:${path}:${timestamp}`
    return btoa(data)
  }

  /**
   * Make secure API request with rate limiting
   */
  public async request<T = any>(
    path: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const {
      endpoint = 'api-default',
      skipRateLimit = false,
      timeout = this.defaultTimeout,
      ...fetchOptions
    } = options

    // Check rate limit
    if (!skipRateLimit) {
      const rateLimitCheck = rateLimiter.checkLimit(endpoint)
      
      if (!rateLimitCheck.allowed) {
        return {
          error: `Rate limit exceeded. Please try again in ${rateLimitCheck.retryAfter} seconds.`,
          statusCode: 429,
        }
      }

      // Log remaining requests for debugging
      if (process.env.NODE_ENV === 'development' && rateLimitCheck.remaining !== undefined) {
        console.log(`[Rate Limit] ${endpoint}: ${rateLimitCheck.remaining} requests remaining`)
      }
    }

    // Add security headers
    const timestamp = Date.now()
    const signature = this.generateSignature(fetchOptions.method || 'GET', path, timestamp)

    const headers = new Headers(fetchOptions.headers)
    headers.set('X-Request-Timestamp', timestamp.toString())
    headers.set('X-Request-Signature', signature)
    headers.set('Content-Type', 'application/json')

    // Create abort controller for timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeout)

    try {
      const url = path.startsWith('http') ? path : `${this.baseUrl}${path}`
      
      const response = await fetch(url, {
        ...fetchOptions,
        headers,
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      const data = await response.json()

      if (!response.ok) {
        return {
          error: data.message || data.detail || 'Request failed',
          statusCode: response.status,
        }
      }

      return {
        data,
        statusCode: response.status,
      }
    } catch (error) {
      clearTimeout(timeoutId)

      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return {
            error: 'Request timeout. Please try again.',
            statusCode: 408,
          }
        }
        return {
          error: error.message,
          statusCode: 500,
        }
      }

      return {
        error: 'An unexpected error occurred',
        statusCode: 500,
      }
    }
  }

  /**
   * GET request
   */
  public async get<T = any>(path: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: 'GET' })
  }

  /**
   * POST request
   */
  public async post<T = any>(
    path: string,
    body: any,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    })
  }

  /**
   * PUT request
   */
  public async put<T = any>(
    path: string,
    body: any,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    })
  }

  /**
   * DELETE request
   */
  public async delete<T = any>(
    path: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, { ...options, method: 'DELETE' })
  }
}

// Export singleton instance
export const apiClient = new SecureApiClient()

// Export class for custom instances
export { SecureApiClient }
