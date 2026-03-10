'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface AuthErrorHandlerProps {
  error?: string | null
  onError?: (error: string) => void
}

export function AuthErrorHandler({ error, onError }: AuthErrorHandlerProps = {}) {
  const router = useRouter()

  useEffect(() => {
    // Only handle errors if error prop is provided
    if (error) {
      // Check if it's an authentication error
      const isAuthError = error.toLowerCase().includes('session expired') ||
                         error.toLowerCase().includes('authentication failed') ||
                         error.toLowerCase().includes('unauthorized') ||
                         error.toLowerCase().includes('jwt')

      if (isAuthError) {
        console.warn('Authentication error detected:', error)
        
        // Clear any stored tokens
        if (typeof window !== 'undefined') {
          localStorage.removeItem('fastapi_token')
        }
        
        // Call the onError callback if provided
        if (onError) {
          onError(error)
        }
        
        // Redirect to main page after a short delay
        setTimeout(() => {
          router.push('/')
        }, 1000)
      }
    }
  }, [error, onError, router])

  // Return null to render nothing
  return null
}

// Hook to handle authentication errors
export function useAuthErrorHandler() {
  const router = useRouter()

  const handleAuthError = (error: string) => {
    const isAuthError = error.toLowerCase().includes('session expired') ||
                       error.toLowerCase().includes('authentication failed') ||
                       error.toLowerCase().includes('unauthorized') ||
                       error.toLowerCase().includes('jwt')

    if (isAuthError) {
      console.warn('Authentication error handled:', error)
      
      // Clear any stored tokens
      if (typeof window !== 'undefined') {
        localStorage.removeItem('fastapi_token')
      }
      
      // Redirect to main page
      router.push('/')
    }
  }

  return { handleAuthError }
} 