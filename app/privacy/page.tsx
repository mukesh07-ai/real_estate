import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Database, Users, Eye, Lock, Clock, Mail, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy - मेरी जमीन",
  description: "Privacy Policy for मेरी जमीन - Learn how Rajadi Global Pvt Ltd collects, uses, and protects your personal information.",
  alternates: {
    canonical: "https://www.merijameen.in/privacy",
  },
  openGraph: {
    title: "Privacy Policy - मेरी जमीन",
    description: "Learn how we protect your personal information.",
    url: "https://www.merijameen.in/privacy",
    siteName: "मेरी जमीन",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyPage() {
  const dataCategories = [
    {
      title: "Personal Information",
      icon: Users,
      description: "Information that identifies you personally",
      examples: [
        "Name, email address, and phone number",
        "Profile information and preferences",
        "Account credentials and authentication data",
        "Contact information for property inquiries"
      ]
    },
    {
      title: "Property Data",
      icon: Database,
      description: "Information related to property listings",
      examples: [
        "Property details, photos, and descriptions",
        "Location and address information",
        "Pricing and availability data",
        "Property status (active, sold, expired)"
      ]
    },
    {
      title: "Usage Information",
      icon: Eye,
      description: "Data about how you use our platform",
      examples: [
        "Search queries and preferences",
        "Pages visited and time spent",
        "Property views and interactions",
        "Device and browser information"
      ]
    },
    {
      title: "Communication Data",
      icon: Mail,
      description: "Information from your interactions with us",
      examples: [
        "Email communications and support tickets",
        "Feedback and survey responses",
        "Inquiry messages and responses",
        "Marketing preferences and opt-ins"
      ]
    }
  ]

  const dataRetention = [
    {
      category: "Account Information",
      retention: "Until account deletion",
      description: "Your account data remains until you delete your account or request deletion"
    },
    {
      category: "Property Listings",
      retention: "Until property expires or is marked sold",
      description: "Property data is retained until the listing expires, is marked as sold, or you delete it"
    },
    {
      category: "Communication Records",
      retention: "3 years",
      description: "Support communications and inquiries are kept for 3 years for service quality"
    },
    {
      category: "Usage Analytics",
      retention: "2 years",
      description: "Aggregated usage data is retained for 2 years for platform improvement"
    },
    {
      category: "Legal Records",
      retention: "7 years",
      description: "Data required for legal compliance is retained for 7 years"
    }
  ]

  const userRights = [
    {
      right: "Access Your Data",
      description: "Request a copy of all personal data we hold about you",
      icon: Eye
    },
    {
      right: "Update Information",
      description: "Correct or update your personal information at any time",
      icon: Users
    },
    {
      right: "Delete Your Data",
      description: "Request deletion of your personal data and account",
      icon: Database
    },
    {
      right: "Data Portability",
      description: "Request your data in a portable format",
      icon: Lock
    },
    {
      right: "Opt-Out",
      description: "Withdraw consent for marketing communications",
      icon: Shield
    },
    {
      right: "Complain",
      description: "Lodge a complaint with relevant authorities",
      icon: Mail
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Privacy Policy
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          This Privacy Policy explains how Rajadi Global Pvt Ltd ("we," "our," or "us") collects, 
          uses, and protects your personal information when you use मेरी जमीन platform.
        </p>
      </div>

      {/* Company Information */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-green-600" />
            <span>About Rajadi Global Pvt Ltd</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Company Details:</h3>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Name:</strong> Rajadi Global Pvt Ltd<br />
                <strong>Platform:</strong> मेरी जमीन<br />
                <strong>Location:</strong> Noida, Uttar Pradesh, India<br />
                <strong>Business:</strong> Real Estate Technology Platform
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Contact Information:</h3>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Email:</strong> 
                <a href="mailto:contact@rajadiglobal.com" className="text-green-600 hover:text-green-700 ml-1">
                  contact@rajadiglobal.com
                </a><br />
                <strong>Response Time:</strong> Within 3 business days<br />
                <strong>Data Protection Officer:</strong> Available upon request
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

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
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              Current Version
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Information We Collect */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Information We Collect
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dataCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <IconComponent className="h-5 w-5 text-green-600" />
                    <span>{category.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {category.description}
                  </p>
                  <ul className="space-y-2">
                    {category.examples.map((example, exampleIndex) => (
                      <li key={exampleIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        {example}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* How We Use Your Information */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-green-600" />
            <span>How We Use Your Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Primary Purposes:</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Provide and maintain our real estate platform
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Process property listings and inquiries
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Facilitate communication between users
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Provide customer support and assistance
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Additional Purposes:</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Improve platform functionality and user experience
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Send important updates and notifications
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Ensure platform security and prevent fraud
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Comply with legal obligations and regulations
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Retention Policy */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Data Retention Policy
        </h2>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-green-600" />
              <span>Important: Data Retention Until Deletion</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
              <p className="text-yellow-800 dark:text-yellow-200 font-semibold">
                Your data stored in our database will remain there until:
              </p>
              <ul className="text-yellow-700 dark:text-yellow-300 mt-2 space-y-1">
                <li>• You delete the data yourself</li>
                <li>• Your property listing expires</li>
                <li>• Your property is marked as sold</li>
                <li>• You request account deletion</li>
              </ul>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dataRetention.map((item, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{item.category}</h4>
                  <Badge variant="outline" className="mb-2">{item.retention}</Badge>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Sharing */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-green-600" />
            <span>Data Sharing and Disclosure</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">We do NOT sell your personal data</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Rajadi Global Pvt Ltd does not sell, trade, or rent your personal information to third parties.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Limited Sharing:</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <strong>Service Providers:</strong> Trusted partners who help us operate our platform
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <strong>Legal Requirements:</strong> When required by law or to protect our rights
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <strong>Property Inquiries:</strong> Contact information shared with property owners for legitimate inquiries
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <strong>Consent:</strong> Only with your explicit consent for specific purposes
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Your Rights */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Your Rights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userRights.map((right, index) => {
            const IconComponent = right.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <IconComponent className="h-5 w-5 text-green-600" />
                    <span>{right.right}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {right.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Data Security */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lock className="h-5 w-5 text-green-600" />
            <span>Data Security</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Security Measures:</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Encryption of data in transit and at rest
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Regular security audits and updates
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Access controls and authentication
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Secure hosting and infrastructure
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Your Responsibility:</h3>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Keep your account credentials secure
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Log out from shared devices
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Report suspicious activities immediately
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Update your contact information regularly
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="h-5 w-5 text-green-600" />
            <span>Contact Us</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            If you have any questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Primary Contact:</h4>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Email:</strong> 
                <a href="mailto:contact@rajadiglobal.com" className="text-green-600 hover:text-green-700 ml-1">
                  contact@rajadiglobal.com
                </a><br />
                <strong>Response Time:</strong> Within 3 business days
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">For Privacy Concerns:</h4>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Subject Line:</strong> "Privacy Policy Inquiry"<br />
                <strong>Include:</strong> Your account email and specific concern
              </p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <strong>Note:</strong> For data deletion requests, please include "Data Deletion Request" 
              in the subject line and specify which data you want deleted.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 