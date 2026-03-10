import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search, Upload, User, Shield, CreditCard, MessageSquare } from "lucide-react"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Help Center - मेरी जमीन",
  description: "Find answers to frequently asked questions and get help with using मेरी जमीन platform.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function HelpPage() {
  const faqCategories = [
    {
      title: "Getting Started",
      icon: Search,
      faqs: [
        {
          question: "How do I create an account?",
          answer: "Click on 'Sign In' in the top navigation to authenticate with Google. Authentication is handled through Google OAuth for secure access to the platform."
        },
        {
          question: "How do I search for properties?",
          answer: "Use the search bar on the homepage or visit the Search page. You can filter by location, property type, price range, and other criteria to find properties that match your requirements."
        },
        {
          question: "Is it free to browse properties?",
          answer: "Yes, browsing and searching for properties is completely free. You only need to create an account if you want to save favorites or contact property owners."
        }
      ]
    },
    {
      title: "Listing Properties",
      icon: Upload,
      faqs: [
        {
          question: "How do I list my property?",
          answer: "Click on 'Add Property' in the navigation menu. You'll need to be logged in to create a listing. Fill out the property details form, upload photos, and submit for review."
        },
        {
          question: "What information do I need to provide?",
          answer: "You'll need to provide property type, location, price, size, number of rooms, amenities, and upload clear photos. The more detailed information you provide, the better your listing will perform."
        },
        {
          question: "How long does it take for my listing to appear?",
          answer: "Listings are typically reviewed and published within 24-48 hours. You'll receive an email notification once your listing is live."
        }
      ]
    },
    {
      title: "Account Management",
      icon: User,
      faqs: [
        {
          question: "How do I update my profile?",
          answer: "Go to 'My Profile' in the navigation menu. You can update your personal information, contact details, and preferences from your profile page."
        },
        {
          question: "How do I manage my property listings?",
          answer: "Visit your profile page to see all your listings. You can edit, update, or remove listings from there. You can also track views and inquiries for each listing."
        },
        {
          question: "Can I change my email address?",
          answer: "Yes, you can update your email address in your profile settings. You'll need to verify the new email address before the change takes effect."
        }
      ]
    },
    {
      title: "Safety & Security",
      icon: Shield,
      faqs: [
        {
          question: "How do you verify property listings?",
          answer: "We manually review all property listings before they go live. We verify contact information, check for duplicate listings, and ensure all required information is provided."
        },
        {
          question: "What should I do if I encounter a suspicious listing?",
          answer: "If you find a suspicious or fraudulent listing, please report it using the 'Report' button on the listing page. Our team will investigate and take appropriate action."
        },
        {
          question: "Is my personal information secure?",
          answer: "Yes, we take data security seriously. Your personal information is encrypted and stored securely. We never share your contact information without your permission."
        }
      ]
    },
    {
      title: "Payments & Pricing",
      icon: CreditCard,
      faqs: [
        {
          question: "Are there any fees for listing properties?",
          answer: "Basic property listings are free. Premium features like featured listings, priority placement, and advanced analytics are available for a small fee."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards, debit cards, and digital wallets including UPI, Paytm, and Google Pay for premium features."
        },
        {
          question: "Can I get a refund if I'm not satisfied?",
          answer: "We offer a 30-day money-back guarantee for all premium features. If you're not satisfied, contact our support team for a refund."
        }
      ]
    },
    {
      title: "Contact & Support",
      icon: MessageSquare,
      faqs: [
        {
          question: "How can I contact customer support?",
          answer: "You can reach us through our Contact page, email us at contact@rajadiglobal.com, or call our helpline at +91 9110447020 during business hours."
        },
        {
          question: "What are your business hours?",
          answer: "Our customer support team is available Monday to Friday from 9:00 AM to 6:00 PM IST, and Saturday from 10:00 AM to 4:00 PM IST."
        },
        {
          question: "How quickly do you respond to inquiries?",
          answer: "We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call our helpline for immediate assistance."
        }
      ]
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Help Center
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Find answers to frequently asked questions and get the support you need to make the most of मेरी जमीन.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-5 w-5 text-green-600" />
              <span>Search Properties</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-300">
              Learn how to find the perfect property using our advanced search features.
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5 text-green-600" />
              <span>List Your Property</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-300">
              Step-by-step guide to listing your property and reaching potential buyers.
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-green-600" />
              <span>Contact Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-300">
              Get in touch with our support team for personalized assistance.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Categories */}
      <div className="space-y-8">
        {faqCategories.map((category, index) => {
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
                <Accordion type="single" collapsible className="w-full">
                  {category.faqs.map((faq, faqIndex) => (
                    <AccordionItem key={faqIndex} value={`item-${index}-${faqIndex}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 dark:text-gray-300">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Contact Section */}
      <div className="mt-12 bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-center">
          Still Need Help?
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-center mb-6">
          Can't find what you're looking for? Our support team is here to help.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <MessageSquare className="h-5 w-5 mr-2" />
            Contact Support
          </a>
          <a
            href="mailto:contact@rajadiglobal.com"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <MessageSquare className="h-5 w-5 mr-2" />
            Email Us
          </a>
        </div>
      </div>
    </div>
  )
} 