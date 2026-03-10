import type { NextResponse } from "next/server"
import { handleApiError } from "@/lib/error-utils"

export default function handleApiRoute<T>(handler: () => Promise<NextResponse<T>>): Promise<NextResponse<T>> {
  return handler().catch(handleApiError)
}
