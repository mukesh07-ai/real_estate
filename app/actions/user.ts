"use server"

import { revalidatePath } from "next/cache"
import { createUser, getUserByEmail, updateUser } from "@/lib/api-service"
import { getSessionWithToken } from "@/lib/get-server-session"

// User type definition
export interface User {
  id: string
  name: string
  email: string
  phone?: string
  userType: 'individual' | 'broker' | 'developer' | 'admin'
  avatar?: string
  bio?: string
  emailVerified: boolean
  createdAt: Date
  updatedAt: Date
}

// Helper function to check if user is admin
function isAdminUser(email: string, userType?: string): boolean {
  const adminEmails = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.split(',').map(e => e.trim()) || [];
  return adminEmails.includes(email) || userType === 'admin';
}

export async function addUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) {
  try {
    const response = await createUser(userData)
    
    if (response.success) {
      revalidatePath("/")
      return { success: true, message: "User added successfully" }
    } else {
      return { success: false, message: "Failed to add user" }
    }
  } catch (error) {
    console.error("Error adding user:", error)
    return { success: false, message: "Error adding user" }
  }
}

export async function validateUser(email: string) {
  try {
    const response = await getUserByEmail(email)
    
    if (response.success && response.data) {
      return { success: true, user: response.data }
    } else {
      return { success: false, user: null }
    }
  } catch (error) {
    console.error("Error validating user:", error)
    return { success: false, user: null }
  }
}


export async function updateUserProfile(userId: string, updateData: any) {
  // Get server session and extract token
  const session = await getSessionWithToken();
  console.log('[SERVER_ACTION][DEBUG] Session:', session);
  const token = (session as any)?.token;
  console.log('[SERVER_ACTION][DEBUG] Token (first 20 chars):', token ? token.substring(0, 20) + '...' : null);
  
  // Prevent changing admin account type
  if (session?.user?.email && isAdminUser(session.user.email, (session.user as any).userType)) {
    // Remove userType from updateData to prevent admin type change
    const { userType, ...safeUpdateData } = updateData;
    console.log('[SERVER_ACTION][INFO] Admin user - preventing userType change');
    return await updateUser(userId, safeUpdateData, token);
  }
  
  return await updateUser(userId, updateData, token);
}
