"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, CheckCircle, AlertCircle, DollarSign, FileText, User } from "lucide-react"
import { formatDate, formatCurrency } from "@/lib/utils"

interface TaxBreakup {
  base_amount: number
  cgst_rate: number
  sgst_rate: number
  cgst_amount: number
  sgst_amount: number
  platform_fee: number
  total_tax: number
  net_amount: number
}

interface Payment {
  id: string
  amount: number
  currency: string
  status: "success" | "failed" | "pending"
  payment_type: string
  reference_id: string
  invoice_number: string
  tax_breakup: TaxBreakup
  payment_method: string
  created_at: string
  payment_verified: boolean
  access_expires_at?: string
}

interface PaymentStatusProps {
  payment?: Payment
  orderId?: string
  orderStatus?: "pending" | "processing" | "success" | "error"
  taxBreakup?: TaxBreakup
  showDetails?: boolean
}

export function PaymentStatus({
  payment,
  orderId,
  orderStatus = "pending",
  taxBreakup,
  showDetails = true,
}: PaymentStatusProps) {
  const [isExpanded, setIsExpanded] = useState(showDetails)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-600" />
      case "failed":
      case "error":
        return <AlertCircle className="h-5 w-5 text-red-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-50 border-green-200"
      case "pending":
        return "bg-yellow-50 border-yellow-200"
      case "failed":
      case "error":
        return "bg-red-50 border-red-200"
      default:
        return "bg-gray-50 border-gray-200"
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "success":
        return "default"
      case "pending":
        return "secondary"
      case "failed":
      case "error":
        return "destructive"
      default:
        return "outline"
    }
  }

  // Show order creation status
  if (orderId && !payment) {
    return (
      <Card className={`border ${getStatusColor(orderStatus)}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getStatusIcon(orderStatus)}
              <div>
                <CardTitle className="text-lg">Order Created</CardTitle>
                <CardDescription>Awaiting payment</CardDescription>
              </div>
            </div>
            <Badge variant={getStatusBadgeVariant(orderStatus)}>
              {orderStatus.charAt(0).toUpperCase() + orderStatus.slice(1)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-600">Order ID</p>
              <p className="text-sm font-mono text-gray-900 break-all">{orderId}</p>
            </div>
            {taxBreakup && (
              <div>
                <p className="text-sm font-medium text-gray-600">Amount</p>
                <p className="text-lg font-semibold text-gray-900">
                  ₹{(taxBreakup.net_amount / 100).toFixed(2)}
                </p>
              </div>
            )}
          </div>

          {taxBreakup && (
            <div className="border-t pt-3 space-y-2">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                {isExpanded ? "Hide" : "Show"} Tax Details
              </button>
              {isExpanded && (
                <div className="bg-white rounded p-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Base Amount</span>
                    <span className="font-medium">₹{(taxBreakup.base_amount / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">CGST (9%)</span>
                    <span className="font-medium">₹{(taxBreakup.cgst_amount / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">SGST (9%)</span>
                    <span className="font-medium">₹{(taxBreakup.sgst_amount / 100).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total Amount</span>
                    <span>₹{(taxBreakup.net_amount / 100).toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  // Show completed payment status
  if (payment) {
    return (
      <Card className={`border ${getStatusColor(payment.status)}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getStatusIcon(payment.status)}
              <div>
                <CardTitle className="text-lg">
                  {payment.status === "success"
                    ? "Payment Successful"
                    : payment.status === "pending"
                      ? "Payment Pending"
                      : "Payment Failed"}
                </CardTitle>
                <CardDescription>
                  {payment.payment_type === "contact"
                    ? "Contact information access"
                    : payment.payment_type === "document"
                      ? "Document access"
                      : "Property listing"}
                </CardDescription>
              </div>
            </div>
            <Badge variant={getStatusBadgeVariant(payment.status)}>
              {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="tax">Tax Breakdown</TabsTrigger>
              <TabsTrigger value="access">Access</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Invoice Number</p>
                  <p className="text-sm font-mono font-semibold text-gray-900">
                    {payment.invoice_number}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Payment Date</p>
                  <p className="text-sm text-gray-900">{formatDate(payment.created_at)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Amount Paid</p>
                  <p className="text-lg font-semibold text-gray-900">
                    ₹{(payment.amount / 100).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Payment Method</p>
                  <p className="text-sm capitalize text-gray-900">{payment.payment_method || "N/A"}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-600">Reference ID</p>
                  <p className="text-sm font-mono text-gray-900 break-all">{payment.reference_id}</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded p-3">
                <div className="flex gap-2">
                  <FileText className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-900">
                    <p className="font-medium">Payment Verified</p>
                    <p className="text-xs">Your payment signature has been verified with Razorpay</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="tax" className="space-y-4 mt-4">
              <div className="space-y-3 bg-gray-50 rounded p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Base Amount</span>
                  <span className="font-medium">
                    ₹{(payment.tax_breakup.base_amount / 100).toFixed(2)}
                  </span>
                </div>
                <div className="border-t pt-3 space-y-2">
                  <p className="text-sm font-medium text-gray-600 mb-2">GST Breakdown (18%)</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">CGST (9%)</span>
                    <span>₹{(payment.tax_breakup.cgst_amount / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">SGST (9%)</span>
                    <span>₹{(payment.tax_breakup.sgst_amount / 100).toFixed(2)}</span>
                  </div>
                </div>
                <div className="border-t pt-3 flex justify-between font-semibold">
                  <span>Total Tax</span>
                  <span>₹{(payment.tax_breakup.total_tax / 100).toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg font-bold text-green-600">
                  <span>Total Amount</span>
                  <span>₹{(payment.tax_breakup.net_amount / 100).toFixed(2)}</span>
                </div>
              </div>

              <p className="text-xs text-gray-500">
                * All prices are in Indian Rupees (INR). GST of 18% is included in the total amount.
              </p>
            </TabsContent>

            <TabsContent value="access" className="space-y-4 mt-4">
              {payment.status === "success" && payment.access_expires_at ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded p-4">
                    <div className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-green-900 mb-1">Access Granted</p>
                        <p className="text-sm text-green-800">
                          You now have access to view contact information for 30 days from the payment
                          date.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-gray-50 rounded p-3">
                    <div>
                      <p className="text-xs font-medium text-gray-600 uppercase">Access Granted</p>
                      <p className="text-sm font-medium">{formatDate(payment.created_at)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 uppercase">Expires On</p>
                      <p className="text-sm font-medium">{formatDate(payment.access_expires_at)}</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded p-3">
                    <div className="flex gap-2">
                      <Clock className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-blue-900">
                        After expiry, you can renew your access by making another payment
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
                  <div className="flex gap-2">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-yellow-900">
                      Payment verification in progress. Access will be granted once verified.
                    </p>
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    )
  }

  return null
}

/**
 * Payment Status Badge Component
 * Lightweight status indicator
 */
export function PaymentStatusBadge({
  status,
  paymentType,
}: {
  status: "success" | "failed" | "pending"
  paymentType: string
}) {
  const statusConfig = {
    success: { label: "Paid", variant: "default" as const, icon: CheckCircle },
    pending: { label: "Processing", variant: "secondary" as const, icon: Clock },
    failed: { label: "Failed", variant: "destructive" as const, icon: AlertCircle },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge variant={config.variant} className="gap-1 px-2 py-1">
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  )
}

/**
 * Quick Payment Summary Component
 * Shows essential payment info in compact form
 */
export function PaymentSummary({ payment }: { payment: Payment }) {
  return (
    <div className="grid grid-cols-3 gap-3 text-sm">
      <div className="bg-gray-50 rounded p-2">
        <p className="text-xs font-medium text-gray-600">Amount</p>
        <p className="font-semibold">₹{(payment.amount / 100).toFixed(2)}</p>
      </div>
      <div className="bg-gray-50 rounded p-2">
        <p className="text-xs font-medium text-gray-600">Invoice</p>
        <p className="font-mono text-xs">{payment.invoice_number}</p>
      </div>
      <div className="bg-gray-50 rounded p-2">
        <p className="text-xs font-medium text-gray-600">Status</p>
        <PaymentStatusBadge status={payment.status} paymentType={payment.payment_type} />
      </div>
    </div>
  )
}
