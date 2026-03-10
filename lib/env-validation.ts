/**
 * Environment variable validation and configuration
 * Ensures all required environment variables are present and properly formatted
 */

interface RequiredEnvVars {
  NEXTAUTH_SECRET: string
  NEXTAUTH_URL: string
  GOOGLE_CLIENT_ID: string
  GOOGLE_CLIENT_SECRET: string
  FASTAPI_BASE_URL: string
}

interface OptionalEnvVars {
  NODE_ENV: string
}

const requiredEnvVars = {
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
  NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  FASTAPI_BASE_URL: process.env.FASTAPI_BASE_URL,
} as const

const optionalEnvVars = {
  NODE_ENV: process.env.NODE_ENV || 'development',
} as const

export function validateEnvironment(): RequiredEnvVars & OptionalEnvVars {
  const missing = Object.entries(requiredEnvVars)
    .filter(([key, value]) => !value)
    .map(([key]) => key)

  if (missing.length > 0) {
    console.error('[ENV] Missing required environment variables:', missing)
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
  }

  // Validate URL formats
  if (requiredEnvVars.NEXTAUTH_URL && !isValidUrl(requiredEnvVars.NEXTAUTH_URL)) {
    throw new Error('NEXTAUTH_URL must be a valid URL')
  }

  if (requiredEnvVars.FASTAPI_BASE_URL && !isValidUrl(requiredEnvVars.FASTAPI_BASE_URL)) {
    throw new Error('FASTAPI_BASE_URL must be a valid URL')
  }

  console.log('[ENV] Environment validation passed')
  console.log('[ENV] NEXTAUTH_URL:', requiredEnvVars.NEXTAUTH_URL)
  console.log('[ENV] FASTAPI_BASE_URL:', requiredEnvVars.FASTAPI_BASE_URL)
  console.log('[ENV] NODE_ENV:', optionalEnvVars.NODE_ENV)

  return {
    NEXTAUTH_SECRET: requiredEnvVars.NEXTAUTH_SECRET!,
    NEXTAUTH_URL: requiredEnvVars.NEXTAUTH_URL!,
    GOOGLE_CLIENT_ID: requiredEnvVars.GOOGLE_CLIENT_ID!,
    GOOGLE_CLIENT_SECRET: requiredEnvVars.GOOGLE_CLIENT_SECRET!,
    FASTAPI_BASE_URL: requiredEnvVars.FASTAPI_BASE_URL!,
    NODE_ENV: optionalEnvVars.NODE_ENV,
  }
}

function isValidUrl(string: string): boolean {
  try {
    new URL(string)
    return true
  } catch (_) {
    return false
  }
}

export const env = validateEnvironment()