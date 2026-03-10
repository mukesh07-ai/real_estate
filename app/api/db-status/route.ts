import { type NextRequest, NextResponse } from "next/server"
import { withStaticRateLimit } from "@/lib/rate-limit-static"

async function handler(request: NextRequest): Promise<NextResponse> {
  try {
    // This status route now uses the FastAPI backend instead of Prisma
    return NextResponse.json({
      status: "success",
      message: "Database status route updated - using FastAPI backend",
      data: {
        note: "Prisma client has been removed from frontend",
        backend: "FastAPI",
        frontend: "Next.js with API Service",
        recommendation: "Use FastAPI backend endpoints for database operations",
      },
    })
  } catch (error) {
    console.error("Database status error:", error)
    return NextResponse.json(
      {
        status: "error",
        message: "Database status route error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export const GET = withStaticRateLimit(handler)
