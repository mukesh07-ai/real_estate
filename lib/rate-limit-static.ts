import { type NextRequest, NextResponse } from "next/server"

// Rate limit configuration
const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute in milliseconds
const MAX_REQUESTS = 50 // Maximum requests per window
const CLEANUP_INTERVAL = 5 * 60 * 1000 // Clean up old entries every 5 minutes

// In-memory store for rate limiting (in production, use Redis)
const requestCounts = new Map<string, { count: number; resetTime: number }>()

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now()
  for (const [key, value] of requestCounts.entries()) {
    if (now > value.resetTime) {
      requestCounts.delete(key)
    }
  }
}, CLEANUP_INTERVAL)

export interface RateLimitResult {
  success: boolean
  limit: number
  remaining: number
  resetTime: number
  retryAfter?: number
}

export function rateLimit(identifier: string): RateLimitResult {
  const now = Date.now()
  const windowStart = now
  const windowEnd = windowStart + RATE_LIMIT_WINDOW

  // Get or create rate limit entry
  let entry = requestCounts.get(identifier)

  if (!entry || now > entry.resetTime) {
    // Create new entry or reset expired entry
    entry = {
      count: 1,
      resetTime: windowEnd,
    }
    requestCounts.set(identifier, entry)

    return {
      success: true,
      limit: MAX_REQUESTS,
      remaining: MAX_REQUESTS - 1,
      resetTime: windowEnd,
    }
  }

  // Check if limit exceeded
  if (entry.count >= MAX_REQUESTS) {
    return {
      success: false,
      limit: MAX_REQUESTS,
      remaining: 0,
      resetTime: entry.resetTime,
      retryAfter: Math.ceil((entry.resetTime - now) / 1000),
    }
  }

  // Increment count
  entry.count++
  requestCounts.set(identifier, entry)

  return {
    success: true,
    limit: MAX_REQUESTS,
    remaining: MAX_REQUESTS - entry.count,
    resetTime: entry.resetTime,
  }
}

// Static-compatible client identifier (doesn't use request.headers)
export function getStaticClientIdentifier(): string {
  // Use a static identifier for static generation
  return "static-client"
}

export function createRateLimitResponse(result: RateLimitResult): NextResponse {
  const response = NextResponse.json(
    {
      error: "Too Many Requests",
      message: `Rate limit exceeded. Maximum ${result.limit} requests per minute.`,
      retryAfter: result.retryAfter,
    },
    { status: 429 },
  )

  // Add rate limit headers
  response.headers.set("X-RateLimit-Limit", result.limit.toString())
  response.headers.set("X-RateLimit-Remaining", result.remaining.toString())
  response.headers.set("X-RateLimit-Reset", result.resetTime.toString())

  if (result.retryAfter) {
    response.headers.set("Retry-After", result.retryAfter.toString())
  }

  return response
}

export function addRateLimitHeaders(response: NextResponse, result: RateLimitResult): NextResponse {
  response.headers.set("X-RateLimit-Limit", result.limit.toString())
  response.headers.set("X-RateLimit-Remaining", result.remaining.toString())
  response.headers.set("X-RateLimit-Reset", result.resetTime.toString())
  return response
}

// Static-compatible rate limit wrapper
export function withStaticRateLimit<T>(handler: (request: NextRequest) => Promise<NextResponse<T>>) {
  return async (request: NextRequest): Promise<NextResponse<T> | NextResponse> => {
    try {
      // Use static identifier for static generation
      const identifier = getStaticClientIdentifier()

      // Check rate limit
      const rateLimitResult = rateLimit(identifier)

      if (!rateLimitResult.success) {
        console.warn(`Rate limit exceeded for ${identifier}`)
        return createRateLimitResponse(rateLimitResult) as any
      }

      // Execute the handler
      const response = await handler(request)

      // Add rate limit headers to successful responses
      return addRateLimitHeaders(response, rateLimitResult)
    } catch (error) {
      console.error("Static rate limit middleware error:", error)
      // If rate limiting fails, allow the request to proceed
      return handler(request)
    }
  }
} 