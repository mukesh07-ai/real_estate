import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Download, Clock, CheckCircle, AlertCircle, Shield, Zap } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy - मेरी जमीन",
  description: "Shipping and Delivery Policy for मेरी जमीन - Learn how we deliver digital property information and documents via email.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function ShippingPolicyPage() {
  const deliveryMethods = [
    {
      service: "Contact Information Access",
      deliveryTime: "Instant",
      method: "Digital Display",
      icon: Zap,
      description: "Owner's contact details displayed immediately after successful payment",
      features: [
        "Instant access on platform",
        "Name, email, and phone number",
        "30 days validity period",
        "Optional email copy available"
      ]
    },
    {
      service: "Email Delivery (Optional)",
      deliveryTime: "On Request",
      method: "Email",
      icon: Mail,
      description: "Property details and contact information sent to your registered email",
      features: [
        "Sent to registered email address",
        "Includes property details",
        "Contact information included",
        "Available upon request after payment"
      ]
    },
    {
      service: "Property Documents (Future)",
      deliveryTime: "Within 24 hours",
      method: "Email/Download",
      icon: Download,
      description: "Legal documents and certificates delivered digitally",
      features: [
        "PDF format documents",
        "Secure download links",
        "Email delivery option",
        "Available for 30 days"
      ]
    }
  ]

  const deliveryTimeline = [
    {
      step: 1,
      title: "Payment Confirmation",
      time: "Immediate",
      description: "Payment is verified through Razorpay payment gateway",
      icon: CheckCircle
    },
    {
      step: 2,
      title: "Information Unlocked",
      time: "Instant",
      description: "Contact information becomes visible on the property page",
      icon: Shield
    },
    {
      step: 3,
      title: "Email Delivery (Optional)",
      time: "On Request",
      description: "Request email copy through your profile dashboard",
      icon: Mail
    },
    {
      step: 4,
      title: "Access Period",
      time: "30 Days",
      description: "Information remains accessible for 30 days from purchase",
      icon: Clock
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Shipping & Delivery Policy
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          मेरी जमीन operates as a digital platform by Rajadi Global Pvt Ltd. We deliver property 
          information and owner contact details digitally with instant access and optional email delivery.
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
      <Card className="mb-12 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-blue-800 dark:text-blue-200">
            <AlertCircle className="h-5 w-5" />
            <span>Digital Service - No Physical Shipping</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-blue-700 dark:text-blue-300">
            <p className="font-semibold">
              मेरी जमीन is a 100% digital platform. We do not ship any physical products.
            </p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>All services are delivered digitally through our platform</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Contact information is displayed instantly after payment</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Optional email delivery available for your convenience</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>No courier or postal services involved</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Methods */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Delivery Methods
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deliveryMethods.map((method, index) => {
            const IconComponent = method.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <CardTitle className="text-center text-lg">{method.service}</CardTitle>
                  <div className="text-center mt-2">
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      {method.deliveryTime}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-4">
                    {method.description}
                  </p>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <h4 className="text-xs font-semibold text-gray-900 dark:text-white mb-2 uppercase">Features:</h4>
                    <ul className="space-y-2">
                      {method.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-xs text-gray-600 dark:text-gray-400 flex items-start">
                          <CheckCircle className="h-3 w-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Delivery Timeline */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Delivery Timeline
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {deliveryTimeline.map((item, index) => {
            const IconComponent = item.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="mb-2">Step {item.step}</Badge>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <p className="text-sm font-semibold text-green-600 mt-2">{item.time}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Email Delivery Details */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="h-5 w-5 text-green-600" />
            <span>Email Delivery (Optional Service)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">What's Included in Email:</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Property details and specifications</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Owner's contact information (name, email, phone)</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Property location and address</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Payment receipt and invoice</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Access validity information</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">How to Request Email Copy:</h3>
              <ol className="space-y-3">
                <li className="text-sm text-gray-600 dark:text-gray-400">
                  <strong className="text-gray-900 dark:text-white">1. After Payment:</strong>
                  <p className="mt-1">Complete your payment for contact information access</p>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400">
                  <strong className="text-gray-900 dark:text-white">2. Access Dashboard:</strong>
                  <p className="mt-1">Go to your profile dashboard and view payment history</p>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400">
                  <strong className="text-gray-900 dark:text-white">3. Request Email:</strong>
                  <p className="mt-1">Click "Send to Email" button next to your transaction</p>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400">
                  <strong className="text-gray-900 dark:text-white">4. Receive Email:</strong>
                  <p className="mt-1">Check your registered email within a few minutes</p>
                </li>
              </ol>
            </div>
          </div>
          <div className="mt-6 p-4 bg-green-50 dark:bg-green-950 rounded-lg">
            <p className="text-sm text-green-800 dark:text-green-200">
              <strong>Note:</strong> Email delivery is optional and free of charge. Information is always 
              accessible on your dashboard for 30 days regardless of email delivery.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Confirmation */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span>Delivery Confirmation</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Instant Delivery Confirmation:</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Success message displayed immediately after payment verification</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Contact information becomes visible on the property page</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Transaction recorded in your payment history</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Invoice number generated for your records</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Email Confirmation (If Requested):</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Email sent to your registered email address</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Includes all property and contact details</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Payment receipt attached as PDF</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span>Delivered within 5-10 minutes of request</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Issues */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            <span>Delivery Issues & Support</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Common Issues:</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400">
                  <strong className="text-gray-900 dark:text-white">Payment Successful but No Access:</strong>
                  <p className="mt-1">Refresh the page or clear browser cache. Contact support if issue persists.</p>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400">
                  <strong className="text-gray-900 dark:text-white">Email Not Received:</strong>
                  <p className="mt-1">Check spam folder. Verify email address in profile. Request resend after 10 minutes.</p>
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400">
                  <strong className="text-gray-900 dark:text-white">Information Not Displaying:</strong>
                  <p className="mt-1">Ensure you're logged in with same account used for payment. Try different browser.</p>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Contact Support:</h3>
              <div className="space-y-3">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Email:</strong>{" "}
                  <a href="mailto:contact@rajadiglobal.com?subject=Delivery Issue" 
                     className="text-green-600 hover:text-green-700">
                    contact@rajadiglobal.com
                  </a>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Subject Line:</strong> "Delivery Issue - [Transaction ID]"
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Response Time:</strong> Within 2 business days
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Include:</strong> Transaction ID, Payment date, Property ID, Issue description
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Access Period */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-purple-600" />
            <span>Access Period & Retention</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Contact Information</h4>
                <p className="text-2xl font-bold text-green-600 mb-2">30 Days</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Full access to contact details from purchase date
                </p>
              </div>
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Payment History</h4>
                <p className="text-2xl font-bold text-blue-600 mb-2">Forever</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Transaction records available in your dashboard
                </p>
              </div>
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Email Copy</h4>
                <p className="text-2xl font-bold text-purple-600 mb-2">Permanent</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Email remains in your inbox for your records
                </p>
              </div>
            </div>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Important:</strong> After 30 days, you'll need to make a new payment to access 
                the contact information again. However, your payment history and email copy remain accessible.
              </p>
            </div>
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
            <Link href="/refund" 
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Refund & Cancellation</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Learn about our refund policy and process
              </p>
            </Link>
            <Link href="/privacy" 
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Privacy Policy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                How we protect your information
              </p>
            </Link>
            <Link href="/terms" 
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Terms of Service</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Terms and conditions for using our platform
              </p>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
