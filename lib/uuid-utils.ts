/**
 * UUID utility functions for the real estate portal
 * Provides validation, generation, and formatting for PostgreSQL UUIDs
 */

// Standard UUID v4 regex pattern
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

/**
 * Validates if a string is a valid UUID format
 * @param uuid - The string to validate
 * @returns boolean indicating if the string is a valid UUID
 */
export function isValidUUID(uuid: string): boolean {
  if (!uuid || typeof uuid !== "string") {
    return false
  }
  return UUID_REGEX.test(uuid)
}

/**
 * Validates multiple UUIDs at once
 * @param uuids - Array of UUIDs to validate
 * @returns boolean indicating if all UUIDs are valid
 */
export function areValidUUIDs(uuids: string[]): boolean {
  if (!Array.isArray(uuids) || uuids.length === 0) {
    return false
  }
  return uuids.every((uuid) => isValidUUID(uuid))
}

/**
 * Validates and throws an error if UUID is invalid
 * @param uuid - The UUID to validate
 * @param fieldName - Name of the field for error message
 * @throws Error if UUID is invalid
 */
export function validateUUID(uuid: string, fieldName = "ID"): void {
  if (!isValidUUID(uuid)) {
    throw new Error(`Invalid ${fieldName} format: ${uuid}`)
  }
}

/**
 * Validates multiple UUIDs and throws an error if any are invalid
 * @param uuids - Object with UUID values to validate
 * @throws Error if any UUID is invalid
 */
export function validateUUIDs(uuids: Record<string, string>): void {
  for (const [fieldName, uuid] of Object.entries(uuids)) {
    if (uuid) {
      // Only validate if UUID is provided (some might be optional)
      validateUUID(uuid, fieldName)
    }
  }
}

/**
 * Safely extracts and validates UUID from form data
 * @param formData - FormData object
 * @param fieldName - Name of the field to extract
 * @param required - Whether the field is required
 * @returns The UUID string or null if not provided/invalid
 */
export function extractUUIDFromFormData(formData: FormData, fieldName: string, required = true): string | null {
  const value = formData.get(fieldName)

  if (!value || typeof value !== "string") {
    if (required) {
      throw new Error(`${fieldName} is required`)
    }
    return null
  }

  const trimmedValue = value.trim()

  if (!trimmedValue) {
    if (required) {
      throw new Error(`${fieldName} cannot be empty`)
    }
    return null
  }

  if (!isValidUUID(trimmedValue)) {
    throw new Error(`Invalid ${fieldName} format`)
  }

  return trimmedValue
}

/**
 * Formats UUID for display (can be used for logging or UI)
 * @param uuid - The UUID to format
 * @param short - Whether to show only first 8 characters
 * @returns Formatted UUID string
 */
export function formatUUID(uuid: string, short = false): string {
  if (!isValidUUID(uuid)) {
    return "Invalid UUID"
  }

  return short ? uuid.substring(0, 8) + "..." : uuid
}

/**
 * Generates a client-side UUID (for temporary IDs before server creation)
 * Note: This should not be used for database IDs - let PostgreSQL generate those
 * @returns A UUID v4 string
 */
export function generateClientUUID(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c == "x" ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * Validates UUID and returns a safe version for database queries
 * @param uuid - The UUID to sanitize
 * @param fieldName - Name of the field for error messages
 * @returns The validated UUID
 * @throws Error if UUID is invalid
 */
export function sanitizeUUID(uuid: string, fieldName = "ID"): string {
  if (!uuid || typeof uuid !== "string") {
    throw new Error(`${fieldName} is required`)
  }

  const trimmed = uuid.trim().toLowerCase()

  if (!isValidUUID(trimmed)) {
    throw new Error(`Invalid ${fieldName} format`)
  }

  return trimmed
}

/**
 * Type guard for UUID validation in TypeScript
 * @param value - The value to check
 * @returns Type predicate indicating if value is a valid UUID string
 */
export function isUUID(value: unknown): value is string {
  return typeof value === "string" && isValidUUID(value)
}

/**
 * Validates an array of UUIDs and filters out invalid ones
 * @param uuids - Array of potential UUIDs
 * @param logInvalid - Whether to log invalid UUIDs
 * @returns Array of valid UUIDs only
 */
export function filterValidUUIDs(uuids: unknown[], logInvalid = false): string[] {
  const validUUIDs: string[] = []

  for (const uuid of uuids) {
    if (isUUID(uuid)) {
      validUUIDs.push(uuid)
    } else if (logInvalid) {
      console.warn("Invalid UUID filtered out:", uuid)
    }
  }

  return validUUIDs
}

/**
 * Creates a UUID validation schema for Zod
 * @param fieldName - Name of the field for error messages
 * @returns Zod string schema with UUID validation
 */
export function createUUIDSchema(fieldName = "ID") {
  const { z } = require("zod")
  return z.string().refine(isValidUUID, `Invalid ${fieldName} format`)
}

/**
 * Database-safe UUID comparison (case-insensitive)
 * @param uuid1 - First UUID
 * @param uuid2 - Second UUID
 * @returns boolean indicating if UUIDs are equal
 */
export function compareUUIDs(uuid1: string, uuid2: string): boolean {
  if (!isValidUUID(uuid1) || !isValidUUID(uuid2)) {
    return false
  }
  return uuid1.toLowerCase() === uuid2.toLowerCase()
}
