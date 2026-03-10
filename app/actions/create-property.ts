"use server"

import { getServerSession } from "next-auth"
import { authOptions } from "@/config/nextauth"
import { createProperty as createPropertyApi } from "@/lib/api-service"
import type { Property } from "@/lib/api-service"
import { revalidatePath } from "next/cache"

export interface CreatePropertyData {
  title: string
  description: string
  price: number
  pricePerUnit?: number
  type: string
  category: string
  area: number
  areaUnit: string
  amenities?: string[]
  location?: {
    villageCity: string
    district: string
    state: string
    pinCode: string
    country?: string
  }
  contactInfo?: {
    name: string
    phone: string
    email: string
  }
  imageIds?: string[]
  videoIds?: string[]
}

export async function createProperty(data: CreatePropertyData) {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    return { success: false, message: "User not authenticated." }
  }

  try {
    // Transform the data to match backend expectations
    const propertyData = {
      title: data.title,
      description: data.description,
      price: data.price,
      price_per_unit: data.pricePerUnit || 0,
      type: data.type,
      category: data.category,
      area: data.area,
      area_unit: data.areaUnit,
      amenities: data.amenities || [],
      location: data.location ? {
        village_city: data.location.villageCity,
        district: data.location.district,
        state: data.location.state,
        pin_code: data.location.pinCode,
        country: data.location.country || "India"
      } : undefined,
      contact_info: data.contactInfo,
      image_ids: data.imageIds || [],
      video_ids: data.videoIds || [],
      owner_id: session.user.id,
      featured: false,
      views: 0,
      status: "active"
    }

    const response = await createPropertyApi(propertyData)

    if (response.success && response.data) {
      revalidatePath("/")
      return { success: true, data: response.data }
    } else {
      return { 
        success: false, 
        message: response.error || "Failed to create property" 
      }
    }
  } catch (error) {
    console.error('Error in createProperty:', error)
    return { 
      success: false, 
      message: error instanceof Error ? error.message : 'Error creating property' 
    }
  }
}