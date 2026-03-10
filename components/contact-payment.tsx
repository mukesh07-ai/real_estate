"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { User, Phone, Mail, Lock, CheckCircle, Eye, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/hooks/use-toast"
import { initializeRazorpayPayment } from "@/lib/razorpay"
import { createPaymentOrder, verifyPayment, formatTaxBreakup } from "@/lib/payment-service"
import { useSession } from "next-auth/react"

interface ContactInfo {
  name: string
  phone: string
  email: string
}

interface ContactPaymentProps {
  propertyId: string
  contactInfo?: ContactInfo
  hasAccess: boolean
  onSuccess: () => void
  trigger?: React.ReactNode
  className?: string
}

export function ContactPayment({
  propertyId,
  contactInfo,
  hasAccess,
  onSuccess,
  trigger,
  className
}: ContactPaymentProps) {
  const router = useRouter()
  const { data: session } = useSession()
  const [isLoading, setIsLoading] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle")
  const [showPayment, setShowPayment] = useState(false)
  const [taxDetails, setTaxDetails] = useState<any>(null)

  // Get pricing from environment variables
  const basePrice = parseInt(process.env.NEXT_PUBLIC_CONTACT_ACCESS_PRICE || "250")
  const enableTax = process.env.NEXT_PUBLIC_ENABLE_TAX === "true"
  const taxRate = parseInt(process.env.NEXT_PUBLIC_TAX_RATE || "18")

  const handlePayment = async () => {
    // Check if user is logged in
    if (!session) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to unlock contact information.",
        variant: "default",
      })
      router.push('/auth/login')
      return
    }

    try {
      setIsLoading(true)
      setPaymentStatus("processing")

      // Create payment order with backend
      const order = await createPaymentOrder(
        basePrice,
        'contact',
        propertyId,
        `Contact information access for property ${propertyId}`,
        enableTax
      )

      // Store tax details for display
      setTaxDetails(order.tax_breakup)

      // Initialize Razorpay payment
      await initializeRazorpayPayment(
        {
          amount: order.amount,
          currency: order.currency,
          name: "MeriJameen - Real Estate Portal",
          description: "Access property owner contact information",
          order_id: order.order_id,
          prefill: {
            name: session?.user?.name || "",
            email: session?.user?.email || "",
          },
          notes: {
            propertyId,
            paymentType: "contact",
          },
        },
        // On success
        async (response) => {
          try {
            // Verify payment with backend
            const result = await verifyPayment({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              payment_type: "contact",
              reference_id: propertyId,
            })

            if (result.success) {
              setPaymentStatus("success")
              toast({
                title: "Payment Successful!",
                description: `Invoice #${result.invoice_number}. Contact information unlocked for 30 days.`,
                variant: "default",
              })

              // Refresh and callback
              router.refresh()
              onSuccess()
              setShowPayment(false)
            } else {
              throw new Error(result.error || "Payment verification failed")
            }
          } catch (error) {
            setPaymentStatus("error")
            toast({
              title: "Verification Error",
              description: error instanceof Error ? error.message : "Payment verification failed",
              variant: "destructive",
            })
          } finally {
            setIsLoading(false)
          }
        },
        // On failure
        (error) => {
          console.error("Payment failed:", error)
          setPaymentStatus("error")
          setIsLoading(false)
          
          // Check if it's a cancellation
          if (error?.message?.includes("cancelled")) {
            toast({
              title: "Payment Cancelled",
              description: "You cancelled the payment. Try again whenever you're ready.",
              variant: "default",
            })
          } else {
            toast({
              title: "Payment Failed",
              description: "Payment could not be completed. Please try again.",
              variant: "destructive",
            })
          }
        },
      )
    } catch (error) {
      console.error("Payment initialization error:", error)
      setPaymentStatus("error")
      setIsLoading(false)
      toast({
        title: "Payment Error",
        description: error instanceof Error ? error.message : "Failed to initialize payment",
        variant: "destructive",
      })
    }
  }

  if (hasAccess && contactInfo) {
    return (
      <Card className="bg-green-50 border-green-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 text-green-600 mb-4">
            <CheckCircle className="h-6 w-6" />
            <div>
              <h3 className="font-medium">Contact Access Granted</h3>
              <p className="text-sm text-green-700">
                You have access to contact information
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center">
              <User className="h-5 w-5 mr-3 text-green-600" />
              <div>
                <div className="font-medium">{contactInfo.name}</div>
                <div className="text-sm text-green-700">Contact Person</div>
              </div>
            </div>
            <div className="flex items-center">
              <Phone className="h-5 w-5 mr-3 text-green-600" />
              <div>
                <div className="font-medium">{contactInfo.phone}</div>
                <div className="text-sm text-green-700">Phone Number</div>
              </div>
            </div>
            <div className="flex items-center">
              <Mail className="h-5 w-5 mr-3 text-green-600" />
              <div>
                <div className="font-medium">{contactInfo.email}</div>
                <div className="text-sm text-green-700">Email Address</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (showPayment) {
    const formattedTax = taxDetails ? formatTaxBreakup(taxDetails) : null

    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-amber-500" />
            <span>Contact Information Access</span>
          </CardTitle>
          <CardDescription>
            Unlock owner contact details with secure payment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <div className="flex items-center gap-3">
                <div className="bg-muted p-2 rounded-full">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Property Contact Information</h3>
                  <p className="text-sm text-muted-foreground">
                    Owner's name, phone number, and email
                  </p>
                </div>
              </div>
            </div>

            {formattedTax && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2 text-blue-900">
                  <FileText className="h-4 w-4" />
                  Price Breakdown (GST Included)
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-800">Base Amount:</span>
                    <span className="font-medium text-blue-900">{formattedTax.baseAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-800">CGST (9%):</span>
                    <span className="font-medium text-blue-900">{formattedTax.cgst}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-800">SGST (9%):</span>
                    <span className="font-medium text-blue-900">{formattedTax.sgst}</span>
                  </div>
                  <div className="border-t border-blue-300 pt-2 mt-2 flex justify-between">
                    <span className="font-semibold text-blue-900">Total Amount:</span>
                    <span className="font-bold text-lg text-blue-900">{formattedTax.netAmount}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-lg bg-muted p-3">
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <Eye className="h-4 w-4 text-green-600" />
                What you'll get:
              </h4>
              <ul className="text-sm space-y-1">
                <li>• Property owner's full name</li>
                <li>• Direct phone number for calls</li>
                <li>• Email address for inquiries</li>
                <li>• Access valid for 30 days</li>
                <li>• GST invoice for your records</li>
              </ul>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={() => {
              setShowPayment(false)
              setPaymentStatus("idle")
            }} 
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button 
            onClick={handlePayment} 
            disabled={isLoading} 
            className="gap-2"
          >
            {isLoading ? (
              <>
                <span className="animate-spin">◌</span>
                Processing...
              </>
            ) : (
              <>Pay {formattedTax?.netAmount || `₹${basePrice}`}</>
            )}
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-amber-500" />
          <span>Contact Information</span>
        </CardTitle>
        <CardDescription>
          Unlock contact details to connect with the property owner
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-muted p-2 rounded-full">
                <User className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-medium">Property Owner</h3>
                <p className="text-sm text-muted-foreground">
                  Contact details are currently hidden
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
            <h4 className="text-sm font-medium mb-2 text-amber-900">
              Why pay for contact information?
            </h4>
            <p className="text-sm text-amber-800">
              This ensures serious buyers and protects owner privacy. Your payment includes GST and provides a valid tax invoice.
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          onClick={() => {
            if (!session) {
              router.push('/auth/login')
              return
            }
            setShowPayment(true)
          }}
          className="w-full gap-2"
          aria-label={`Unlock contact information for ${basePrice} rupees plus GST`}
        >
          <Eye className="h-4 w-4" />
          {session ? `Unlock Contact - ₹${basePrice} + GST` : 'Sign In to Unlock Contact'}
        </Button>
      </CardFooter>
    </Card>
  )
} 