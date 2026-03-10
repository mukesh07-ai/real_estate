# Buyer Requirements - Configuration Guide

## Overview
All buyer requirements features are now fully configurable through centralized configuration files. No hard-coded values in the components!

## Configuration File
**Location:** `lib/buyer-requirements-config.ts`

This file contains all configurable options for the buyer requirements feature.

## What's Configurable

### 1. Property Types
```typescript
PROPERTY_TYPES = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "agricultural", label: "Agricultural" },
  { value: "industrial", label: "Industrial" },
]
```
**To add a new property type:**
1. Add to `PROPERTY_TYPES` array
2. Add corresponding sub-types (see below)
3. Update backend `PropertyType` enum in `schemas.py`

### 2. Sub-Types by Property Type

**Residential Sub-Types:**
```typescript
RESIDENTIAL_SUB_TYPES = [
  { value: "plot", label: "Plot/Land" },
  { value: "house", label: "Independent House" },
  { value: "flat", label: "Flat/Apartment" },
  { value: "villa", label: "Villa" },
  { value: "farmhouse", label: "Farmhouse" },
  { value: "penthouse", label: "Penthouse" },
  { value: "studio", label: "Studio Apartment" },
]
```

**Commercial Sub-Types:**
```typescript
COMMERCIAL_SUB_TYPES = [
  { value: "office", label: "Office Space" },
  { value: "shop", label: "Shop/Showroom" },
  { value: "warehouse", label: "Warehouse" },
  { value: "industrial-plot", label: "Industrial Plot" },
  { value: "commercial-land", label: "Commercial Land" },
  { value: "mall", label: "Mall Space" },
  { value: "restaurant", label: "Restaurant Space" },
]
```

**Agricultural & Industrial Sub-Types:** Also configurable in the same file.

### 3. Area Units
```typescript
AREA_UNITS = [
  { value: "sqft", label: "Square Feet (sq ft)" },
  { value: "sqm", label: "Square Meters (sq m)" },
  { value: "acres", label: "Acres" },
  { value: "hectares", label: "Hectares" },
  { value: "bigha", label: "Bigha" },
  { value: "gaj", label: "Gaj" },
  { value: "marla", label: "Marla" },
  { value: "kanal", label: "Kanal" },
]
```
**To add a new unit:** Simply add to the array!

### 4. Time to Close Options
```typescript
TIME_TO_CLOSE_OPTIONS = [
  { value: "urgent", label: "Urgent (Within 1 month)" },
  { value: "1-3-months", label: "1-3 Months" },
  { value: "3-6-months", label: "3-6 Months" },
  { value: "6-12-months", label: "6-12 Months" },
  { value: "flexible", label: "Flexible/No Rush" },
]
```

### 5. Verification Status
```typescript
VERIFICATION_STATUS = {
  PENDING: "pending",
  VERIFIED: "verified",
  REJECTED: "rejected",
}
```

### 6. Validation Rules
```typescript
VALIDATION_RULES = {
  description: {
    minLength: 20,
    maxLength: 2000,
  },
  phone: {
    pattern: /^[0-9]{10}$/,
    message: "Please enter a valid 10-digit phone number",
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address",
  },
}
```

### 7. API Endpoints
```typescript
BUYER_REQUIREMENTS_ENDPOINTS = {
  create: "/api/buyer-requirements",
  list: "/api/buyer-requirements",
  myRequirements: "/api/buyer-requirements/my-requirements",
  single: (id: string) => `/api/buyer-requirements/${id}`,
  update: (id: string) => `/api/buyer-requirements/${id}`,
  delete: (id: string) => `/api/buyer-requirements/${id}`,
  verify: "/api/buyer-requirements/verify",
  adminPending: "/api/buyer-requirements/admin/pending",
}
```

### 8. Page Routes
```typescript
BUYER_REQUIREMENTS_ROUTES = {
  post: "/buyer-requirement",
  browse: "/buyer-requirements",
  myRequirements: "/buyer-requirements/my-requirements",
  admin: "/admin/buyer-requirements",
}
```

### 9. Helper Functions (All Configurable)

**Property Type Colors:**
```typescript
getPropertyTypeColor(type: string)
```
Returns CSS classes for badges.

**Price Formatting:**
```typescript
formatPrice(price: number | null)
```
Formats ₹1,00,00,000 as "₹1 Cr", ₹1,00,000 as "₹1 Lakh"

**Date Formatting:**
```typescript
formatDate(dateString: string)
formatRelativeDate(dateString: string)
```

**Sub-Types Lookup:**
```typescript
getSubTypesByPropertyType(propertyType: string)
```

## Environment Variables

### Frontend (.env.local)
```env
# Backend API URL
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000

# Admin email for verification
NEXT_PUBLIC_ADMIN_EMAIL=rajadiglobal@gmail.com

# Site URL for links in emails
NEXT_PUBLIC_SITE_URL=https://www.merijameen.in
```

### Backend (.env.local)
```env
# MongoDB connection
MONGODB_URI=mongodb://localhost:27017/real_estate_portal

# Email configuration
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SENDER_EMAIL=noreply@merijameen.com
SENDER_PASSWORD=your_password

# Admin email
NEXT_PUBLIC_ADMIN_EMAIL=rajadiglobal@gmail.com

# CORS origins
ALLOWED_ORIGINS=http://localhost:3000,https://www.merijameen.in
```

## How to Modify Configurations

### Example 1: Add a New Property Type
1. **Frontend:** Add to `PROPERTY_TYPES` in `lib/buyer-requirements-config.ts`
```typescript
{ value: "hospitality", label: "Hospitality" }
```

2. **Add sub-types:**
```typescript
export const HOSPITALITY_SUB_TYPES = [
  { value: "hotel", label: "Hotel" },
  { value: "resort", label: "Resort" },
]
```

3. **Update helper function:**
```typescript
export const getSubTypesByPropertyType = (propertyType: string) => {
  switch (propertyType) {
    // ... existing cases
    case "hospitality":
      return HOSPITALITY_SUB_TYPES
    default:
      return []
  }
}
```

4. **Backend:** Add to `PropertyType` enum in `app/schemas.py`
```python
class PropertyType(str, Enum):
    RESIDENTIAL = "residential"
    COMMERCIAL = "commercial"
    AGRICULTURAL = "agricultural"
    INDUSTRIAL = "industrial"
    HOSPITALITY = "hospitality"  # New type
```

### Example 2: Change Validation Rules
In `lib/buyer-requirements-config.ts`:
```typescript
VALIDATION_RULES = {
  description: {
    minLength: 50,  // Changed from 20
    maxLength: 5000, // Changed from 2000
  },
  // ...
}
```

### Example 3: Add New Area Unit
In `lib/buyer-requirements-config.ts`:
```typescript
AREA_UNITS = [
  // ... existing units
  { value: "ropani", label: "Ropani (Nepal)" },
]
```

### Example 4: Change API Endpoints
If backend routes change, update in one place:
```typescript
BUYER_REQUIREMENTS_ENDPOINTS = {
  create: "/api/v2/requirements",  // Changed
  // ...
}
```

### Example 5: Change Admin Email
In `.env.local` or `.env.production`:
```env
NEXT_PUBLIC_ADMIN_EMAIL=newadmin@example.com
```
That's it! No code changes needed.

## Benefits of This Architecture

✅ **Single Source of Truth:** All options defined in one place
✅ **Easy to Maintain:** Change once, updates everywhere
✅ **Type Safety:** TypeScript types generated from configs
✅ **Consistent:** Same options in forms, filters, and displays
✅ **Scalable:** Easy to add new options without touching components
✅ **Backend Sync:** Easy to keep frontend and backend in sync

## Files Using Configuration

### Frontend Components
- `components/buyer-requirement-form.tsx`
- `app/buyer-requirements/page.tsx`
- `app/buyer-requirements/my-requirements/page.tsx`
- `app/admin/buyer-requirements/page.tsx`

### Backend (Manual Sync Required)
- `app/schemas.py` - Enums (PropertyType, etc.)
- Keep backend enums in sync with frontend config

## Testing After Configuration Changes

1. **Frontend:**
   - Post a new requirement
   - Check dropdowns show new options
   - Browse requirements with new filters
   - Verify admin panel shows correctly

2. **Backend:**
   - Test API accepts new values
   - Check database stores correctly
   - Verify validation works

## Migration Guide

If you need to update existing data after config changes:
1. Create a migration script in `backend/scripts/`
2. Update MongoDB documents
3. Example: `scripts/migrate_new_property_types.py`

---

**Remember:** Frontend and backend enums must stay in sync!
