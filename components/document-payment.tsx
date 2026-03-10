"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { FileText, Lock, CheckCircle, FileCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/hooks/use-toast"
import { createDocumentPaymentOrder, verifyPayment } from "@/app/actions/payment"
import { initializeRazorpayPayment } from "@/lib/razorpay"

interface Document {
  id: string
  name: string
  url: string
  type: string
  category?: string
}

interface DocumentPaymentProps {
  propertyId: string
  documents: Document[]
  hasAccess: boolean
  singleDocumentId?: string
  onSuccess: () => void
  userId?: string
}

export function DocumentPayment({
  propertyId,
  documents,
  hasAccess,
  singleDocumentId,
  onSuccess,
  userId,
}: DocumentPaymentProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle")

  const isSingleDocument = !!singleDocumentId
  const documentToView = isSingleDocument ? documents.find((doc) => doc.id === singleDocumentId) : null
  
  // Get pricing from environment variables
  const documentAccessPrice = parseInt(process.env.NEXT_PUBLIC_DOCUMENT_ACCESS_PRICE || "500")
  const enableTax = process.env.NEXT_PUBLIC_ENABLE_TAX === "true"
  const price = isSingleDocument ? 99 : documentAccessPrice

  const handlePayment = async () => {
    try {
      setIsLoading(true)
      setPaymentStatus("processing")

      // Create order
      const order = await createDocumentPaymentOrder(propertyId, singleDocumentId, userId)

      // Initialize Razorpay
      initializeRazorpayPayment(
        {
          key: "rzp_test_YourTestKey", // Replace with your Razorpay key
          amount: order.amount,
          currency: order.currency,
          name: "Rural Real Estate Portal",
          description: isSingleDocument
            ? `Access to document: ${documentToView?.name}`
            : `Access to all ${documents.length} documents`,
          order_id: order.id,
          prefill: {
            name: "",
            email: "",
            contact: "",
          },
          notes: {
            propertyId,
            documentId: singleDocumentId || "all",
          },
        },
        // On success
        async (response) => {
          try {
            // Verify payment
            const result = await verifyPayment(
              response.razorpay_payment_id,
              response.razorpay_order_id,
              response.razorpay_signature,
              propertyId,
              singleDocumentId ? [singleDocumentId] : ["all"],
              userId || "guest",
            )

            if (result.success) {
              setPaymentStatus("success")
              toast({
                title: "Payment Successful",
                description: result.message,
                variant: "default",
              })

              // Refresh the page to update document access
              router.refresh()
              onSuccess()
            } else {
              setPaymentStatus("error")
              toast({
                title: "Payment Failed",
                description: result.message,
                variant: "destructive",
              })
            }
          } catch (error) {
            setPaymentStatus("error")
            toast({
              title: "Verification Error",
              description: "An error occurred while verifying your payment.",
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
          toast({
            title: "Payment Failed",
            description: "An error occurred during payment. Please try again.",
            variant: "destructive",
          })
        },
      )
    } catch (error) {
      console.error("Payment initialization error:", error)
      setPaymentStatus("error")
      setIsLoading(false)
      toast({
        title: "Payment Error",
        description: "Failed to initialize payment. Please try again later.",
        variant: "destructive",
      })
    }
  }

  if (hasAccess) {
    return (
      <Card className="bg-green-50 border-green-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 text-green-600">
            <CheckCircle className="h-6 w-6" />
            <div>
              <h3 className="font-medium">Document Access Granted</h3>
              <p className="text-sm text-green-700">
                You have access to {isSingleDocument ? "this document" : "all documents"}.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-amber-500" />
          <span>Document Access Required</span>
        </CardTitle>
        <CardDescription>
          {isSingleDocument ? "Pay to view this document" : "Pay to unlock all property documents"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="upi" className="w-full">
          <TabsList className="grid w-full grid-cols-1">
            <TabsTrigger value="upi">UPI Payment</TabsTrigger>
          </TabsList>
          <TabsContent value="upi" className="space-y-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-muted p-2 rounded-full">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">
                    {isSingleDocument ? documentToView?.name : `All ${documents.length} Documents`}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {isSingleDocument
                      ? "Single document access"
                      : `Includes all ${documents.length} property documents`}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold">₹{price}</p>
                <p className="text-xs text-muted-foreground">One-time payment</p>
              </div>
            </div>

            <div className="rounded-lg bg-muted p-3">
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-green-600" />
                What you'll get:
              </h4>
              <ul className="text-sm space-y-1">
                <li>• {isSingleDocument ? "View and download this document" : "View and download all documents"}</li>
                <li>• Access for 7 days</li>
                <li>• Secure UPI payment</li>
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button onClick={handlePayment} disabled={isLoading || paymentStatus === "success"} className="gap-2">
          {isLoading ? (
            <>
              <span className="animate-spin">◌</span>
              Processing...
            </>
          ) : (
            <>Pay ₹{price} with UPI</>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
