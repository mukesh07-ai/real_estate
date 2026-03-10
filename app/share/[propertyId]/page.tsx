import { Metadata } from "next"
import { notFound } from "next/navigation"
import { ShareablePropertyView } from "@/components/shareable-property-view"

// Enable revalidation to get fresh data
export const revalidate = 0

interface SharePageProps {
  params: { propertyId: string }
}

export async function generateMetadata({ params }: SharePageProps): Promise<Metadata> {
  return {
    title: "Shared Property - मेरी जमीन",
    description: "View shared property details"
  }
}

export default async function SharePage({ params }: SharePageProps) {
  return <ShareablePropertyView propertyId={params.propertyId} />
}
