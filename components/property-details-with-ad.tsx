"use client"

import { PropertyDetails } from "@/components/property-details"
import { useSession } from "next-auth/react"

export default function PropertyDetailsWithAd({ property }: { property: any }) {
  const { data: session } = useSession()
  const userEmail = session?.user?.email
  // Owner check: prefer contactInfo.email, fallback to ownerId
  const ownerEmail = property.contactInfo?.email || property.ownerId
  const isOwner = userEmail && ownerEmail && userEmail === ownerEmail

  return (
    <>
      <PropertyDetails property={property} />
      {/* Ad removed for all users */}
    </>
  )
}
