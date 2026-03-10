"use client"

import React from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getPropertyTypeColor } from "@/lib/property-utils"
import { Home, Building2, Leaf, Factory } from "lucide-react"

interface PropertyType {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  count?: number
}

const propertyTypes: PropertyType[] = [
  {
    id: "residential",
    name: "Residential",
    description: "Apartments, houses, and villas for living",
    icon: <Home className="h-8 w-8" />
  },
  {
    id: "commercial",
    name: "Commercial",
    description: "Offices, shops, and commercial spaces",
    icon: <Building2 className="h-8 w-8" />
  },
  {
    id: "agricultural",
    name: "Agricultural",
    description: "Farms and agricultural land",
    icon: <Leaf className="h-8 w-8" />
  },
  {
    id: "industrial",
    name: "Industrial",
    description: "Warehouses, factories, and industrial units",
    icon: <Factory className="h-8 w-8" />
  }
]

export function PropertyTypesSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Property Types</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore different types of properties available on our platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {propertyTypes.map((type) => (
            <Link key={type.id} href={`/search?type=${type.id}`}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105">
                <CardContent className="p-6 flex flex-col items-center text-center h-full">
                  <div className={`p-3 rounded-lg mb-4 ${getPropertyTypeColor(type.id).replace('text-', 'text-').replace('bg-', 'bg-')}`}>
                    <div className="text-gray-700">
                      {type.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{type.name}</h3>
                  <p className="text-gray-600 text-sm">{type.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
