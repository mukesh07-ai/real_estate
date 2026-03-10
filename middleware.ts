import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt' // Import getToken

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Routes that require authentication
  const protectedRoutes = ['/upload', '/profile']
  
  // Check if the current route requires authentication
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))

  if (isProtectedRoute) {
    // Get session token using NextAuth's getToken
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
    
    if (!token) {
      // Redirect to login if no valid NextAuth token
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    // Continue to protected route if authenticated
    return NextResponse.next()
  }

  // Add performance headers for static assets
  const response = NextResponse.next()
  
  if (pathname.match(/\.(js|css|woff2?|ttf|otf|eot|svg|jpg|jpeg|png|gif|webp|avif|ico)$/)) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable')
  }

  return response
}

export const config = {
  matcher: [
    '/upload/:path*',
    '/profile/:path*',
  ],
} 