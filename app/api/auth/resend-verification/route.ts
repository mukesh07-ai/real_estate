import { type NextRequest, NextResponse } from "next/server"
import { withStaticRateLimit } from "@/lib/rate-limit-static"

async function handler(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json()
    const { email } = body

    if (!email || typeof email !== "string") {
      return NextResponse.json({ success: false, message: "Email is required" }, { status: 400 })
    }

    // Email verification is not needed with Google OAuth
    // Google handles email verification automatically
    return NextResponse.json({
      success: true,
      message: "Email verification is not needed when using Google OAuth. Google handles email verification automatically.",
    })
  } catch (error) {
    console.error("Resend verification request:", error)
    return NextResponse.json({ 
      success: false, 
      message: "Email verification is not needed with Google OAuth" 
    }, { status: 200 })
  }
}

export const POST = withStaticRateLimit(handler)
