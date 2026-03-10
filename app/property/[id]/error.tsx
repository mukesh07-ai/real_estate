"use client"

import { ErrorBoundary } from "@/components/error-boundary"

export default function PropertyErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return <ErrorBoundary error={error} reset={reset} componentName="property details" />
}
