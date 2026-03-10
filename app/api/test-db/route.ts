import { type NextRequest, NextResponse } from "next/server"
import { withStaticRateLimit } from "@/lib/rate-limit-static"

async function handler(request: NextRequest): Promise<NextResponse> {
  try {
    // This test route now uses the FastAPI backend instead of Prisma
    return NextResponse.json({
      success: true,
      message: "Database test route updated - using FastAPI backend",
      note: "Prisma client has been removed. Use FastAPI backend for database operations.",
      backend: "FastAPI",
    })
  } catch (error) {
    console.error("Database test error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Database test route error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export const GET = withStaticRateLimit(handler)
