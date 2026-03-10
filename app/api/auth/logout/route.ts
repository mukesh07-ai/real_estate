import { NextResponse } from "next/server"

export async function POST() {
  // NextAuth handles session invalidation on the frontend via signOut()
  // This backend route can simply confirm the logout intention or be removed if not needed for other purposes.
  return NextResponse.json({ message: "Logout successful" }, { status: 200 })
} 