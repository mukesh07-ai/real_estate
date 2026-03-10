import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getSession } from "@/lib/session"

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const cookieStore = cookies()
    
    // Get all session-related cookies
    const userSessionCookie = cookieStore.get('user-session')
    const sessionCookie = cookieStore.get('session')
    
    // Get session library session
    const sessionLibrary = await getSession()
    
    // Parse user-session if it exists
    let userSessionData = null
    if (userSessionCookie?.value) {
      try {
        userSessionData = JSON.parse(userSessionCookie.value)
      } catch (error) {
        console.error('Error parsing user-session:', error)
      }
    }

    return NextResponse.json({
      success: true,
      sessions: {
        userSession: {
          exists: !!userSessionCookie,
          value: userSessionData,
          raw: userSessionCookie?.value ? 'present' : 'missing'
        },
        sessionLibrary: {
          exists: !!sessionLibrary,
          value: sessionLibrary,
          raw: sessionCookie?.value ? 'present' : 'missing'
        }
      },
      synchronization: {
        bothExist: !!(userSessionCookie && sessionLibrary),
        userSessionOnly: !!(userSessionCookie && !sessionLibrary),
        sessionLibraryOnly: !!(!userSessionCookie && sessionLibrary),
        neitherExist: !!(!userSessionCookie && !sessionLibrary)
      },
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Debug session error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to debug sessions',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
} 