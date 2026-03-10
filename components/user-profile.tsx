"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, ShieldAlert } from "lucide-react"
import { updateUserProfile } from "@/app/actions/user"
import { useToast } from "@/hooks/use-toast"

interface UserProfileProps {
  user: {
    id: string
    name: string
    email: string
    phone?: string
    userType: string
    emailVerified: boolean
  }
  onUpdate: () => void
}

// Helper function to check if user is admin
function isAdminUser(user: { email: string; userType: string }): boolean {
  const adminEmails = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.split(',').map(e => e.trim()) || ['rajadiglobal@gmail.com'];
  return adminEmails.includes(user.email) || user.userType === 'admin';
}

export function UserProfile({ user, onUpdate }: UserProfileProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()
  
  // Check if current user is admin
  const isAdmin = isAdminUser(user)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    
    // Prevent admin from submitting the form
    if (isAdmin) {
      toast({
        title: "Edit Disabled",
        description: "Admin profiles cannot be edited through this interface.",
        variant: "destructive",
      })
      return
    }
    
    setIsLoading(true)
    setError(null)

    const formData = new FormData(event.currentTarget)
    const updateData: any = {}
    formData.forEach((value, key) => {
      updateData[key] = value
    })

    try {
      const result = await updateUserProfile(user.id, updateData)

      if (result.success) {
        toast({
          title: "Profile updated!",
          description: "Your profile has been updated successfully.",
        })
        onUpdate()
      } else {
        setError(result.error || "Failed to update profile")
      }
    } catch (err) {
      console.error("Profile update error:", err)
      setError("An unexpected error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>Update your personal information and account settings</CardDescription>
      </CardHeader>
      <CardContent>
        {isAdmin && (
          <Alert className="mb-4 border-amber-500 bg-amber-50">
            <ShieldAlert className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-800">
              <strong>Admin Account:</strong> Profile editing is disabled for admin users. 
              Contact system administrator if you need to make changes.
            </AlertDescription>
          </Alert>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive" role="alert" aria-live="assertive" aria-atomic="true">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input 
              id="name" 
              name="name" 
              type="text" 
              defaultValue={user.name || ''} 
              required 
              disabled={isAdmin} 
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" defaultValue={user.email || ''} disabled className="bg-gray-50" />
            <p className="text-xs text-gray-500">
              Email cannot be changed. Contact support if you need to update your email.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input 
              id="phone" 
              name="phone" 
              type="tel" 
              defaultValue={user.phone || ''} 
              disabled={isAdmin}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="userType">Account Type</Label>
            {isAdmin ? (
              <>
                <Input 
                  id="userType" 
                  name="userType" 
                  type="text" 
                  value="Admin" 
                  disabled 
                  className="bg-gray-50"
                />
                <p className="text-xs text-gray-500">
                  Admin account type cannot be changed.
                </p>
              </>
            ) : (
              <Select name="userType" defaultValue={user.userType} disabled={isLoading}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="individual">Individual</SelectItem>
                  <SelectItem value="broker">Broker</SelectItem>
                  <SelectItem value="developer">Developer</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700" 
            disabled={isLoading || isAdmin}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : isAdmin ? (
              "Edit Disabled for Admin"
            ) : (
              "Update Profile"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
