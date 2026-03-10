"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Mail, Phone, User, Calendar, Settings } from "lucide-react"
import { UserProfile } from "@/components/user-profile"
import { UserProperties } from "@/components/user-properties"
import { UserBuyerRequirements } from "@/components/user-buyer-requirements"
import { useSession } from "next-auth/react"
import { getCurrentUserProfile } from "@/lib/api-service"

interface Property {
  _id: string
  title: string
  description: string
  price: number
  area: number
  area_unit: string
  property_type: string
  location: any
  owner_id: string
  created_at: string
  updated_at: string
  images?: any[]
  videos?: any[]
  documents?: any[]
}

interface ProfileUser {
  id: string
  name: string
  email: string
  phone?: string
  userType: string
  avatar?: string
  emailVerified: boolean
}

interface ProfileData {
  id: string
  name: string
  email: string
  phone?: string
  user_type: string
  avatar?: string
  email_verified: boolean
  created_at: string
  updated_at: string
  properties: Property[]
}

interface ProfilePageState {
  isLoading: boolean;
  user: ProfileUser | null;
  error: string | null;
}

export default function ProfilePage() {
  const { data: session, status, update } = useSession()
  const [activeTab, setActiveTab] = useState("properties")
  const [profileState, setProfileState] = useState<ProfilePageState>({
    isLoading: true,
    user: null,
    error: null,
  });

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setProfileState(prev => ({ ...prev, isLoading: true, error: null }));

        console.log("[ProfilePage] Fetching user profile...");

        const response = await getCurrentUserProfile();

        if (!response.success || !response.data) {
          throw new Error(response.error || "Failed to fetch profile");
        }

        const data: ProfileData = response.data;
        console.log("[ProfilePage] Profile data fetched:", data);

        const currentUser: ProfileUser = {
          id: data.id,
          name: data.name,
          email: data.email,
          phone: data.phone,
          userType: data.user_type,
          avatar: data.avatar,
          emailVerified: data.email_verified,
        };

        setProfileState({
          isLoading: false,
          user: currentUser,
          error: null,
        });
      } catch (error) {
        console.error("[ProfilePage] Error fetching profile:", error);
        setProfileState(prev => ({
          ...prev,
          isLoading: false,
          error: "Failed to load profile data. Please try again.",
        }));
      }
    };

    console.log("[ProfilePage] useEffect triggered. Session status:", status, "Session user ID:", session?.user?.id);
    if (status === "loading") {
      console.log("[ProfilePage] Session loading, setting isLoading: true");
      setProfileState(prev => ({ ...prev, isLoading: true }));
      return;
    }

    if (status === "authenticated" && session?.user?.id) {
      console.log("[ProfilePage] Session authenticated, fetching user profile");
      fetchProfileData();
    } else {
      console.log("[ProfilePage] Session not authenticated or ID missing. Status:", status, "Session:", session);
      setProfileState({
        isLoading: false,
        user: null,
        error: "Please log in to view your profile.",
      });
    }
  }, [status, session]);

  const getUserInitials = (name: string) => {
    if (!name) return ""
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  console.log("[ProfilePage] Current profileState:", profileState);

  if (profileState.isLoading) {
    return (
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded-xl w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <div className="h-64 bg-muted rounded-2xl"></div>
            </div>
            <div className="lg:col-span-2">
              <div className="h-64 bg-muted rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (profileState.error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-red-600 mb-4">{profileState.error}</p>
          <pre className="text-xs text-gray-500 bg-gray-100 p-2 rounded max-w-xl mx-auto overflow-x-auto">{profileState.error}</pre>
          <p className="text-gray-600 mt-4">Your account is being set up or there was a registration issue. If this takes more than a minute, please contact support.</p>
        </div>
      </div>
    )
  }

  if (!profileState.user || !profileState.user.id) {
    console.log("[ProfilePage] Not rendering profile: user or user.id is missing. Final check.", profileState.user);
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No user profile available.</p>
        </div>
      </div>
    )
  }

  const user = profileState.user; // Use destructuring for cleaner access

  console.log("[ProfilePage] Rendering profile for user:", user);

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground font-display">My Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your account and properties</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="text-center">
              <Avatar className="h-20 w-20 mx-auto mb-4">
                {user.avatar ? (
                  <img src={user.avatar} alt="Avatar" className="h-20 w-20 rounded-full object-cover" />
                ) : (
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                    {getUserInitials(user.name) || '?'}
                  </AvatarFallback>
                )}
              </Avatar>
              <CardTitle className="text-xl">{user.name || ''}</CardTitle>
              <div className="flex items-center justify-center gap-2 mt-2">
                {user.userType ? (
                  <Badge variant={user.userType === "individual" ? "default" : "secondary"} className="capitalize">
                    {user.userType}
                  </Badge>
                ) : null}
                {user.emailVerified ? (
                  <Badge variant="default" className="bg-primary text-primary-foreground">
                    Verified
                  </Badge>
                ) : (
                  <Badge variant="destructive">Unverified</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-gray-500" />
                <span className="truncate">{user.email || ''}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-gray-500" />
                <span>{user.phone || ''}</span>
              </div>
              {user.userType && (
                <div className="flex items-center gap-3 text-sm">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="capitalize">{user.userType} Account</span>
                </div>
              )}

              <div className="pt-4 space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Settings className="h-4 w-4 mr-2" />
                  Account Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="properties">My Properties</TabsTrigger>
              <TabsTrigger value="requirements">My Requirements</TabsTrigger>
              <TabsTrigger value="profile">Edit Profile</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="properties" className="space-y-4">
              <UserProperties
                shouldFetch={activeTab === "properties"}
              />
            </TabsContent>

            <TabsContent value="requirements" className="space-y-4">
              <UserBuyerRequirements shouldFetch={activeTab === "requirements"} />
            </TabsContent>

            <TabsContent value="profile" className="space-y-4">
              <h2 className="text-xl font-semibold">Edit Profile</h2>
              <UserProfile user={{
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                userType: user.userType,
                emailVerified: user.emailVerified,
              }} onUpdate={() => update()} />
            </TabsContent>

            <TabsContent value="activity" className="space-y-4">
              <h2 className="text-xl font-semibold">Recent Activity</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center text-gray-500">
                    <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No recent activity to show</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
