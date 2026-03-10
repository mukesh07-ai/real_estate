"use client"

import { ErrorBoundary } from "@/components/error-boundary"

export default function RootErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="container py-10">
      <ErrorBoundary error={error} reset={reset} componentName="application" />
    </div>
  )
}
