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

export function getClientIdentifier(request: NextRequest): string {
  // Try to get IP address from various headers
  const forwarded = request.headers.get("x-forwarded-for")
  const realIp = request.headers.get("x-real-ip")
  const cfConnectingIp = request.headers.get("cf-connecting-ip")

  let ip = forwarded?.split(",")[0] || realIp || cfConnectingIp || "unknown"

  // Fallback to user agent if IP is not available
  if (ip === "unknown") {
    const userAgent = request.headers.get("user-agent") || "unknown"
    ip = `ua-${Buffer.from(userAgent).toString("base64").slice(0, 16)}`
  }

  return ip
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
