"use client"

import { ErrorBoundary } from "@/components/error-boundary"

export default function ProfileErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return <ErrorBoundary error={error} reset={reset} componentName="profile" />
}
