/**
 * Payment Service for Razorpay Integration
 * Handles all payment-related API calls to the backend
 */

import { getSession } from "next-auth/react"

// Use environment variable for backend URL - required in production
const BACKEND_URL = process.env.NEXT_PUBLIC_FASTAPI_BASE_URL || process.env.FASTAPI_BASE_URL || 'http://localhost:8000'

// Log warning if not set in production
if (typeof process !== 'undefined' && process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_FASTAPI_BASE_URL && !process.env.FASTAPI_BASE_URL) {
  console.error('ERROR: NEXT_PUBLIC_FASTAPI_BASE_URL environment variable is required in production')
}

/**
 * Get authentication headers for API requests
 * Uses the same pattern as api-service.ts
 */
async function getAuthHeaders(): Promise<Record<string, string>> {
  const session = await getSession()
  
  if (!session) {
    throw new Error("Not authenticated. Please sign in.")
  }

  // Get token from session (same as api-service.ts)
  const token = (session as any).token
  
  if (!token) {
    throw new Error("Authentication token not found. Please sign in again.")
  }

  return {
    'Authorization': `Bearer ${token}`,
  }
}

export interface TaxBreakup {
  base_amount: number
  cgst_rate: number
  sgst_rate: number
  cgst_amount: number
  sgst_amount: number
  platform_fee: number
  total_tax: number
  net_amount: number
}

export interface PaymentOrder {
  order_id: string
  amount: number
  currency: string
  receipt: string
  tax_breakup: TaxBreakup
}

export interface PaymentVerificationData {
  razorpay_payment_id: string
  razorpay_order_id: string
  razorpay_signature: string
  payment_type: 'contact' | 'document' | 'property'
  reference_id: string
}

export interface PaymentResponse {
  success: boolean
  payment_id?: string
  invoice_number?: string
  message?: string
  amount?: number
  tax_breakup?: TaxBreakup
  payment_type?: string
  access_expires_at?: string
  error?: string
}

/**
 * Create a Razorpay payment order
 */
export async function createPaymentOrder(
  amount: number,
  paymentType: 'contact' | 'document' | 'property',
  referenceId: string,
  description?: string,
  enableTax: boolean = true
): Promise<PaymentOrder> {
  try {
    const headers = await getAuthHeaders()
    
    const response = await fetch(`${BACKEND_URL}/api/payments/create-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: JSON.stringify({
        amount,
        currency: 'INR',
        payment_type: paymentType,
        reference_id: referenceId,
        description: description || `${paymentType} payment`,
        enable_tax: enableTax,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.detail || 'Failed to create payment order')
    }

    return await response.json()
  } catch (error) {
    console.error('Create payment order error:', error)
    throw error
  }
}

/**
 * Verify Razorpay payment after successful transaction
 */
export async function verifyPayment(
  verificationData: PaymentVerificationData
): Promise<PaymentResponse> {
  try {
    const headers = await getAuthHeaders()
    
    const response = await fetch(`${BACKEND_URL}/api/payments/verify-payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: JSON.stringify(verificationData),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.detail || 'Payment verification failed')
    }

    const result = await response.json()
    return {
      success: true,
      ...result,
    }
  } catch (error) {
    console.error('Payment verification error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment verification failed',
    }
  }
}

/**
 * Get contact information (after payment verification)
 */
export async function getContactInfo(propertyId: string) {
  try {
    const headers = await getAuthHeaders()
    
    const response = await fetch(`${BACKEND_URL}/api/payments/contact-info/${propertyId}`, {
      headers,
    })

    if (!response.ok) {
      if (response.status === 402) {
        return {
          success: false,
          requiresPayment: true,
          error: 'Payment required to access contact information',
        }
      }
      const error = await response.json()
      throw new Error(error.detail || 'Failed to get contact info')
    }

    return {
      success: true,
      data: await response.json(),
    }
  } catch (error) {
    console.error('Get contact info error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get contact information',
    }
  }
}

/**
 * Get user's payment history
 */
export async function getUserPayments(skip = 0, limit = 20) {
  try {
    const headers = await getAuthHeaders()
    
    const response = await fetch(
      `${BACKEND_URL}/api/payments/user-payments?skip=${skip}&limit=${limit}`,
      { headers }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch payment history')
    }

    return await response.json()
  } catch (error) {
    console.error('Get user payments error:', error)
    throw error
  }
}

/**
 * Get specific payment details
 */
export async function getPaymentDetails(paymentId: string) {
  try {
    const headers = await getAuthHeaders()
    
    const response = await fetch(`${BACKEND_URL}/api/payments/payment/${paymentId}`, {
      headers,
    })

    if (!response.ok) {
      throw new Error('Failed to fetch payment details')
    }

    return await response.json()
  } catch (error) {
    console.error('Get payment details error:', error)
    throw error
  }
}

/**
 * Format amount for display (convert paise to rupees)
 */
export function formatAmount(amountInPaise: number): string {
  return `₹${(amountInPaise / 100).toFixed(2)}`
}

/**
 * Format tax breakup for display
 */
export function formatTaxBreakup(taxBreakup: TaxBreakup) {
  return {
    baseAmount: formatAmount(taxBreakup.base_amount),
    cgst: `${formatAmount(taxBreakup.cgst_amount)} (${taxBreakup.cgst_rate}%)`,
    sgst: `${formatAmount(taxBreakup.sgst_amount)} (${taxBreakup.sgst_rate}%)`,
    platformFee: formatAmount(taxBreakup.platform_fee),
    totalTax: formatAmount(taxBreakup.total_tax),
    netAmount: formatAmount(taxBreakup.net_amount),
  }
}
