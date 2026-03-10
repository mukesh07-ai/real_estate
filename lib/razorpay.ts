// This is a client-side utility for Razorpay integration
import { toast } from "@/hooks/use-toast"

// Get Razorpay key from environment
const RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || ""

// Types for Razorpay
interface RazorpayOptions {
  key: string
  amount: number
  currency: string
  name: string
  description: string
  order_id: string
  prefill?: {
    name?: string
    email?: string
    contact?: string
  }
  notes?: Record<string, string>
  theme?: {
    color?: string
  }
  modal?: {
    ondismiss?: () => void
  }
  handler?: (response: RazorpayResponse) => void
}

interface RazorpayResponse {
  razorpay_payment_id: string
  razorpay_order_id: string
  razorpay_signature: string
}

// Load Razorpay script
export const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    script.onload = () => resolve(true)
    script.onerror = () => {
      toast({
        title: "Payment Error",
        description: "Failed to load payment gateway. Please try again later.",
        variant: "destructive",
      })
      resolve(false)
    }
    document.body.appendChild(script)
  })
}

/**
 * Initialize Razorpay payment with automatic key injection
 */
export const initializeRazorpayPayment = async (
  options: Omit<RazorpayOptions, 'key'> & { key?: string },
  onSuccess: (response: RazorpayResponse) => void,
  onFailure: (error: any) => void,
): Promise<void> => {
  const isLoaded = await loadRazorpayScript()
  if (!isLoaded) {
    onFailure(new Error("Failed to load Razorpay SDK"))
    return
  }

  // Use provided key or fallback to environment variable
  const razorpayKey = options.key || RAZORPAY_KEY_ID
  
  if (!razorpayKey) {
    onFailure(new Error("Razorpay key not configured"))
    toast({
      title: "Configuration Error",
      description: "Payment gateway is not configured. Please contact support.",
      variant: "destructive",
    })
    return
  }

  try {
    const razorpay = new window.Razorpay({
      key: razorpayKey,
      ...options,
      handler: (response: RazorpayResponse) => {
        onSuccess(response)
      },
      modal: {
        ondismiss: () => {
          // User cancelled the payment
          onFailure(new Error("Payment cancelled by user"))
        },
        ...options.modal,
      },
      prefill: {
        ...options.prefill,
      },
      theme: {
        color: "#10b981", // Green color matching our theme
        ...options.theme,
      },
    })

    razorpay.open()
  } catch (error) {
    onFailure(error)
  }
}

// Declare global Razorpay type
declare global {
  interface Window {
    Razorpay: any
  }
}

