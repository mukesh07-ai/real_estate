import { NextResponse } from "next/server"

export type ErrorResponse = {
  error: {
    message: string
    code: string
    details?: unknown
  }
}

export enum ErrorCode {
  BAD_REQUEST = "BAD_REQUEST",
  UNAUTHORIZED = "UNAUTHORIZED",
  FORBIDDEN = "FORBIDDEN",
  NOT_FOUND = "NOT_FOUND",
  CONFLICT = "CONFLICT",
  INTERNAL_SERVER_ERROR = "INTERNAL_SERVER_ERROR",
  SERVICE_UNAVAILABLE = "SERVICE_UNAVAILABLE",
}

export class ApiError extends Error {
  code: ErrorCode
  statusCode: number
  details?: unknown

  constructor(message: string, code: ErrorCode, statusCode: number, details?: unknown) {
    super(message)
    this.name = "ApiError"
    this.code = code
    this.statusCode = statusCode
    this.details = details
  }

  static badRequest(message: string, details?: unknown) {
    return new ApiError(message, ErrorCode.BAD_REQUEST, 400, details)
  }

  static unauthorized(message: string, details?: unknown) {
    return new ApiError(message, ErrorCode.UNAUTHORIZED, 401, details)
  }

  static forbidden(message: string, details?: unknown) {
    return new ApiError(message, ErrorCode.FORBIDDEN, 403, details)
  }

  static notFound(message: string, details?: unknown) {
    return new ApiError(message, ErrorCode.NOT_FOUND, 404, details)
  }

  static conflict(message: string, details?: unknown) {
    return new ApiError(message, ErrorCode.CONFLICT, 409, details)
  }

  static internal(message: string, details?: unknown) {
    return new ApiError(message, ErrorCode.INTERNAL_SERVER_ERROR, 500, details)
  }

  static serviceUnavailable(message: string, details?: unknown) {
    return new ApiError(message, ErrorCode.SERVICE_UNAVAILABLE, 503, details)
  }
}

export function handleApiError(error: unknown): NextResponse<ErrorResponse> {
  console.error("API Error:", error)

  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        error: {
          message: error.message,
          code: error.code,
          details: error.details,
        },
      },
      { status: error.statusCode },
    )
  }

  // Handle Prisma errors
  if (typeof error === "object" && error !== null && "code" in error && "meta" in error && "message" in error) {
    const prismaError = error as { code: string; meta?: unknown; message: string }

    // Handle common Prisma errors
    if (prismaError.code === "P2002") {
      return NextResponse.json(
        {
          error: {
            message: "A record with this value already exists",
            code: ErrorCode.CONFLICT,
            details: prismaError.meta,
          },
        },
        { status: 409 },
      )
    }

    if (prismaError.code === "P2025") {
      return NextResponse.json(
        {
          error: {
            message: "Record not found",
            code: ErrorCode.NOT_FOUND,
            details: prismaError.meta,
          },
        },
        { status: 404 },
      )
    }
  }

  // Default to internal server error
  return NextResponse.json(
    {
      error: {
        message: "An unexpected error occurred",
        code: ErrorCode.INTERNAL_SERVER_ERROR,
      },
    },
    { status: 500 },
  )
}
