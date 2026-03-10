import { Metadata } from "next"

export const metadata: Metadata = {
  title: "My Profile - मेरी जमीन",
  description: "Manage your profile and properties on मेरी जमीन",
  robots: {
    index: false,
    follow: false,
  },
}

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
