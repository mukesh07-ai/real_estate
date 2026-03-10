import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IndianRupee, RefreshCcw, Clock, CheckCircle, XCircle, AlertCircle, Mail, Shield } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy - मेरी जमीन",
  description: "Refund and Cancellation Policy for मेरी जमीन - Learn about our refund process, timelines, and terms for property contact information access payments.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function RefundPolicyPage() {
  const refundEligibility = [
    {
      scenario: "Payment Failed but Amount Deducted",
      eligible: true,
      timeline: "3-5 business days",
      description: "If payment fails but amount is deducted from your account, full refund will be processed automatically"
    },
    {
      scenario: "Duplicate Payment",
      eligible: true,
      timeline: "5-7 business days",
      description: "If you accidentally made duplicate payments for the same property contact access"
    },
    {
      scenario: "Technical Error",
      eligible: true,
      timeline: "5-7 business days",
      description: "Refund will be issued if there was a technical error preventing access after successful payment"
    },
    {
      scenario: "Property Owner Contact Info Already Public",
      eligible: true,
      timeline: "3-5 business days",
      description: "If contact information was already publicly available before your payment"
    },
    {
      scenario: "After Receiving Contact Information",
      eligible: false,
      timeline: "Not applicable",
      description: "No refund once contact information has been successfully delivered and accessed"
    },
    {
      scenario: "Changed Mind After Payment",
      eligible: false,
      timeline: "Not applicable",
      description: "No refund if you change your mind after successfully receiving the service"
    },
    {
      scenario: "Property Already Sold/Unavailable",
      eligible: false,
      timeline: "Not applicable",
      description: "No refund if property status changed after you made payment (information is still valid at time of purchase)"
    }
  ]

  const refundProcess = [
    {
      step: 1,
      title: "Submit Refund Request",
      description: "Email us at contact@rajadiglobal.com with your payment details and reason",
      icon: Mail,
      requiredInfo: ["Transaction ID", "Payment date", "Property ID", "Reason for refund"]
    },
    {
      step: 2,
      title: "Request Verification",
      description: "Our team will review your request within 2 business days",
      icon: Shield,
      requiredInfo: ["Payment verification", "Eligibility check", "Transaction validation"]
    },
    {
      step: 3,
      title: "Refund Processing",
      description: "If approved, refund will be initiated to your original payment method",
      icon: RefreshCcw,
      requiredInfo: ["Bank processing", "Payment gateway", "Account credit"]
    },
    {
      step: 4,
      title: "Refund Completion",
      description: "Refund reflects in your account within 5-7 business days",
      icon: CheckCircle,
      requiredInfo: ["Email notification", "Payment confirmation", "Transaction complete"]
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Refund & Cancellation Policy
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          This policy outlines the terms and conditions for refunds and cancellations for payments made 
          on मेरी जमीन platform operated by Rajadi Global Pvt Ltd.
        </p>
      </div>

      {/* Last Updated */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                <strong>Effective Date:</strong> November 21, 2025
              </p>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              Current Version
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Important Notice */}
      <Card className="mb-12 border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-950">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-yellow-800 dark:text-yellow-200">
            <AlertCircle className="h-5 w-5" />
            <span>Important Notice</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-yellow-700 dark:text-yellow-300">
            <p className="font-semibold">
              मेरी जमीन is a digital service platform providing access to property owner contact information.
            </p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Once contact information is successfully delivered, the service is considered fulfilled</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Refunds are only applicable in specific circumstances outlined below</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>All payments include 18% GST as per Indian tax regulations</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Payment gateway charges are non-refundable in case of customer-initiated refunds</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Service Covered */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <IndianRupee className="h-5 w-5 text-green-600" />
            <span>Services Covered by This Policy</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Contact Information Access</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                Payment to access property owner's contact details including:
              </p>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li>• Owner's name</li>
                <li>• Email address</li>
                <li>• Phone number</li>
                <li>• 30 days access validity</li>
              </ul>
              <div className="mt-4 p-3 bg-green-50 dark:bg-green-950 rounded">
                <p className="text-sm text-green-800 dark:text-green-200">
                  <strong>Standard Price:</strong> ₹50 + GST (Total: ₹59)
                </p>
              </div>
            </div>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Document Access (Future)</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                Payment to access property documents:
              </p>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li>• Property legal documents</li>
                <li>• Verification certificates</li>
                <li>• Additional documentation</li>
                <li>• Extended access period</li>
              </ul>
              <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Note:</strong> Pricing and terms will be updated when feature launches
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Refund Eligibility */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Refund Eligibility
        </h2>
        <div className="space-y-4">
          {refundEligibility.map((item, index) => {
            const isEligible = item.eligible
            const IconComponent = isEligible ? CheckCircle : XCircle
            const colorClass = isEligible ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950' : 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950'
            const textColorClass = isEligible ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
            
            return (
              <Card key={index} className={colorClass}>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <IconComponent className={`h-6 w-6 flex-shrink-0 mt-1 ${isEligible ? 'text-green-600' : 'text-red-600'}`} />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className={`font-semibold ${textColorClass}`}>{item.scenario}</h3>
                        <Badge variant={isEligible ? "default" : "destructive"} className="ml-2">
                          {isEligible ? "Eligible" : "Not Eligible"}
                        </Badge>
                      </div>
                      <p className={`text-sm ${textColorClass} mb-2`}>{item.description}</p>
                      {isEligible && (
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Clock className="h-4 w-4 mr-1" />
                          <span><strong>Timeline:</strong> {item.timeline}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Refund Process */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Refund Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {refundProcess.map((item, index) => {
            const IconComponent = item.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="mb-2">Step {item.step}</Badge>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-4">
                    {item.description}
                  </p>
                  <ul className="space-y-1">
                    {item.requiredInfo.map((info, infoIndex) => (
                      <li key={infoIndex} className="text-xs text-gray-500 dark:text-gray-400 flex items-start">
                        <span className="text-green-500 mr-1">•</span>
                        {info}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Cancellation Policy */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <XCircle className="h-5 w-5 text-orange-600" />
            <span>Cancellation Policy</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Service Cancellation</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Due to the instant digital nature of our service (immediate delivery of contact information), 
                cancellations are not possible once payment is completed and service is delivered.
              </p>
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Pre-Payment Cancellation</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>You can cancel before clicking "Proceed to Pay" button - no charges apply</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>If payment window is closed before completing payment - no charges apply</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <XCircle className="h-4 w-4 text-red-500 mr-2 mt-0.5" />
                  <span>After successful payment completion - cancellation not available</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Subscription Services (Future)</h3>
              <p className="text-gray-600 dark:text-gray-300">
                If we introduce subscription-based services in the future, separate cancellation terms will apply 
                and will be communicated at the time of purchase.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Refund Timeline & Method */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-blue-600" />
              <span>Refund Timeline</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Processing Time</h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>• <strong>Request Review:</strong> 1-2 business days</li>
                  <li>• <strong>Refund Initiation:</strong> 2-3 business days after approval</li>
                  <li>• <strong>Bank Credit:</strong> 5-7 business days from initiation</li>
                  <li>• <strong>Total Timeline:</strong> 7-10 business days maximum</li>
                </ul>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Note:</strong> Bank processing times may vary based on your bank's policies
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <RefreshCcw className="h-5 w-5 text-purple-600" />
              <span>Refund Method</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">How You'll Receive Refund</h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>• <strong>Credit/Debit Card:</strong> Credited to same card used for payment</li>
                  <li>• <strong>UPI:</strong> Refunded to linked bank account</li>
                  <li>• <strong>Net Banking:</strong> Credited to source bank account</li>
                  <li>• <strong>Wallets:</strong> Refunded to same wallet used</li>
                </ul>
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-950 rounded">
                <p className="text-sm text-purple-800 dark:text-purple-200">
                  <strong>Note:</strong> Refunds are always processed to the original payment method
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contact for Refunds */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="h-5 w-5 text-green-600" />
            <span>How to Request a Refund</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Contact Information</h3>
              <div className="space-y-3 text-gray-600 dark:text-gray-300">
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:contact@rajadiglobal.com?subject=Refund Request" 
                     className="text-green-600 hover:text-green-700">
                    contact@rajadiglobal.com
                  </a>
                </p>
                <p>
                  <strong>Subject Line:</strong> "Refund Request - [Your Transaction ID]"
                </p>
                <p>
                  <strong>Company:</strong> Rajadi Global Pvt Ltd
                </p>
                <p>
                  <strong>Response Time:</strong> Within 2 business days
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Required Information</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span><strong>Transaction ID / Payment ID</strong> from Razorpay</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span><strong>Order ID</strong> (if available)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span><strong>Registered Email Address</strong> on मेरी जमीन</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span><strong>Property ID</strong> you paid for</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span><strong>Detailed Reason</strong> for refund request</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span><strong>Payment Screenshot</strong> (if applicable)</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <strong>Pro Tip:</strong> Include all information in your first email to speed up the refund process. 
              Incomplete requests may take longer to process.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Related Policies */}
      <Card>
        <CardHeader>
          <CardTitle>Related Policies</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/privacy" 
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Privacy Policy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                How we handle your personal information
              </p>
            </Link>
            <Link href="/terms" 
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Terms of Service</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Terms and conditions for using our platform
              </p>
            </Link>
            <Link href="/contact" 
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Contact Us</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get in touch with our support team
              </p>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
