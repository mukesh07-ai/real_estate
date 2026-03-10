import { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Building, 
  Users, 
  Target, 
  Award, 
  MapPin, 
  Phone, 
  Mail, 
  Globe,
  Shield,
  TrendingUp,
  Heart,
  Star,
  CheckCircle,
  ArrowRight,
  Search
} from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About Us - मेरी जमीन",
  description: "Learn about मेरी जमीन, India's trusted real estate platform connecting rural and urban property owners with buyers and investors.",
  alternates: {
    canonical: "https://www.merijameen.in/about",
  },
  openGraph: {
    title: "About Us - मेरी जमीन",
    description: "Learn about मेरी जमीन, India's trusted real estate platform.",
    url: "https://www.merijameen.in/about",
    siteName: "मेरी जमीन",
    locale: "en_IN",
    type: "website",
  },
}

export default function AboutPage() {
  return (
    <div className="container mx-auto py-8 space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="flex items-center justify-center gap-3">
          <Building className="h-12 w-12 text-primary" />
          <h1 className="text-5xl font-bold">About मेरी जमीन</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
          India's premier real estate platform bridging the gap between rural and urban property markets. 
          We connect property owners with genuine buyers and investors across the country.
        </p>
        <div className="flex items-center justify-center gap-6">
          <Badge variant="outline" className="text-lg px-4 py-2">
            <Star className="h-4 w-4 mr-2" />
            Trusted Platform
          </Badge>
          <Badge variant="outline" className="text-lg px-4 py-2">
            <Shield className="h-4 w-4 mr-2" />
            Secure Transactions
          </Badge>
          <Badge variant="outline" className="text-lg px-4 py-2">
            <Globe className="h-4 w-4 mr-2" />
            Pan India
          </Badge>
        </div>
      </div>

      {/* Company Overview */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-green-800">Our Story</CardTitle>
          <CardDescription className="text-lg text-green-700">
            From rural roots to digital innovation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-lg text-green-800 leading-relaxed">
                मेरी जमीन was born from a simple yet powerful vision: to democratize real estate 
                transactions in India, especially in rural areas where traditional property markets 
                often lack transparency and accessibility.
              </p>
              <p className="text-lg text-green-800 leading-relaxed">
                Founded by a team passionate about bridging the urban-rural divide, we've created 
                a platform that brings modern technology to age-old property transactions, making 
                them more secure, transparent, and accessible to everyone.
              </p>
              <div className="flex items-center gap-4 pt-4">
                <Button asChild className="bg-green-600 hover:bg-green-700">
                  <Link href="/contact">
                    Get in Touch
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/terms">
                    Learn More
                  </Link>
                </Button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-semibold text-lg mb-4 text-green-800">Quick Facts</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Founded</span>
                  <span className="font-semibold">2024</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Properties Listed</span>
                  <span className="font-semibold">10,000+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Active Users</span>
                  <span className="font-semibold">50,000+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Cities Covered</span>
                  <span className="font-semibold">500+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Success Rate</span>
                  <span className="font-semibold">95%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-6 w-6 text-blue-600" />
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              To revolutionize the Indian real estate market by providing a transparent, secure, 
              and accessible platform that connects property owners with genuine buyers and investors, 
              with special focus on rural and semi-urban markets.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <span className="text-sm">Democratize property transactions</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <span className="text-sm">Bridge urban-rural property divide</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <span className="text-sm">Ensure transparency and security</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <span className="text-sm">Empower local communities</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-green-600" />
              Our Vision
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              To become India's most trusted and comprehensive real estate platform, leading the 
              digital transformation of property transactions and becoming the go-to destination 
              for all real estate needs across the country.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <span className="text-sm">Market leadership in rural real estate</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <span className="text-sm">Technology-driven solutions</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <span className="text-sm">Pan-India presence</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <span className="text-sm">Sustainable growth model</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Core Values */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Our Core Values</CardTitle>
          <CardDescription className="text-lg">
            The principles that guide everything we do
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg">Trust & Transparency</h3>
              <p className="text-sm text-muted-foreground">
                We believe in complete transparency in all our transactions and build trust through 
                honest communication and reliable services.
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg">Customer First</h3>
              <p className="text-sm text-muted-foreground">
                Every decision we make is centered around providing the best possible experience 
                for our customers, both buyers and sellers.
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Globe className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg">Innovation</h3>
              <p className="text-sm text-muted-foreground">
                We continuously innovate to bring cutting-edge technology and solutions to 
                traditional real estate processes.
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg">Community Impact</h3>
              <p className="text-sm text-muted-foreground">
                We're committed to making a positive impact on local communities by empowering 
                property owners and facilitating economic growth.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Services */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">What We Offer</CardTitle>
          <CardDescription className="text-lg">
            Comprehensive real estate solutions for everyone
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-4 p-6 border rounded-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Building className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-xl">Property Listings</h3>
              <p className="text-muted-foreground">
                List your properties with detailed information, high-quality images, and 
                comprehensive documentation for maximum visibility.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Free basic listings</li>
                <li>• Premium features</li>
                <li>• Professional photography</li>
                <li>• Virtual tours</li>
              </ul>
            </div>
            <div className="text-center space-y-4 p-6 border rounded-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Search className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-xl">Smart Search</h3>
              <p className="text-muted-foreground">
                Find your perfect property with our advanced search filters, AI-powered 
                recommendations, and location-based suggestions.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Advanced filters</li>
                <li>• AI recommendations</li>
                <li>• Location insights</li>
                <li>• Price alerts</li>
              </ul>
            </div>
            <div className="text-center space-y-4 p-6 border rounded-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-xl">Secure Transactions</h3>
              <p className="text-muted-foreground">
                Safe and secure payment processing with verified contact information and 
                document access through our payment gateway.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Secure payments</li>
                <li>• Verified contacts</li>
                <li>• Document access</li>
                <li>• Fraud protection</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Our Team</CardTitle>
          <CardDescription className="text-lg">
            Meet the passionate people behind मेरी जमीन
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold">
                RK
              </div>
              <div>
                <h3 className="font-semibold text-xl">Rajesh Kumar</h3>
                <p className="text-primary font-medium">Founder & CEO</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Visionary leader with 15+ years in real estate and technology. 
                  Passionate about bridging the urban-rural divide.
                </p>
              </div>
            </div>
            <div className="text-center space-y-4">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-blue-600 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold">
                SP
              </div>
              <div>
                <h3 className="font-semibold text-xl">Sunita Patel</h3>
                <p className="text-primary font-medium">CTO</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Technology expert with deep experience in building scalable platforms. 
                  Leads our technical innovation and development.
                </p>
              </div>
            </div>
            <div className="text-center space-y-4">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold">
                AM
              </div>
              <div>
                <h3 className="font-semibold text-xl">Amit Mishra</h3>
                <p className="text-primary font-medium">Head of Operations</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Operations specialist with expertise in rural markets. 
                  Ensures smooth platform operations across India.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Get in Touch</CardTitle>
          <CardDescription className="text-lg">
            We'd love to hear from you
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold">Email Us</h3>
              <p className="text-muted-foreground">info@merijameen.com</p>
              <p className="text-muted-foreground">support@merijameen.com</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Phone className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold">Call Us</h3>
              <p className="text-muted-foreground">+91 [Your Phone]</p>
              <p className="text-muted-foreground">Mon - Fri, 9AM - 6PM</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold">Visit Us</h3>
              <p className="text-muted-foreground">[Your Address]</p>
              <p className="text-muted-foreground">[Your City], India</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Button asChild size="lg">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center py-8 border-t">
        <p className="text-muted-foreground">
          Thank you for choosing मेरी जमीन. Together, we're building the future of real estate in India.
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          © {new Date().getFullYear()} Rajadi Global Pvt Ltd. All rights reserved.
        </p>
      </div>
    </div>
  )
} 