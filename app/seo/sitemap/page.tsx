import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Search, Upload, User, FileText, HelpCircle, Shield, Info } from "lucide-react"

export const metadata: Metadata = {
  title: "Sitemap - मेरी जमीन",
  description: "Complete sitemap of मेरी जमीन - Find all pages and sections of our real estate platform.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function SitemapPage() {
  const sitemapSections = [
    {
      title: "Main Pages",
      icon: MapPin,
      links: [
        { name: "Home", href: "/", description: "Landing page with featured properties" },
        { name: "Search Properties", href: "/search", description: "Advanced property search with filters" },
        { name: "Add Property", href: "/upload", description: "List your property for sale or rent" },
        { name: "My Profile", href: "/profile", description: "Manage your account and listings" },
      ]
    },
    {
      title: "Authentication",
      icon: User,
      links: [
        { name: "Sign In", href: "/auth/login", description: "Login to your account" },
        { name: "Email Verification", href: "/auth/verify-email", description: "Verify your email address" },
      ]
    },
    {
      title: "Property Types",
      icon: Search,
      links: [
        { name: "Residential Properties", href: "/search?type=residential", description: "Houses, apartments, and residential land" },
        { name: "Commercial Properties", href: "/search?type=commercial", description: "Office spaces, retail, and commercial land" },
        { name: "Agricultural Land", href: "/search?type=agricultural", description: "Farmland and agricultural properties" },
        { name: "Industrial Properties", href: "/search?type=industrial", description: "Warehouses, factories, and industrial land" },
        { name: "Featured Properties", href: "/search?featured=true", description: "Premium and featured listings" },
      ]
    },
    {
      title: "Support & Legal",
      icon: HelpCircle,
      links: [
        { name: "Contact Us", href: "/contact", description: "Get in touch with our support team" },
        { name: "Help Center", href: "/help", description: "FAQs and support documentation" },
        { name: "Privacy Policy", href: "/privacy", description: "How we protect your data" },
        { name: "Terms of Service", href: "/terms", description: "Terms and conditions of use" },
        { name: "About Us", href: "/about", description: "Learn more about मेरी जमीन" },
      ]
    },
    {
      title: "Additional Pages",
      icon: FileText,
      links: [
        { name: "Accessibility", href: "/accessibility", description: "Accessibility information and features" },
        { name: "Cookie Policy", href: "/cookies", description: "How we use cookies" },
        { name: "Sitemap", href: "/sitemap", description: "Complete list of all pages" },
      ]
    },
    {
      title: "Developer & Debug",
      icon: Info,
      links: [
        { name: "API Status", href: "/api/db-status", description: "Check database and API status" },
        { name: "Debug Page", href: "/debug", description: "Development and debugging tools" },
        { name: "Test Page", href: "/test", description: "Testing various features" },
      ]
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Sitemap
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Complete overview of all pages and sections available on मेरी जमीन. 
          Find what you're looking for quickly and easily.
        </p>
      </div>

      {/* Sitemap Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {sitemapSections.map((section, index) => {
          const IconComponent = section.icon
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <IconComponent className="h-5 w-5 text-green-600" />
                  <span>{section.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="block group"
                      >
                        <div className="font-medium text-gray-900 dark:text-white group-hover:text-green-600 transition-colors">
                          {link.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                          {link.description}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Additional Information */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          About This Sitemap
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              For Users
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              This sitemap helps you navigate our platform easily. Whether you're looking to buy, sell, 
              or rent property, you'll find all the tools and information you need here.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              For Search Engines
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              We also provide an XML sitemap at <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">/sitemap.xml</code> 
              for search engines to better understand and index our website structure.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 text-center">
        <div className="inline-flex flex-col sm:flex-row gap-4">
          <Link 
            href="/search"
            className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Search className="h-5 w-5 mr-2" />
            Search Properties
          </Link>
          <Link 
            href="/upload"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Upload className="h-5 w-5 mr-2" />
            Add Your Property
          </Link>
        </div>
      </div>
    </div>
  )
} 