import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock, MessageSquare, AlertCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us - मेरी जमीन",
  description: "Get in touch with मेरी जमीन team. We're here to help with all your real estate needs.",
  alternates: {
    canonical: "https://www.merijameen.in/contact",
  },
  openGraph: {
    title: "Contact Us - मेरी जमीन",
    description: "Get in touch with मेरी जमीन team. We're here to help.",
    url: "https://www.merijameen.in/contact",
    siteName: "मेरी जमीन",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Contact Us
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Have questions about properties, need help with your listing, or want to learn more about our services? 
          We're here to help you every step of the way.
        </p>
      </div>

      {/* Response Time Disclaimer */}
      <Card className="mb-8 border-orange-200 bg-orange-50 dark:bg-orange-950 dark:border-orange-800">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-orange-800 dark:text-orange-200 mb-1">
                Response Time Notice
              </h3>
              <p className="text-orange-700 dark:text-orange-300 text-sm">
                We typically respond to all inquiries within <strong>3 business days</strong>. 
                For urgent matters, please include "URGENT" in your email subject line.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Contact Information */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-green-600" />
                <span>Office Address</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                Rajadi Global Pvt Ltd<br />
                Noida, Uttar Pradesh<br />
                India
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-green-600" />
                <span>Email Support</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>All Inquiries:</strong><br />
                  <a 
                    href="mailto:contact@rajadiglobal.com" 
                    className="text-green-600 hover:text-green-700 font-medium"
                  >
                    contact@rajadiglobal.com
                  </a>
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                  This email address handles all types of inquiries including:
                </p>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1 mt-2">
                  <li>• General inquiries and questions</li>
                  <li>• Technical support and troubleshooting</li>
                  <li>• Property listing assistance</li>
                  <li>• Account and billing support</li>
                  <li>• Partnership and business inquiries</li>
                  <li>• Feedback and suggestions</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-600" />
                <span>Business Hours</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM IST
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>Saturday:</strong> 10:00 AM - 4:00 PM IST
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>Sunday:</strong> Closed
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                  <strong>Note:</strong> Email inquiries are processed during business hours, 
                  but you can send emails anytime and we'll respond within 3 business days.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-green-600" />
              <span>Send us a Message</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="property">Property Related</option>
                  <option value="technical">Technical Support</option>
                  <option value="billing">Billing & Payment</option>
                  <option value="partnership">Partnership</option>
                  <option value="urgent">Urgent Matter</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Please describe your inquiry in detail..."
                  required
                ></textarea>
              </div>

              <div className="flex items-start space-x-2">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  className="mt-1 h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  required
                />
                <label htmlFor="consent" className="text-sm text-gray-600 dark:text-gray-300">
                  I understand that I will receive a response within 3 business days and agree to the 
                  <a href="/privacy" className="text-green-600 hover:text-green-700 ml-1">Privacy Policy</a>
                </label>
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Why Choose मेरी जमीन?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Expert Support
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Our team of real estate experts is here to help you with all your property needs.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Reliable Response
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              We commit to responding to all inquiries within 3 business days, ensuring you get timely assistance.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Local Knowledge
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Deep understanding of local markets across India to provide better guidance.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
} 