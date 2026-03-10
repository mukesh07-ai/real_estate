"use server"

import { revalidatePath } from "next/cache"
import { 
  getAllProperties, 
  createProperty as apiCreateProperty, 
  updateProperty as apiUpdateProperty, 
  deleteProperty as apiDeleteProperty 
} from "@/lib/api-service"
import { getServerSession } from "next-auth"
import { authOptions } from "@/config/nextauth"

export async function getProperties() {
  try {
    const response = await getAllProperties()
    if (response.success && response.data) {
      return response.data
    }
    return []
  } catch (error) {
    console.error("Error fetching properties:", error)
    return []
  }
}

export async function addProperty(formData: FormData) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user || !session.user.id) {
      return { success: false, message: "User not authenticated." }
    }

    const propertyData = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      price: parseInt(formData.get("price") as string),
      area: parseInt(formData.get("area") as string),
      areaUnit: formData.get("areaUnit") as string,
      propertyType: formData.get("propertyType") as string,
      location: formData.get("location") as string,
      ownerId: session.user.id,
    }

    const response = await apiCreateProperty(propertyData)
    
    if (response.success) {
      revalidatePath("/")
      return { success: true, message: "Property added successfully" }
    } else {
      return { success: false, message: "Failed to add property" }
    }
  } catch (error) {
    console.error("Error adding property:", error)
    return { success: false, message: "Error adding property" }
  }
}

export async function editProperty(id: string, formData: FormData) {
  try {
    const updateData = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      price: parseInt(formData.get("price") as string),
      area: parseInt(formData.get("area") as string),
      areaUnit: formData.get("areaUnit") as string,
      propertyType: formData.get("propertyType") as string,
      location: formData.get("location") as string,
    }

    const response = await apiUpdateProperty(id, updateData)
    
    if (response.success) {
      revalidatePath("/")
      return { success: true, message: "Property updated successfully" }
    } else {
      return { success: false, message: "Failed to update property" }
    }
  } catch (error) {
    console.error("Error updating property:", error)
    return { success: false, message: "Error updating property" }
  }
}

export async function removeProperty(id: string, token?: string) {
  try {
    console.debug('[removeProperty] Called for propertyId:', id)
    // If token is not provided, get from session
    let authToken = token
    if (!authToken) {
      const session = await getServerSession(authOptions)
      console.debug('[removeProperty] Session:', session)
      authToken = session && (session as any).token ? (session as any).token : undefined
    }
    console.debug('[removeProperty] Token:', authToken)
    const response = await apiDeleteProperty(id)
    console.debug('[removeProperty] deleteProperty response:', response)
    if (response.success) {
      revalidatePath("/")
      return { success: true, message: "Property deleted successfully" }
    } else {
      return { success: false, message: "Failed to delete property" }
    }
  } catch (error) {
    console.error('[removeProperty] Error deleting property:', error)
    return { success: false, message: "Error deleting property" }
  }
}

// Export validation aliases
export const createProperty = addProperty
export const deleteProperty = removeProperty

export async function getPropertyById(id: string) {
  try {
    // Implementation for getting a single property by ID
    const response = await getAllProperties()
    if (response.success && response.data) {
      const property = response.data.find((p: any) => p.id === id)
      return property || null
    }
    return null
  } catch (error) {
    console.error("Error fetching property by ID:", error)
    return null
  }
}

export async function updateProperty(id: string, data: any) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user || !session.user.id) {
      return { success: false, message: "User not authenticated." }
    }

    const response = await apiUpdateProperty(id, data)
    
    if (response.success) {
      revalidatePath("/")
      return { success: true, message: "Property updated successfully" }
    } else {
      return { success: false, message: "Failed to update property" }
    }
  } catch (error) {
    console.error("Error updating property:", error)
    return { success: false, message: "Error updating property" }
  }
}

export async function getUserProperties() {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user || !session.user.id) {
      return []
    }

    const response = await getAllProperties()
    if (response.success && response.data) {
      // Filter properties by user ID
      const userProperties = response.data.filter((property: any) => 
        property.ownerId === session.user.id
      )
      return userProperties
    }
    return []
  } catch (error) {
    console.error("Error fetching user properties:", error)
    return []
  }
}

export async function testDatabaseOperations() {
  try {
    // Test database connectivity and basic operations
    const response = await getAllProperties()
    return {
      success: response.success,
      message: response.success ? "Database operations working" : "Database operations failed",
      data: response.data ? { count: response.data.length } : null
    }
  } catch (error) {
    console.error("Error testing database operations:", error)
    return {
      success: false,
      message: "Database test failed",
      error: error instanceof Error ? error.message : "Unknown error"
    }
  }
}
