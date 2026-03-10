"use client"

import { useSession } from "next-auth/react"
import { useEffect, useState } from "react"

export function DebugAuthStatus() {
  const { data: session, status } = useSession()
  const [backendHealth, setBackendHealth] = useState<string>("checking...")
  const [backendAuth, setBackendAuth] = useState<string>("not-tested")
  const [backendUrl, setBackendUrl] = useState<string>("loading...")

  useEffect(() => {
    // Get backend URL from config API
    const getBackendUrl = async () => {
      try {
        const response = await fetch('/api/config')
        if (response.ok) {
          const config = await response.json()
          console.log('[DEBUG] Backend URL from config:', config.fastApiBaseUrl)
          setBackendUrl(config.fastApiBaseUrl)
          return config.fastApiBaseUrl
        } else {
          console.error('[DEBUG] Failed to get config, status:', response.status)
        }
      } catch (error) {
        console.error('[DEBUG] Failed to get backend URL from config:', error)
      }
      setBackendUrl('') // fallback
      return ''
    }

    // Test backend health
    const testBackend = async () => {
      try {
        const baseUrl = await getBackendUrl()
        if (!baseUrl) {
          setBackendHealth(`❌ Backend URL not configured`)
          return
        }
        
        const response = await fetch(`${baseUrl}/health`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          mode: 'cors',
          credentials: 'omit', // Don't send cookies for health check
        })
        if (response.ok) {
          const data = await response.json()
          setBackendHealth(`✅ Backend healthy: ${data.status}`)
        } else {
          setBackendHealth(`❌ Backend error: ${response.status} ${response.statusText}`)
        }
      } catch (error) {
        setBackendHealth(`❌ Backend connection failed: ${error}`)
      }
    }

    // Test backend auth endpoint if user is logged in
    const testBackendAuth = async () => {
      if (session?.user?.email) {
        try {
          const baseUrl = await getBackendUrl()
          const response = await fetch(`${baseUrl}/api/auth/google-login-callback`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: session.user.email,
              name: session.user.name,
              image: session.user.image,
            }),
          })
          
          if (response.ok) {
            const data = await response.json()
            setBackendAuth(`✅ Backend auth works: ${data.access_token ? 'Token received' : 'No token'}`)
          } else {
            const errorText = await response.text()
            setBackendAuth(`❌ Backend auth failed: ${response.status} - ${errorText}`)
          }
        } catch (error) {
          setBackendAuth(`❌ Backend auth error: ${error}`)
        }
      }
    }

    testBackend()
    if (session?.user?.email) {
      testBackendAuth()
    }
  }, [session])

  if (process.env.NODE_ENV === 'production') {
    return null // Don't show debug info in production
  }

  return (
    <div className="fixed bottom-4 left-4 p-4 bg-gray-800 text-white text-xs rounded-lg max-w-md z-50">
      <h3 className="font-bold text-sm mb-2">Debug Auth Status</h3>
      <div className="space-y-1">
        <div><strong>NextAuth Status:</strong> {status}</div>
        <div><strong>User Email:</strong> {session?.user?.email || 'None'}</div>
        <div><strong>User ID:</strong> {session?.user?.id || 'None'}</div>
        <div><strong>JWT Token:</strong> {(session as any)?.token ? `${(session as any).token.substring(0, 20)}...` : 'None'}</div>
        <div><strong>Backend Health:</strong> {backendHealth}</div>
        <div><strong>Backend Auth:</strong> {backendAuth}</div>
        <div><strong>Environment:</strong> {process.env.NODE_ENV}</div>
        <div><strong>Backend URL:</strong> {backendUrl}</div>
      </div>
    </div>
  )
}