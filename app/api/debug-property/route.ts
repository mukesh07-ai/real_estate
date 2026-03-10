import { type NextRequest, NextResponse } from "next/server"
import { withStaticRateLimit } from "@/lib/rate-limit-static"

// Force dynamic rendering for this debug route
export const dynamic = 'force-dynamic'

async function handler(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json()
    console.log("=== DEBUG PROPERTY CREATION ===")
    console.log("Request body:", JSON.stringify(body, null, 2))

    // This debug route now uses the FastAPI backend instead of Prisma
    return NextResponse.json({
      success: true,
      message: "Debug route is now using FastAPI backend - Prisma removed",
      data: {
        note: "This route has been updated to remove Prisma dependencies",
        backend: "FastAPI",
        frontend: "Next.js with API Service",
      },
    })
  } catch (error) {
    console.error("=== DEBUG ERROR ===")
    console.error("Error details:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Debug route error",
        details:
          error instanceof Error
            ? {
                message: error.message,
                name: error.name,
              }
            : error,
      },
      { status: 500 },
    )
  }
}

export const POST = withStaticRateLimit(handler)
