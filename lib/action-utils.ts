import { z } from "zod"
import { toast } from "@/hooks/use-toast"

export type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; code: string; details?: unknown }

export async function handleActionError<T>(
  promise: Promise<T>,
  errorMessage = "An error occurred",
): Promise<ActionResult<T>> {
  try {
    const data = await promise
    return { success: true, data }
  } catch (error) {
    console.error("Action Error:", error)

    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      const details = error.errors.map((err) => ({
        path: err.path.join("."),
        message: err.message,
      }))

      return {
        success: false,
        error: "Validation failed",
        code: "VALIDATION_ERROR",
        details,
      }
    }

    // Handle known API errors
    if (typeof error === "object" && error !== null && "code" in error && "message" in error) {
      const apiError = error as { code: string; message: string; details?: unknown }
      return {
        success: false,
        error: apiError.message as string,
        code: apiError.code as string,
        details: apiError.details,
      }
    }

    // Handle unknown errors
    return {
      success: false,
      error: errorMessage,
      code: "UNKNOWN_ERROR",
      details: error instanceof Error ? error.message : String(error),
    }
  }
}

export function showActionErrorToast(result: ActionResult<unknown>) {
  if (!result.success) {
    toast({
      variant: "destructive",
      title: "Error",
      description: result.error,
    })
  }
}
