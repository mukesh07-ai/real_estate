import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, Settings, Eye, Clock, Database, Users, Target, Bell } from "lucide-react"

export const metadata: Metadata = {
  title: "Cookie Policy - मेरी जमीन",
  description: "Learn about how मेरी जमीन uses cookies to improve your browsing experience and provide personalized services.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function CookiesPage() {
  const cookieTypes = [
    {
      name: "Essential Cookies",
      icon: Shield,
      color: "bg-red-100 text-red-800 border-red-200",
      description: "These cookies are necessary for the website to function properly",
      examples: [
        "Authentication and session management",
        "Security and fraud prevention",
        "Basic website functionality",
        "Shopping cart and checkout process"
      ],
      duration: "Session to 1 year",
      canDisable: false
    },
    {
      name: "Analytics Cookies",
      icon: Eye,
      color: "bg-blue-100 text-blue-800 border-blue-200",
      description: "Help us understand how visitors interact with our website",
      examples: [
        "Page views and user behavior",
        "Traffic sources and demographics",
        "Performance monitoring",
        "Error tracking and debugging"
      ],
      duration: "2 years",
      canDisable: true
    },
    {
      name: "Functional Cookies",
      icon: Settings,
      color: "bg-green-100 text-green-800 border-green-200",
      description: "Enable enhanced functionality and personalization",
      examples: [
        "Language and region preferences",
        "User interface customization",
        "Form auto-fill and validation",
        "Social media integration"
      ],
      duration: "1 year",
      canDisable: true
    },
    {
      name: "Marketing Cookies",
      icon: Target,
      color: "bg-purple-100 text-purple-800 border-purple-200",
      description: "Used to deliver relevant advertisements and track campaign performance",
      examples: [
        "Ad personalization and targeting",
        "Campaign effectiveness measurement",
        "Cross-site tracking for advertising",
        "Social media advertising"
      ],
      duration: "2 years",
      canDisable: true
    },
    {
      name: "Third-Party Cookies",
      icon: Users,
      color: "bg-orange-100 text-orange-800 border-orange-200",
      description: "Set by third-party services we use on our website",
      examples: [
        "Google Analytics for website analytics",
        "Facebook Pixel for advertising",
        "Payment processors (Razorpay)",
        "Social media plugins"
      ],
      duration: "Varies by service",
      canDisable: true
    }
  ]

  const cookieManagement = [
    {
      title: "Browser Settings",
      description: "Control cookies through your web browser settings",
      steps: [
        "Open your browser settings or preferences",
        "Navigate to privacy or security settings",
        "Find cookie or site data options",
        "Choose your preferred cookie settings"
      ]
    },
    {
      title: "Cookie Consent Manager",
      description: "Use our built-in cookie consent manager",
      steps: [
        "Click the cookie settings icon in the footer",
        "Review different cookie categories",
        "Toggle cookies on/off as needed",
        "Save your preferences"
      ]
    },
    {
      title: "Third-Party Opt-Outs",
      description: "Opt out of specific third-party services",
      steps: [
        "Google Analytics: Use browser add-ons or opt-out tools",
        "Facebook: Adjust ad preferences in Facebook settings",
        "Other services: Visit respective privacy centers",
        "Contact us for assistance with specific services"
      ]
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Cookie Policy
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          This Cookie Policy explains how मेरी जमीन uses cookies and similar technologies 
          to recognize you when you visit our website. It explains what these technologies 
          are and why we use them, as well as your rights to control our use of them.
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
            </div>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Cookie Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* What are Cookies */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="h-5 w-5 text-green-600" />
            <span>What are Cookies?</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Cookies are small text files that are placed on your device (computer, tablet, or mobile) 
              when you visit a website. They are widely used to make websites work more efficiently and 
              provide useful information to website owners.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Cookies can be "persistent" or "session" cookies. Persistent cookies remain on your device 
              when you go offline, while session cookies are deleted as soon as you close your web browser.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              We use both persistent and session cookies for the purposes set out below.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Cookie Types */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Types of Cookies We Use
        </h2>
        <div className="space-y-6">
          {cookieTypes.map((cookie, index) => {
            const IconComponent = cookie.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <IconComponent className="h-5 w-5 text-green-600" />
                      <span>{cookie.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={cookie.color}>
                        {cookie.canDisable ? "Optional" : "Essential"}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {cookie.duration}
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {cookie.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Examples:</h4>
                      <ul className="space-y-1">
                        {cookie.examples.map((example, exampleIndex) => (
                          <li key={exampleIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                            <span className="text-green-500 mr-2">•</span>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Duration:</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {cookie.duration}
                      </p>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2 mt-4">Can be disabled:</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {cookie.canDisable ? "Yes" : "No (essential for website functionality)"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Cookie Management */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Managing Your Cookie Preferences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cookieManagement.map((method, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-green-600" />
                  <span>{method.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {method.description}
                </p>
                <ol className="space-y-2">
                  {method.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-semibold text-green-600">{stepIndex + 1}.</span> {step}
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Specific Third-Party Services */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-green-600" />
            <span>Third-Party Services</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Google Analytics
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                We use Google Analytics to understand how visitors interact with our website.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">_ga (2 years)</Badge>
                <Badge variant="outline">_gid (24 hours)</Badge>
                <Badge variant="outline">_gat (1 minute)</Badge>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Facebook Pixel
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Used for advertising and conversion tracking.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">_fbp (3 months)</Badge>
                <Badge variant="outline">_fbc (3 months)</Badge>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Payment Processing
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Razorpay cookies for secure payment processing.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Session cookies</Badge>
                <Badge variant="outline">Security tokens</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Your Rights */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-green-600" />
            <span>Your Rights and Choices</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">You have the right to:</h4>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Accept or decline non-essential cookies
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Delete existing cookies from your browser
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Set browser preferences to block future cookies
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Request information about cookies we use
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Important Notes:</h4>
              <ul className="space-y-2">
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Essential cookies cannot be disabled
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Disabling cookies may affect website functionality
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Preferences are stored locally on your device
                </li>
                <li className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Changes may take effect immediately or after page refresh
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
            <Bell className="h-5 w-5 text-green-600" />
            <span>Contact Us</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            If you have any questions about our use of cookies or this Cookie Policy, please contact us:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Email:</h4>
              <p className="text-gray-600 dark:text-gray-300">contact@rajadiglobal.com</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Phone:</h4>
              <p className="text-gray-600 dark:text-gray-300">+91 9110447020</p>
            </div>
          </div>
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <strong>Data Protection Officer:</strong> For privacy-related inquiries, you can also contact 
              our Data Protection Officer at contact@rajadiglobal.com
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 