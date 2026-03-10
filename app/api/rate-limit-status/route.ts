import { type NextRequest, NextResponse } from "next/server"
import { getStaticClientIdentifier } from "@/lib/rate-limit-static"
import { withStaticRateLimit } from "@/lib/rate-limit-static"

async function handler(request: NextRequest) {
  const identifier = getStaticClientIdentifier()

  return NextResponse.json({
    success: true,
    message: "Rate limit status",
    data: {
      identifier,
      timestamp: new Date().toISOString(),
      rateLimitInfo: "Check response headers for rate limit details",
    },
  })
}

export const GET = withStaticRateLimit(handler)
