import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { email, name } = await request.json()

  // Check if user already exists
  try {
  const backendBase = (process.env.FASTAPI_BASE_URL || '').replace(/\/$/, '')
  const checkResp = await fetch(`${backendBase}/api/users/email/${encodeURIComponent(email)}`)
    if (checkResp.ok) {
      return NextResponse.json({ message: "User already registered" }, { status: 200 })
    }
  } catch (error) {
    // If network error or backend is down, proceed to attempt registration
    console.error("Error checking user existence:", error)
  }

  // Register user
  try {
  const regUrl = `${backendBase}/api/auth/register`
    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('type', 'individual')
    formData.append('password', '') // blank for Google user

    const regResp = await fetch(regUrl, {
      method: 'POST',
      body: formData,
    })

    if (regResp.ok) {
      return NextResponse.json({ message: "User registered successfully" }, { status: 200 })
    } else {
      const errorText = await regResp.text()
      console.error("Registration failed:", regResp.status, errorText)
      return NextResponse.json({ message: "Registration failed", details: errorText }, { status: regResp.status })
    }
  } catch (error) {
    console.error("Registration attempt failed:", error)
    return NextResponse.json({ message: "Registration attempt failed" }, { status: 500 })
  }
}