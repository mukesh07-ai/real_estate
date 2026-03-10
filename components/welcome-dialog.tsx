"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function WelcomeDialog({ userName }: { userName?: string }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setOpen(true)
  }, [])

  useEffect(() => {
    if (open && mounted) {
      const timer = setTimeout(() => setOpen(false), 6000) // 6 seconds
      return () => clearTimeout(timer)
    }
  }, [open, mounted])

  if (!userName || !mounted) return null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md text-center">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold mb-2">Welcome, {userName}!</DialogTitle>
        </DialogHeader>
        <div className="text-lg mb-2">You're listing a property as <span className="font-semibold">individual</span>.</div>
        <div className="text-sm text-muted-foreground">You can now add, manage, and view your properties easily.</div>
      </DialogContent>
    </Dialog>
  )
}
