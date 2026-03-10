import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/config/nextauth'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Upload Property - मेरी जमीन',
  description: 'Upload your property listing on मेरी जमीन',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function UploadLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/auth/login')
  }

  return <>{children}</>
} 