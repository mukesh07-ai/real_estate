// Land size conversion utilities

export type LandSizeUnit = "bigha" | "acre" | "hectare" | "sqft" | "sqm" | "gaj"

export interface LandSize {
  value: number
  unit: LandSizeUnit
}

// Conversion factors to square feet
const CONVERSION_TO_SQFT: Record<LandSizeUnit, number> = {
  bigha: 27225, // 1 Bigha = 27,225 sq ft (Punjab/Haryana standard)
  acre: 43560, // 1 Acre = 43,560 sq ft
  hectare: 107639, // 1 Hectare = 107,639 sq ft
  sqft: 1, // 1 sq ft = 1 sq ft
  sqm: 10.764, // 1 sq m = 10.764 sq ft
  gaj: 9, // 1 gaj = 9 sq ft
}

// Convert any land size to square feet
export function convertToSquareFeet(size: LandSize): number {
  return size.value * CONVERSION_TO_SQFT[size.unit]
}

// Convert square feet to any unit
export function convertFromSquareFeet(sqft: number, targetUnit: LandSizeUnit): number {
  return sqft / CONVERSION_TO_SQFT[targetUnit]
}

// Convert between any two units
export function convertLandSize(size: LandSize, targetUnit: LandSizeUnit): LandSize {
  const sqft = convertToSquareFeet(size)
  return {
    value: convertFromSquareFeet(sqft, targetUnit),
    unit: targetUnit,
  }
}

// Format land size for display
export function formatLandSize(size: LandSize): string {
  const unitLabels: Record<LandSizeUnit, string> = {
    bigha: "Bigha",
    acre: "Acre",
    hectare: "Hectare",
    sqft: "sq.ft.",
    sqm: "sq.m.",
    gaj: "Gaj",
  }

  return `${size.value.toLocaleString()} ${unitLabels[size.unit]}`
}

// Get appropriate units for different property types
export function getAvailableUnits(propertyType: string): LandSizeUnit[] {
  switch (propertyType) {
    case "agricultural":
    case "farm-house":
      return ["bigha", "acre", "hectare", "gaj"]
    case "aabadi":
    case "plot":
      return ["bigha", "acre", "sqft", "gaj"]
    case "shop":
    case "house":
      return ["sqft", "sqm", "gaj"]
    default:
      return ["sqft", "sqm", "bigha", "acre", "hectare", "gaj"]
  }
}

// Check if property type requires land size units
export function requiresLandSizeUnits(propertyType: string): boolean {
  return ["agricultural", "aabadi", "plot", "farm-house"].includes(propertyType)
}
