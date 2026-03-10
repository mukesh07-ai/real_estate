"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle2, Mail, AlertCircle } from "lucide-react"

export const dynamic = "force-dynamic"

export default function VerifyEmailPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [isVerified, setIsVerified] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    try {
      const emailParam = searchParams?.get("email")
      const verifiedParam = searchParams?.get("verified")
      const errorParam = searchParams?.get("error")

      if (emailParam) {
        setEmail(emailParam)
      }

      if (verifiedParam === "true") {
        setIsVerified(true)
        toast({
          title: "Email verified!",
          description: "Your email has been successfully verified.",
        })
      }

      if (errorParam) {
        setError("The verification link is invalid or has expired.")
        toast({
          title: "Verification failed",
          description: "The verification link is invalid or has expired.",
          variant: "destructive",
        })
      }

      // Check if we're in cooldown period for resending
      if (typeof window !== "undefined") {
        const lastResend = localStorage.getItem("lastResend")
        if (lastResend) {
          const elapsed = Math.floor((Date.now() - Number.parseInt(lastResend)) / 1000)
          if (elapsed < 60) {
            setResendCooldown(60 - elapsed)
            startCooldownTimer()
          }
        }
      }

      setIsLoading(false)
    } catch (error) {
      console.error("Error initializing verify email page:", error)
      setError("An error occurred while loading the page.")
      setIsLoading(false)
    }
  }, [searchParams, toast])

  const handleResendVerification = async () => {
    if (resendCooldown > 0 || !email) return

    setIsResending(true)
    setError("")

    try {
      const response = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        // Set cooldown
        if (typeof window !== "undefined") {
          localStorage.setItem("lastResend", Date.now().toString())
        }
        setResendCooldown(60)
        startCooldownTimer()

        toast({
          title: "Verification email sent",
          description: "Please check your inbox for the verification link.",
        })
      } else {
        throw new Error(data.message || "Failed to send verification email")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to send verification email"
      setError(errorMessage)
      toast({
        title: "Failed to send email",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setIsResending(false)
    }
  }

  const startCooldownTimer = () => {
    const timer = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-3.5rem)] px-4">
        <Card className="w-full max-w-md">
          <CardContent className="flex items-center justify-center p-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-3.5rem)] px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Email Verification</CardTitle>
          <CardDescription>
            {isVerified ? "Your email has been verified successfully" : "Please verify your email address to continue"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isVerified ? (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Your email address {email} has been verified successfully.
              </AlertDescription>
            </Alert>
          ) : (
            <>
              {error ? (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              ) : null}

              {email ? (
                <Alert>
                  <Mail className="h-4 w-4" />
                  <AlertDescription>
                    We've sent a verification link to <strong>{email}</strong>. Please check your inbox and click the
                    link to verify your email address.
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    No email address provided. Please check your registration or contact support.
                  </AlertDescription>
                </Alert>
              )}

              {email && (
                <>
                  <div className="text-sm text-muted-foreground">
                    <p>Didn't receive the email? Check your spam folder or click the button below to resend.</p>
                  </div>

                  <Button
                    onClick={handleResendVerification}
                    disabled={isResending || resendCooldown > 0 || !email}
                    variant="outline"
                    className="w-full"
                  >
                    {resendCooldown > 0
                      ? `Resend email (${resendCooldown}s)`
                      : isResending
                        ? "Sending..."
                        : "Resend verification email"}
                  </Button>
                </>
              )}
            </>
          )}
        </CardContent>
        <CardFooter>
          {isVerified ? (
            <Button className="w-full" onClick={() => router.push("/auth/login")}>
              Proceed to Login
            </Button>
          ) : (
            <div className="text-sm text-center text-muted-foreground w-full">
              Need help?{" "}
              <Link href="/contact" className="text-primary hover:underline">
                Contact support
              </Link>
            </div>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
