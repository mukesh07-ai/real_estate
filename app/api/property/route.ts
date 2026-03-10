import { NextResponse } from 'next/server'
import { getServerSession } from "next-auth"
import { authOptions } from "@/config/nextauth"
import { createProperty as createPropertyApi } from "@/lib/api-service"
import type { Property } from "@/lib/api-service"

// POST /api/property - Create a new property via API
export async function POST(request: Request) {
  const session = await getServerSession(authOptions)

  if (!session || !session.user) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  try {
    const data = await request.json()
    // Transform the data to match backend expectations
    const propertyData = {
      ...data,
      owner_id: session.user.id,
      price: parseInt(String(data.price)),
      price_per_unit: parseInt(String(data.pricePerUnit || 0)),
      area: parseInt(String(data.area)),
      featured: false,
      views: 0,
      status: "active"
    }

    const response = await createPropertyApi(propertyData)

    if (response.success) {
      return NextResponse.json(response)
    } else {
      return NextResponse.json(
        { error: response.error || 'Failed to create property' },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error('Error creating property:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}