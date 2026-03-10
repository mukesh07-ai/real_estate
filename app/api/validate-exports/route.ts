import { type NextRequest, NextResponse } from "next/server"
import { validateExports } from "@/lib/export-validator"

export async function GET(request: NextRequest) {
  try {
    console.log("=== EXPORT VALIDATION API ===")

    const result = await validateExports()

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "All exports validated successfully",
        data: result,
        timestamp: new Date().toISOString(),
      })
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
          timestamp: new Date().toISOString(),
        },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Export validation API error:", error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
