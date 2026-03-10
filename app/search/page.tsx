import { Metadata } from "next"
import { Suspense } from "react"
import { SearchPageClient } from "@/components/search-page-client"
import { AdInContent } from "@/components/ads/ad-in-content"

export const metadata: Metadata = {
  title: "Search Properties - Find Your Perfect Home | मेरी जमीन",
  description: "Search thousands of properties across India. Filter by location, type, price, and more. Find residential, commercial, and agricultural properties for sale and rent.",
  keywords: [
    "property search",
    "real estate search",
    "find property",
    "property listings",
    "residential property",
    "commercial property",
    "agricultural land",
    "property for sale",
    "property for rent",
    "India real estate",
    "property search engine"
  ],
  openGraph: {
    title: "Search Properties - Find Your Perfect Home | मेरी जमीन",
    description: "Search thousands of properties across India. Filter by location, type, price, and more.",
    url: "/search",
    siteName: "मेरी जमीन",
    images: [
      {
        url: "/og-search.jpg",
        width: 1200,
        height: 630,
        alt: "Property Search on मेरी जमीन",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Search Properties - Find Your Perfect Home | मेरी जमीन",
    description: "Search thousands of properties across India. Filter by location, type, price, and more.",
    images: ["/twitter-search.jpg"],
  },
  alternates: {
    canonical: "https://www.merijameen.in/search",
  },
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-display tracking-tight">
            Search Properties
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Find your perfect property from thousands of verified listings across India.
            Filter by location, type, price, and more to discover properties that match your needs.
          </p>
        </div>

        {/* In-Content Ad */}
        <AdInContent position="top" />

        {/* Search Content */}
        <Suspense
          fallback={
            <div className="space-y-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="h-20 bg-gray-100 rounded-lg animate-pulse" />
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-gray-100 rounded-lg h-80 animate-pulse" />
                  ))}
                </div>
              </div>
            </div>
          }
        >
          <SearchPageClient />
        </Suspense>

        {/* In-Content Ad */}
        <AdInContent position="bottom" />

        {/* Search Tips */}
        <div className="mt-14 bg-primary/5 border border-primary/20 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-foreground mb-6 font-display">
            Search Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold text-sm">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Use Specific Locations</h3>
                <p className="text-muted-foreground text-sm">
                  Search by city, area, or landmark for more accurate results.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold text-sm">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Set Price Range</h3>
                <p className="text-muted-foreground text-sm">
                  Use price filters to find properties within your budget.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold text-sm">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Filter by Type</h3>
                <p className="text-muted-foreground text-sm">
                  Choose residential, commercial, or agricultural properties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Search Properties",
            "description": "Search thousands of properties across India. Filter by location, type, price, and more.",
            "url": "https://merijameen.com/search",
            "mainEntity": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://merijameen.com/search?q={search_term_string}&location={location}&type={property_type}&min_price={min_price}&max_price={max_price}"
              },
              "query-input": "required name=search_term_string",
              "additionalProperty": [
                {
                  "@type": "PropertyValueSpecification",
                  "valueName": "location",
                  "valueRequired": false
                },
                {
                  "@type": "PropertyValueSpecification",
                  "valueName": "property_type",
                  "valueRequired": false,
                  "valueOptions": ["residential", "commercial", "agricultural", "industrial"]
                },
                {
                  "@type": "PropertyValueSpecification",
                  "valueName": "min_price",
                  "valueRequired": false
                },
                {
                  "@type": "PropertyValueSpecification",
                  "valueName": "max_price",
                  "valueRequired": false
                }
              ]
            }
          })
        }}
      />
    </div>
  )
}
