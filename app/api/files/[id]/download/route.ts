import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/config/nextauth'
import { config as appConfig } from '@/lib/config'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params
  if (!id || id.trim().length === 0) {
    return new Response('File id is required', { status: 400 })
  }

  const backendUrl = `${appConfig.fastApiBaseUrl}/api/files/${encodeURIComponent(id)}/download`

  try {
    // Try to get session for Authorization header
    let authHeader: Record<string, string> = {}
    try {
      const session = await getServerSession(authOptions as any)
      const token = (session as any)?.token
      if (token) {
        authHeader = { Authorization: `Bearer ${token}` }
      }
    } catch {
      // no session available, continue without auth
    }

    const upstream = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        ...authHeader,
      },
      // don't send cookies cross-origin
      redirect: 'follow',
    })

    if (!upstream.ok || !upstream.body) {
      return new Response(`Failed to fetch file: ${upstream.statusText}`, { status: upstream.status })
    }

    // Forward relevant headers
    const headers = new Headers()
    const ct = upstream.headers.get('content-type')
    const cd = upstream.headers.get('content-disposition')
    const cl = upstream.headers.get('content-length')
    if (ct) headers.set('content-type', ct)
    // Force inline display for images to ensure <Image> can render
    if (cd) {
      const isImage = (ct || '').startsWith('image/')
      headers.set('content-disposition', isImage ? 'inline' : cd)
    }
    if (cl) headers.set('content-length', cl)
    // Basic caching for public images
    headers.set('cache-control', upstream.headers.get('cache-control') || 'public, max-age=3600, immutable')

    return new Response(upstream.body, { status: 200, headers })
  } catch (err: any) {
    return new Response('Proxy error: ' + (err?.message || 'unknown'), { status: 500 })
  }
}
