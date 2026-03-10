// Utility to validate all required exports exist
export async function validateExports() {
  try {
    console.log("=== VALIDATING EXPORTS ===")

    // Test session exports
    const sessionModule = await import("@/lib/session")
    const requiredSessionExports = [
      "getCurrentUser",
      "getCurrentUserSession",
      "setUserSession",
      "clearUserSession",
      "requireAuth",
      "isAuthenticated",
      "createSession",
      "deleteSession",
      "updateSession",
    ]

    console.log("Checking session exports...")
    for (const exportName of requiredSessionExports) {
      if (typeof sessionModule[exportName] !== "function") {
        throw new Error(`Missing session export: ${exportName}`)
      }
    }
    console.log("✅ All session exports found")

    // Test property action exports
    const propertyModule = await import("@/app/actions/property")
    const requiredPropertyExports = [
      "createProperty",
      "getProperties",
      "getPropertyById",
      "updateProperty",
      "deleteProperty",
      "getUserProperties",
      "testDatabaseOperations",
    ]

    console.log("Checking property action exports...")
    for (const exportName of requiredPropertyExports) {
      if (typeof propertyModule[exportName] !== "function") {
        throw new Error(`Missing property action export: ${exportName}`)
      }
    }
    console.log("✅ All property action exports found")

    // Test user action exports
    const userModule = await import("@/app/actions/user")
    console.log("✅ User action module loaded")

    return {
      success: true,
      message: "All required exports are present and valid",
      exports: {
        session: requiredSessionExports,
        property: requiredPropertyExports,
      },
    }
  } catch (error) {
    console.error("Export validation error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown validation error",
    }
  }
}

// Helper to check if a module has specific exports
export function hasExport(moduleObj: any, exportName: string): boolean {
  return exportName in moduleObj && typeof moduleObj[exportName] === "function"
}

// Validate UUID format
export function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  return uuidRegex.test(uuid)
}
