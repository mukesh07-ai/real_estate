"use client"

import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="no-print w-full bg-slate-950 text-slate-300">
      {/* Main Footer Content */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="h-8 w-8 text-primary flex-shrink-0" />
              <span className="text-xl sm:text-2xl font-bold font-display text-white">
                <span className="text-primary">मेरी</span> जमीन
              </span>
            </div>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">
              India's trusted real estate platform for buying, selling, and renting properties across the country.
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="break-words">+91 9110447020</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="break-words">contact@rajadiglobal.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="break-words">Noida, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-primary font-display">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Search Properties
                </Link>
              </li>
              <li>
                <Link href="/upload" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Add Property
                </Link>
              </li>
              <li>
                <Link href="/profile" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  My Profile
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-primary font-display">Property Types</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/search?type=residential" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Residential
                </Link>
              </li>
              <li>
                <Link href="/search?type=commercial" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Commercial
                </Link>
              </li>
              <li>
                <Link href="/search?type=agricultural" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Agricultural
                </Link>
              </li>
              <li>
                <Link href="/search?type=industrial" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Industrial
                </Link>
              </li>
              <li>
                <Link href="/search?featured=true" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Featured Properties
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-primary font-display">Support &amp; Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Refund & Cancellation
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors text-sm sm:text-base">
                  About Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="border-t border-slate-800/60 mt-10 pt-10">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-primary mb-3 font-display">Connect With Us</h3>
            <p className="text-slate-400 text-sm sm:text-base">
              Follow us on social media for the latest property updates and real estate insights
            </p>
          </div>

          <div className="flex justify-center mb-10">
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4">
              {/* Facebook */}
              <Link
                href="https://www.facebook.com/profile.php?id=61584795042038"
                className="flex flex-col items-center p-4 bg-slate-800/70 rounded-xl hover:bg-slate-700/80 hover:scale-105 transition-all duration-200 group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-8 w-8 text-blue-500 group-hover:text-blue-400 mb-2" />
                <span className="text-sm text-gray-300 group-hover:text-white">Facebook</span>
              </Link>

              {/* Instagram */}
              <Link
                href="https://www.instagram.com/merijameen"
                className="flex flex-col items-center p-4 bg-slate-800/70 rounded-xl hover:bg-slate-700/80 hover:scale-105 transition-all duration-200 group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-8 w-8 text-pink-500 group-hover:text-pink-400 mb-2" />
                <span className="text-sm text-gray-300 group-hover:text-white">Instagram</span>
              </Link>

              {/* Google Profile */}
              <Link
                href="https://g.page/merijameen"
                className="flex flex-col items-center p-4 bg-slate-800/70 rounded-xl hover:bg-slate-700/80 hover:scale-105 transition-all duration-200 group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="h-8 w-8 bg-red-500 rounded-full flex items-center justify-center mb-2 group-hover:bg-red-400">
                  <span className="text-white font-bold text-sm">G</span>
                </div>
                <span className="text-sm text-gray-300 group-hover:text-white">Google</span>
              </Link>

              {/* X (Twitter) */}
              <Link
                href="https://x.com/merijameen"
                className="flex flex-col items-center p-4 bg-slate-800/70 rounded-xl hover:bg-slate-700/80 hover:scale-105 transition-all duration-200 group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-8 w-8 text-blue-400 group-hover:text-blue-300 mb-2" />
                <span className="text-sm text-gray-300 group-hover:text-white">X (Twitter)</span>
              </Link>

              {/* LinkedIn */}
              <Link
                href="https://linkedin.com/company/merijameen"
                className="flex flex-col items-center p-4 bg-slate-800/70 rounded-xl hover:bg-slate-700/80 hover:scale-105 transition-all duration-200 group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-8 w-8 text-blue-600 group-hover:text-blue-500 mb-2" />
                <span className="text-sm text-gray-300 group-hover:text-white">LinkedIn</span>
              </Link>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="border-t border-slate-800/60 pt-10">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
              <div className="text-center lg:text-left">
                <h4 className="text-lg font-semibold text-primary mb-1 font-display">Stay Updated</h4>
                <p className="text-slate-400 text-sm">Get the latest property news and market insights</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-full sm:w-72"
                />
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto rounded-xl px-6 h-10">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800/60 bg-slate-950/80">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} मेरी जमीन. All rights reserved.
            </div>

            {/* Company Info */}
            <div className="text-slate-400 text-sm text-center">
              <div className="font-semibold text-primary">
                Powered by <Link href="https://www.rajadiglobal.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary/80 transition-colors">Rajadi Global Private Limited</Link>
              </div>
              <div>Noida, Uttar Pradesh, India</div>
            </div>

            {/* Additional Links */}
            <div className="flex flex-wrap justify-center items-center space-x-4 sm:space-x-6 text-sm">
              <Link href="/seo/sitemap" className="text-slate-400 hover:text-primary transition-colors">
                Sitemap
              </Link>
              <Link href="/accessibility" className="text-slate-400 hover:text-primary transition-colors">
                Accessibility
              </Link>
              <Link href="/cookies" className="text-slate-400 hover:text-primary transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 