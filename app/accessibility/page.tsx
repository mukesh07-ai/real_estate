import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, MousePointer, Volume2, Keyboard, Smartphone, Monitor, Heart } from "lucide-react"

export const metadata: Metadata = {
  title: "Accessibility - मेरी जमीन",
  description: "Learn about मेरी जमीन's commitment to accessibility and the features we provide to ensure our platform is usable by everyone.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function AccessibilityPage() {
  const accessibilityFeatures = [
    {
      title: "Keyboard Navigation",
      icon: Keyboard,
      description: "Full keyboard accessibility for all interactive elements",
      features: [
        "Tab navigation through all links and form elements",
        "Enter and Space key activation for buttons",
        "Arrow key navigation for dropdowns and menus",
        "Escape key to close modals and popups",
        "Skip navigation links for main content"
      ]
    },
    {
      title: "Screen Reader Support",
      icon: Volume2,
      description: "Comprehensive screen reader compatibility",
      features: [
        "Semantic HTML structure for proper navigation",
        "ARIA labels and descriptions for complex elements",
        "Alt text for all images and graphics",
        "Form labels and error messages",
        "Dynamic content announcements"
      ]
    },
    {
      title: "Visual Accessibility",
      icon: Eye,
      description: "High contrast and visual design considerations",
      features: [
        "High contrast color schemes",
        "Adjustable font sizes",
        "Clear typography and spacing",
        "Consistent visual hierarchy",
        "Focus indicators for keyboard navigation"
      ]
    },
    {
      title: "Mobile Accessibility",
      icon: Smartphone,
      description: "Touch-friendly design for mobile devices",
      features: [
        "Large touch targets (minimum 44px)",
        "Gesture-friendly navigation",
        "Responsive design for all screen sizes",
        "Touch-friendly form controls",
        "Mobile-optimized search and filters"
      ]
    },
    {
      title: "Content Accessibility",
      icon: Monitor,
      description: "Clear and understandable content presentation",
      features: [
        "Plain language and clear instructions",
        "Logical content structure",
        "Consistent navigation patterns",
        "Error prevention and recovery",
        "Multilingual support (English and Hindi)"
      ]
    },
    {
      title: "Assistive Technology",
      icon: Heart,
      description: "Support for various assistive technologies",
      features: [
        "Compatible with popular screen readers",
        "Voice recognition software support",
        "Switch navigation compatibility",
        "Magnification software support",
        "Speech-to-text integration"
      ]
    }
  ]

  const complianceStandards = [
    {
      standard: "WCAG 2.1",
      level: "AA",
      status: "Compliant",
      description: "Web Content Accessibility Guidelines 2.1 Level AA compliance"
    },
    {
      standard: "Section 508",
      level: "Federal",
      status: "Compliant",
      description: "U.S. federal accessibility requirements"
    },
    {
      standard: "Rights of Persons with Disabilities Act",
      level: "National",
      status: "Compliant",
      description: "Indian accessibility law compliance"
    },
    {
      standard: "EN 301 549",
      level: "European",
      status: "Compliant",
      description: "European accessibility standard"
    }
  ]

  const accessibilityTools = [
    {
      name: "Font Size Adjustment",
      description: "Use Ctrl/Cmd + '+' to increase font size, Ctrl/Cmd + '-' to decrease",
      shortcut: "Ctrl/Cmd + +/-"
    },
    {
      name: "High Contrast Mode",
      description: "Toggle high contrast mode in your browser settings",
      shortcut: "Browser Settings"
    },
    {
      name: "Screen Reader",
      description: "Use built-in screen readers like NVDA, JAWS, or VoiceOver",
      shortcut: "OS Specific"
    },
    {
      name: "Keyboard Navigation",
      description: "Use Tab to navigate, Enter/Space to activate, Escape to close",
      shortcut: "Tab, Enter, Space, Escape"
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Accessibility Statement
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          मेरी जमीन is committed to ensuring digital accessibility for people with disabilities. 
          We are continually improving the user experience for everyone and applying the relevant 
          accessibility standards.
        </p>
      </div>

      {/* Commitment Statement */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-green-600" />
            <span>Our Commitment</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We believe that the internet should be available and accessible to anyone, regardless of 
              their abilities or disabilities. Our platform is designed to be inclusive and accessible 
              to users with various disabilities, including:
            </p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 mb-6">
              <li>Visual impairments (blindness, low vision, color blindness)</li>
              <li>Hearing impairments (deafness, hard of hearing)</li>
              <li>Motor impairments (limited mobility, tremors)</li>
              <li>Cognitive impairments (learning disabilities, memory issues)</li>
              <li>Speech impairments</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-300">
              We continuously work to improve accessibility by testing with assistive technologies, 
              gathering feedback from users with disabilities, and staying updated with accessibility 
              best practices and standards.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Features */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Accessibility Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accessibilityFeatures.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <IconComponent className="h-5 w-5 text-green-600" />
                    <span>{feature.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.features.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Compliance Standards */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Compliance Standards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {complianceStandards.map((standard, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{standard.standard}</span>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    {standard.status}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Level: {standard.level}
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  {standard.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Accessibility Tools */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Accessibility Tools & Shortcuts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {accessibilityTools.map((tool, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{tool.name}</span>
                  <Badge variant="secondary" className="font-mono text-xs">
                    {tool.shortcut}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  {tool.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Feedback Section */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle>Help Us Improve</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            We welcome your feedback on the accessibility of मेरी जमीन. If you experience 
            accessibility barriers or have suggestions for improvement, please let us know:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Contact Methods:</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <li>• Email: contact@rajadiglobal.com</li>
                <li>• Phone: +91 9110447020</li>
                <li>• Contact Form: <a href="/contact" className="text-green-600 hover:text-green-700">Visit Contact Page</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">What to Include:</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <li>• Description of the accessibility issue</li>
                <li>• Page URL where the issue occurred</li>
                <li>• Browser and assistive technology used</li>
                <li>• Your contact information (optional)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Technical Information */}
      <Card>
        <CardHeader>
          <CardTitle>Technical Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Browser Compatibility:</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <li>• Chrome (latest version)</li>
                <li>• Firefox (latest version)</li>
                <li>• Safari (latest version)</li>
                <li>• Edge (latest version)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Assistive Technologies:</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <li>• NVDA (Windows)</li>
                <li>• JAWS (Windows)</li>
                <li>• VoiceOver (macOS/iOS)</li>
                <li>• TalkBack (Android)</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 