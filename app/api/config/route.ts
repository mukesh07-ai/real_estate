import { NextResponse } from 'next/server'
import { env } from '@/lib/env-validation'

export async function GET() {
  // Remove trailing slash from FASTAPI_BASE_URL to prevent double slashes in API calls
  const baseUrl = env.FASTAPI_BASE_URL.replace(/\/$/, '')
  
  return NextResponse.json({
    fastApiBaseUrl: baseUrl,
    environment: env.NODE_ENV,
    nextAuthUrl: env.NEXTAUTH_URL,
  })
}