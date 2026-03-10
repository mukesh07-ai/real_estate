import { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Shield, 
  FileText, 
  Users, 
  CreditCard, 
  AlertTriangle, 
  CheckCircle,
  Building,
  MapPin,
  Phone,
  Mail
} from "lucide-react"

export const metadata: Metadata = {
  title: "Terms of Service - मेरी जमीन",
  description: "Terms and conditions for using मेरी जमीन real estate portal. Learn about our policies, user responsibilities, and service terms.",
  alternates: {
    canonical: "https://www.merijameen.in/terms",
  },
  openGraph: {
    title: "Terms of Service - मेरी जमीन",
    description: "Terms and conditions for using our real estate platform.",
    url: "https://www.merijameen.in/terms",
    siteName: "मेरी जमीन",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsPage() {
  return (
    <div className="container mx-auto py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Terms of Service</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Welcome to मेरी जमीन. These terms govern your use of our real estate platform and services.
        </p>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <span>Last updated: {new Date().toLocaleDateString()}</span>
          <Badge variant="outline">Version 1.0</Badge>
        </div>
      </div>

      {/* Company Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            About मेरी जमीन
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Company Details</h3>
              <p className="text-sm text-muted-foreground mb-4">
                मेरी जमीन is operated by Rajadi Global Pvt Ltd, a company registered under the Companies Act, 2013.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Registered Office: [Your Address]</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>Phone: +91 [Your Phone]</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>Email: support@merijameen.com</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Our Mission</h3>
              <p className="text-sm text-muted-foreground">
                To provide a trusted platform for rural and urban real estate transactions, 
                connecting property owners with potential buyers and investors across India.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Terms Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Acceptance of Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Acceptance of Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                By accessing and using मेरी जमीन, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-sm font-medium">Key Points:</p>
                <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                  <li>• You must be 18 years or older to use our services</li>
                  <li>• You agree to provide accurate and complete information</li>
                  <li>• You are responsible for maintaining account security</li>
                  <li>• You agree to comply with all applicable laws</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* User Accounts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                User Accounts & Registration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                To access certain features, you must create an account with accurate information.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Account Responsibilities</p>
                    <p className="text-xs text-muted-foreground">
                      You are responsible for all activities under your account and must keep your credentials secure.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Account Types</p>
                    <p className="text-xs text-muted-foreground">
                      Individual, Broker, and Developer accounts with different listing limits and features.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-purple-600" />
                Payment Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Our platform uses a pay-per-access model for contact information and documents.
              </p>
              <div className="space-y-3">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm font-medium mb-2">Pricing Structure:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Contact Information Access: ₹250 (30 days)</li>
                    <li>• Single Document Access: ₹99 (30 days)</li>
                    <li>• All Documents Access: ₹250 (30 days)</li>
                  </ul>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Payment Policy</p>
                    <p className="text-xs text-muted-foreground">
                      All payments are non-refundable. Access expires after 30 days regardless of usage.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Property Listings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5 text-orange-600" />
                Property Listings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Users can list properties with accurate information and required documentation.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Listing Requirements</p>
                    <p className="text-xs text-muted-foreground">
                      All listings must include accurate property details, images, and required documents.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Listing Limits</p>
                    <p className="text-xs text-muted-foreground">
                      Individual: 3 listings, Broker: 10 listings, Developer: 20 listings.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Content Guidelines</p>
                    <p className="text-xs text-muted-foreground">
                      No misleading information, spam, or inappropriate content allowed.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy & Data */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-indigo-600" />
                Privacy & Data Protection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                We are committed to protecting your privacy and personal information.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Data Collection</p>
                    <p className="text-xs text-muted-foreground">
                      We collect only necessary information for service provision and security.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Data Security</p>
                    <p className="text-xs text-muted-foreground">
                      Industry-standard encryption and security measures protect your data.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Third-Party Access</p>
                    <p className="text-xs text-muted-foreground">
                      Contact information is only shared after payment and with user consent.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Prohibited Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Prohibited Activities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                The following activities are strictly prohibited on our platform.
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                  <span className="text-sm">Posting false or misleading property information</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                  <span className="text-sm">Harassing or spamming other users</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                  <span className="text-sm">Attempting to bypass payment systems</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                  <span className="text-sm">Violating intellectual property rights</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                  <span className="text-sm">Using automated tools to access the platform</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Additional Terms */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Terms & Conditions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Limitation of Liability</h3>
              <p className="text-sm text-muted-foreground">
                मेरी जमीन acts as a platform connecting buyers and sellers. We are not responsible for 
                the accuracy of property information, transaction outcomes, or disputes between users.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Service Availability</h3>
              <p className="text-sm text-muted-foreground">
                We strive to maintain 24/7 service availability but cannot guarantee uninterrupted access. 
                We reserve the right to modify or discontinue services with notice.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Intellectual Property</h3>
              <p className="text-sm text-muted-foreground">
                All content, trademarks, and intellectual property on मेरी जमीन are owned by Rajadi Global Pvt Ltd 
                or licensed to us. Users retain rights to their property content.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Governing Law</h3>
              <p className="text-sm text-muted-foreground">
                These terms are governed by the laws of India. Any disputes will be resolved in the courts 
                of [Your City], India.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
          <CardDescription>
            If you have questions about these Terms of Service, please contact us.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Email</p>
                <p className="text-sm text-muted-foreground">legal@merijameen.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-sm text-muted-foreground">+91 [Your Phone]</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Address</p>
                <p className="text-sm text-muted-foreground">[Your Address]</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer Note */}
      <div className="text-center py-8 border-t">
        <p className="text-sm text-muted-foreground">
          By using मेरी जमीन, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          © {new Date().getFullYear()} Rajadi Global Pvt Ltd. All rights reserved.
        </p>
      </div>
    </div>
  )
} 