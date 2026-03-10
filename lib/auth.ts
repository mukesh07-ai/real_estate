import { z } from "zod"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { getCurrentUser } from "./session"

// Mock database for development
const mockUsers: any[] = []

// User registration schema
const UserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  type: z.enum(["Individual", "Broker", "Agency"]),
})

export type UserFormData = z.infer<typeof UserSchema>

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  type: string
  emailVerified: boolean
  createdAt: Date
}

// Hash password function
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

// Verify password function
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Register a new user
export async function registerUser(formData: UserFormData) {
  try {
    const validatedData = UserSchema.parse(formData)

    // Mock registration for development
    const newUser = {
      id: `user-${Date.now()}`,
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      type: validatedData.type,
      emailVerified: false,
      createdAt: new Date(),
    }

    mockUsers.push(newUser)

    return {
      success: true,
      data: newUser,
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message }
    }
    console.error("Registration error:", error)
    return { success: false, error: "Failed to register user" }
  }
}

// Login user
export async function loginUser(email: string, password: string) {
  try {
    // Find user
    const users = await sql`
      SELECT id, name, email, phone, type, password, email_verified as "emailVerified", created_at as "createdAt"
      FROM users 
      WHERE email = ${email}
    `

    const user = users[0]

    if (!user || !user.password) {
      return { success: false, error: "Invalid email or password" }
    }

    // Check password
    const passwordMatch = await verifyPassword(password, user.password)

    if (!passwordMatch) {
      return { success: false, error: "Invalid email or password" }
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user

    return {
      success: true,
      data: userWithoutPassword,
    }
  } catch (error) {
    console.error("Login error:", error)
    return { success: false, error: "Failed to login" }
  }
}

// Get user by email
export async function getUserByEmail(email: string): Promise<User | null> {
  try {
    const users = await sql`
      SELECT id, email, name, phone, type, email_verified as "emailVerified", created_at as "createdAt"
      FROM users 
      WHERE email = ${email}
    `

    return (users[0] as User) || null
  } catch (error) {
    console.error("Get user by email error:", error)
    return null
  }
}

// Get user by ID
export async function getUserById(id: string): Promise<User | null> {
  try {
    const users = await sql`
      SELECT id, email, name, phone, type, email_verified as "emailVerified", created_at as "createdAt"
      FROM users 
      WHERE id = ${id}
    `

    return (users[0] as User) || null
  } catch (error) {
    console.error("Get user by ID error:", error)
    return null
  }
}

// Mark email as verified
export async function markEmailAsVerified(email: string) {
  try {
    const users = await sql`
      UPDATE users 
      SET email_verified = true 
      WHERE email = ${email}
      RETURNING id, name, email, phone, type, email_verified as "emailVerified", created_at as "createdAt"
    `

    const user = users[0]

    return {
      success: true,
      data: user,
    }
  } catch (error) {
    console.error("Mark email verified error:", error)
    return { success: false, error: "Failed to verify email" }
  }
}

// Send verification email (placeholder)
export async function sendVerificationEmail(email: string) {
  try {
    // Find user
    const users = await sql`
      SELECT id FROM users WHERE email = ${email}
    `

    if (users.length === 0) {
      return { success: false, error: "User not found" }
    }

    // In a real implementation, you would send an actual email
    // For now, we'll just return success
    return { success: true, message: "Verification email sent" }
  } catch (error) {
    console.error("Send verification email error:", error)
    return { success: false, error: "Failed to send verification email" }
  }
}

// Verify email token (placeholder)
export async function verifyEmailToken(token: string, email: string) {
  try {
    // In a real implementation, you would verify the token
    // For now, we'll just mark the email as verified
    const result = await markEmailAsVerified(email)
    return result
  } catch (error) {
    console.error("Verify email token error:", error)
    return { success: false, error: "Failed to verify email token" }
  }
}

// Require authentication middleware
export async function requireAuth() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/auth/login")
  }

  return user
}

// Require no authentication middleware
export async function requireNoAuth() {
  const user = await getCurrentUser()

  if (user) {
    redirect("/")
  }
}

// Require specific user type middleware
export async function requireUserType(allowedTypes: string[]) {
  const user = await requireAuth()

  if (!allowedTypes.includes(user.userType)) {
    redirect("/")
  }

  return user
}

// Require admin middleware
export async function requireAdmin() {
  const user = await requireAuth()

  if (user.userType !== "admin") {
    redirect("/")
  }

  return user
}

// API authentication check
export async function requireAuthApi() {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error("Authentication required")
  }

  return user
}

// Check authentication status
export async function checkAuth() {
  const user = await getCurrentUser()
  return user
}

// Permission check function
export function hasPermission(user: any, permission: string): boolean {
  // Mock permission system
  const permissions = {
    "create:property": ["individual", "broker", "developer"],
    "edit:property": ["individual", "broker", "developer"],
    "delete:property": ["individual", "broker", "developer"],
    "view:analytics": ["broker", "developer"],
    "manage:users": ["developer"],
  }

  const allowedRoles = permissions[permission as keyof typeof permissions]
  return allowedRoles ? allowedRoles.includes(user.userType) : false
}

// Ownership check function
export function isOwner(user: any, resourceOwnerId: string): boolean {
  return user.id === resourceOwnerId
}

// Property edit permission check
export function canEditProperty(user: any, property: any): boolean {
  return isOwner(user, property.ownerId) || hasPermission(user, "edit:property")
}

// Property delete permission check
export function canDeleteProperty(user: any, property: any): boolean {
  return isOwner(user, property.ownerId) || hasPermission(user, "delete:property")
}
