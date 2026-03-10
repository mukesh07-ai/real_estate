"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useRateLimiter } from "@/lib/rate-limiter"
import { apiClient } from "@/lib/api-client"

interface ContactFormProps {
  propertyId: string
  ownerId: string
}

export function ContactForm({ propertyId, ownerId }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const { checkLimit } = useRateLimiter('contact')
  
  // Get current user from session
  // You may want to use useSession from next-auth/react
  // For now, let's assume userId is available via localStorage or context
  // Replace this with your actual user/session logic
  const [userId, setUserId] = useState<string | null>(null)
  useEffect(() => {
    // Example: get userId from localStorage or context
    // Replace with your actual session logic
    const sessionUserId = window.localStorage.getItem('userId')
    setUserId(sessionUserId)
  }, [])

  // Payment confirmation logic (should be passed as prop or checked via API)
  const [hasPaid, setHasPaid] = useState(false)
  // TODO: Replace with actual payment check

  // Hide form if user is owner or not signed in or not paid
  if (!userId || userId === ownerId || !hasPaid) {
    return null
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Check rate limit
    const rateLimitCheck = checkLimit()
    if (!rateLimitCheck.allowed) {
      toast({
        title: "Too Many Requests",
        description: `Please wait ${rateLimitCheck.retryAfter} seconds before sending another message.`,
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call - replace with actual endpoint
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Message sent",
        description: "The property owner will get back to you soon.",
      })

      // Reset form
      const form = e.target as HTMLFormElement
      form.reset()
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Your message couldn't be sent. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="sr-only">Your name</label>
        <Input id="contact-name" name="name" placeholder="Your name" required disabled={isSubmitting} aria-label="Your full name" />
      </div>
      <div>
        <label htmlFor="contact-email" className="sr-only">Your email</label>
        <Input id="contact-email" name="email" type="email" placeholder="Your email" required disabled={isSubmitting} aria-label="Your email address" />
      </div>
      <div>
        <label htmlFor="contact-phone" className="sr-only">Your phone number</label>
        <Input id="contact-phone" name="phone" type="tel" placeholder="Your phone number" required disabled={isSubmitting} aria-label="Your phone number" />
      </div>
      <div>
        <label htmlFor="contact-message" className="sr-only">Your message</label>
        <Textarea
          id="contact-message"
          name="message"
          placeholder="I'm interested in this property. Please contact me."
          required
          disabled={isSubmitting}
          rows={4}
          aria-label="Your message to the property owner"
        />
      </div>
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Contact Owner"}
      </Button>
    </form>
  )
}
