
import { NextRequest, NextResponse } from "next/server"
import { aiSearch } from "@/lib/api-service"
import { rateLimit } from "@/lib/rate-limit-static"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/config/nextauth"

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const identifier = request.ip ?? '127.0.0.1'
    const { success } = await rateLimit(identifier)
    
    if (!success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const { prompt } = body

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required and must be a string' },
        { status: 400 }
      )
    }

    // Get server session and backend JWT token
    const session = await getServerSession(authOptions)
    const token = (session as any)?.token
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }
    // Perform AI search using the API service, passing the backend JWT
    const response = await aiSearch(prompt, token)

    if (response.success && response.data) {
      return NextResponse.json({
        success: true,
        properties: response.data.properties || [],
        count: response.data.count || 0,
        prompt: response.data.prompt || prompt,
        source: response.data.source || 'fastapi'
      })
    } else {
      return NextResponse.json(
        { 
          error: 'AI search failed',
          details: response.error || 'Unknown error'
        },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('AI search error:', error)
    return NextResponse.json(
      { 
        error: 'AI search failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // Return current AI configuration
    return NextResponse.json({
      success: true,
      config: {
        provider: 'gemini',
        enabled: true
      },
      availableProviders: ['mock', 'openai', 'gemini', 'anthropic', 'custom'],
      status: 'ready'
    })
  } catch (error) {
    console.error('AI config error:', error)
    return NextResponse.json(
      { error: 'Failed to get AI configuration' },
      { status: 500 }
    )
  }
} 