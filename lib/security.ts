/**
 * Frontend Security Utilities
 * XSS Protection, Input Sanitization, and CSRF Token Management
 */

import DOMPurify from 'isomorphic-dompurify'

// CSRF Token Management
let csrfToken: string | null = null

/**
 * Get CSRF token from cookie or generate new one
 */
export function getCSRFToken(): string {
  if (csrfToken) return csrfToken

  // Try to get from cookie
  const cookies = document.cookie.split(';')
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=')
    if (name === 'csrf_token') {
      csrfToken = value
      return value
    }
  }

  // Generate new token if not found
  csrfToken = generateToken()
  // Store in cookie (httpOnly should be set by server)
  document.cookie = `csrf_token=${csrfToken}; path=/; SameSite=Strict`
  return csrfToken
}

/**
 * Generate a random token
 */
function generateToken(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
}

/**
 * Add CSRF token to fetch headers
 */
export function addCSRFHeaders(headers: HeadersInit = {}): HeadersInit {
  return {
    ...headers,
    'X-CSRF-Token': getCSRFToken(),
  }
}

/**
 * Sanitize HTML content to prevent XSS
 */
export function sanitizeHTML(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br'],
    ALLOWED_ATTR: ['href', 'target'],
  })
}

/**
 * Sanitize user input (for display)
 */
export function sanitizeInput(input: string): string {
  if (!input) return ''
  
  // Remove any HTML tags
  const cleaned = DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  })
  
  // Trim whitespace
  return cleaned.trim()
}

/**
 * Sanitize URL to prevent javascript: and data: URLs
 */
export function sanitizeURL(url: string): string {
  if (!url) return ''
  
  const cleaned = url.trim().toLowerCase()
  
  // Block dangerous protocols
  if (
    cleaned.startsWith('javascript:') ||
    cleaned.startsWith('data:') ||
    cleaned.startsWith('vbscript:') ||
    cleaned.startsWith('file:')
  ) {
    console.warn('Blocked potentially dangerous URL:', url)
    return '#'
  }
  
  return url.trim()
}

/**
 * Escape HTML entities
 */
export function escapeHTML(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

/**
 * Validate file before upload
 */
export interface FileValidationResult {
  valid: boolean
  error?: string
}

export function validateFile(
  file: File,
  options: {
    maxSize?: number // in bytes
    allowedTypes?: string[]
    allowedExtensions?: string[]
  } = {}
): FileValidationResult {
  const {
    maxSize = 50 * 1024 * 1024, // 50MB default
    allowedTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'image/gif',
      'application/pdf',
      'video/mp4',
    ],
    allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.pdf', '.mp4'],
  } = options

  // Check file size
  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File size exceeds ${(maxSize / (1024 * 1024)).toFixed(0)}MB limit`,
    }
  }

  // Check MIME type
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `File type '${file.type}' is not allowed`,
    }
  }

  // Check file extension
  const extension = '.' + file.name.split('.').pop()?.toLowerCase()
  if (!extension || !allowedExtensions.includes(extension)) {
    return {
      valid: false,
      error: `File extension '${extension}' is not allowed`,
    }
  }

  // Check for path traversal in filename
  if (file.name.includes('..') || file.name.includes('/') || file.name.includes('\\')) {
    return {
      valid: false,
      error: 'Invalid filename',
    }
  }

  return { valid: true }
}

/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number (basic)
 */
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/
  return phoneRegex.test(phone)
}

/**
 * Rate limiting for client-side
 */
class ClientRateLimiter {
  private requests: Map<string, number[]> = new Map()
  
  checkLimit(key: string, maxRequests: number = 10, windowMs: number = 60000): boolean {
    const now = Date.now()
    const windowStart = now - windowMs
    
    // Get existing requests for this key
    const requests = this.requests.get(key) || []
    
    // Remove old requests outside the window
    const recentRequests = requests.filter(time => time > windowStart)
    
    // Check if limit exceeded
    if (recentRequests.length >= maxRequests) {
      return false
    }
    
    // Add current request
    recentRequests.push(now)
    this.requests.set(key, recentRequests)
    
    return true
  }
  
  cleanup() {
    const now = Date.now()
    for (const [key, requests] of this.requests.entries()) {
      const recent = requests.filter(time => time > now - 60000)
      if (recent.length === 0) {
        this.requests.delete(key)
      } else {
        this.requests.set(key, recent)
      }
    }
  }
}

export const rateLimiter = new ClientRateLimiter()

// Cleanup old rate limit entries every minute
if (typeof window !== 'undefined') {
  setInterval(() => rateLimiter.cleanup(), 60000)
}

/**
 * Secure fetch wrapper with CSRF and rate limiting
 */
export async function secureFetch(
  url: string,
  options: RequestInit = {},
  rateLimitKey?: string
): Promise<Response> {
  // Check rate limit
  if (rateLimitKey && !rateLimiter.checkLimit(rateLimitKey)) {
    throw new Error('Rate limit exceeded. Please try again later.')
  }
  
  // Add CSRF token for state-changing requests
  if (options.method && !['GET', 'HEAD', 'OPTIONS'].includes(options.method.toUpperCase())) {
    options.headers = addCSRFHeaders(options.headers)
  }
  
  return fetch(url, options)
}
