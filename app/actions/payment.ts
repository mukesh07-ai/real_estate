"use server"

import { revalidatePath } from "next/cache"

// Note: This file has been updated to remove Prisma dependency
// All payment operations should now use the FastAPI backend

// Create a document payment order
export async function createDocumentPaymentOrder(
  userId: string,
  documentId?: string,
  propertyId?: string,
  amount = 99,
) {
  try {
    // This function should now call the FastAPI backend for payment operations
    console.log("Payment order creation requested:", { userId, documentId, propertyId, amount })
    
    return { 
      success: false, 
      error: "Payment functions have been moved to FastAPI backend. Please use the API service instead." 
    }
  } catch (error) {
    console.error("Payment error:", error)
    return { 
      success: false, 
      error: "Payment service is now handled by FastAPI backend" 
    }
  }
}

// Verify payment and update status
export async function verifyPaymentAndUpdate(
  paymentId: string,
  razorpayPaymentId: string,
  razorpayOrderId: string,
  razorpaySignature: string,
) {
  try {
    console.log("Payment verification requested:", { paymentId, razorpayPaymentId, razorpayOrderId })
    
    return { 
      success: false, 
      error: "Payment verification has been moved to FastAPI backend. Please use the API service instead." 
    }
  } catch (error) {
    console.error("Payment verification error:", error)
    return { 
      success: false, 
      error: "Payment verification service is now handled by FastAPI backend" 
    }
  }
}

// Get user payments
export async function getUserPayments(userId: string) {
  try {
    console.log("User payments requested for:", userId)
    
    return { 
      success: false, 
      payments: [],
      error: "Payment history retrieval has been moved to FastAPI backend. Please use the API service instead." 
    }
  } catch (error) {
    console.error("Get payments error:", error)
    return { 
      success: false, 
      payments: [],
      error: "Payment history service is now handled by FastAPI backend" 
    }
  }
}

// Get payment by ID
export async function getPaymentById(paymentId: string) {
  try {
    console.log("Payment details requested for:", paymentId)
    
    return { 
      success: false, 
      payment: null,
      error: "Payment details retrieval has been moved to FastAPI backend. Please use the API service instead." 
    }
  } catch (error) {
    console.error("Get payment error:", error)
    return { 
      success: false, 
      payment: null,
      error: "Payment details service is now handled by FastAPI backend" 
    }
  }
}

// Cancel payment
export async function cancelPayment(paymentId: string) {
  try {
    console.log("Payment cancellation requested for:", paymentId)
    
    return { 
      success: false, 
      error: "Payment cancellation has been moved to FastAPI backend. Please use the API service instead." 
    }
  } catch (error) {
    console.error("Cancel payment error:", error)
    return { 
      success: false, 
      error: "Payment cancellation service is now handled by FastAPI backend" 
    }
  }
}

// Refund payment
export async function refundPayment(paymentId: string, reason?: string) {
  try {
    console.log("Payment refund requested for:", paymentId, "reason:", reason)
    
    return { 
      success: false, 
      error: "Payment refund has been moved to FastAPI backend. Please use the API service instead." 
    }
  } catch (error) {
    console.error("Refund payment error:", error)
    return { 
      success: false, 
      error: "Payment refund service is now handled by FastAPI backend" 
    }
  }
}

// Create contact payment order - use FastAPI backend instead
export async function createContactPaymentOrder(
  userId: string,
  propertyId: string,
  amount = 99
) {
  try {
    console.log("Contact payment order creation requested:", { userId, propertyId, amount })
    
    return { 
      success: false, 
      error: "Contact payment order creation has been moved to FastAPI backend. Please use the API service instead." 
    }
  } catch (error) {
    console.error("Contact payment order error:", error)
    return { 
      success: false, 
      error: "Contact payment order service is now handled by FastAPI backend" 
    }
  }
}

// Verify contact payment - use FastAPI backend instead
export async function verifyContactPayment(
  paymentId: string,
  razorpayPaymentId: string,
  razorpayOrderId: string,
  razorpaySignature: string
) {
  try {
    console.log("Contact payment verification requested:", { paymentId, razorpayPaymentId, razorpayOrderId })
    
    return { 
      success: false, 
      error: "Contact payment verification has been moved to FastAPI backend. Please use the API service instead." 
    }
  } catch (error) {
    console.error("Contact payment verification error:", error)
    return { 
      success: false, 
      error: "Contact payment verification service is now handled by FastAPI backend" 
    }
  }
}

// Check contact access - calls FastAPI backend
export async function checkContactAccess(propertyId: string) {
  try {
    const { getServerSession } = await import("next-auth/next")
    const { authOptions } = await import("@/config/nextauth")
    
    const session = await getServerSession(authOptions)
    
    if (!session) {
      // Not authenticated
      return false
    }

    const token = (session as any).token
    if (!token) {
      return false
    }

    // Make API call to check contact access
    const BACKEND_URL = process.env.NEXT_PUBLIC_FASTAPI_BASE_URL || process.env.FASTAPI_BASE_URL
    
    if (!BACKEND_URL) {
      console.error('ERROR: NEXT_PUBLIC_FASTAPI_BASE_URL environment variable is not configured')
      return false
    }
    
    const response = await fetch(`${BACKEND_URL}/api/payments/contact-info/${propertyId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })

    if (response.ok) {
      // User has access
      return true
    }
    
    if (response.status === 402) {
      // Payment required
      return false
    }
    
    // Other errors
    return false
  } catch (error) {
    console.error("Contact access check error:", error)
    return false
  }
}
