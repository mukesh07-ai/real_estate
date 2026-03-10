import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign In - मेरी जमीन",
  description: "Sign in to your मेरी जमीन account",
  robots: {
    index: false,
    follow: false,
  },
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
