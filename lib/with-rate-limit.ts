import type { NextRequest, NextResponse } from "next/server"
import { rateLimit, getClientIdentifier, createRateLimitResponse, addRateLimitHeaders } from "./rate-limit"

export function withRateLimit<T>(handler: (request: NextRequest) => Promise<NextResponse<T>>) {
  return async (request: NextRequest): Promise<NextResponse<T>> => {
    try {
      // Get client identifier
      const identifier = getClientIdentifier(request)

      // Check rate limit
      const rateLimitResult = rateLimit(identifier)

      if (!rateLimitResult.success) {
        console.warn(`Rate limit exceeded for ${identifier}`)
        return createRateLimitResponse(rateLimitResult) as NextResponse<T>
      }

      // Execute the handler
      const response = await handler(request)

      // Add rate limit headers to successful responses
      return addRateLimitHeaders(response, rateLimitResult)
    } catch (error) {
      console.error("Rate limit middleware error:", error)
      // If rate limiting fails, allow the request to proceed
      return handler(request)
    }
  }
}
