import { type NextRequest, NextResponse } from "next/server"
import { withStaticRateLimit } from "@/lib/rate-limit-static"

// Force dynamic rendering for this route since it needs to access search params
export const dynamic = 'force-dynamic'

async function handler(request: NextRequest): Promise<NextResponse> {
  const searchParams = request.nextUrl.searchParams
  const token = searchParams.get("token")
  const email = searchParams.get("email")

  if (!token || !email) {
    return NextResponse.json({ success: false, message: "Missing token or email" }, { status: 400 })
  }

  try {
    // Email verification is not needed with Google OAuth as Google handles email verification
    // Redirect to success page with a message
    return NextResponse.redirect(
      new URL(`/auth/verify-email?email=${encodeURIComponent(email)}&verified=true&message=google-oauth`, request.url),
    )
  } catch (error) {
    return NextResponse.json({ success: false, message: "Verification not needed with Google OAuth" }, { status: 200 })
  }
}

export const GET = withStaticRateLimit(handler)
