# Frontend Security Implementation

## Overview
This document describes the security measures implemented to protect the frontend application from abuse, DDoS attacks, and malicious activities.

## 🛡️ Security Features

### 1. **Rate Limiting** (`lib/rate-limiter.ts`)

Client-side rate limiting to prevent abuse:

- **AI Search**: 5 requests/minute, blocks for 5 minutes
- **Search**: 30 requests/minute, blocks for 2 minutes  
- **Contact Forms**: 3 requests/5 minutes, blocks for 10 minutes
- **File Upload**: 5 requests/5 minutes, blocks for 15 minutes
- **Property Views**: 100 requests/minute (read-only)
- **Default API**: 60 requests/minute, blocks for 3 minutes

#### Usage:
```typescript
import { useRateLimiter } from '@/lib/rate-limiter'

const { checkLimit } = useRateLimiter('ai-search')

const handleSubmit = async () => {
  const check = checkLimit()
  if (!check.allowed) {
    // Show error: Too many requests
    return
  }
  // Proceed with request
}
```

### 2. **Secure API Client** (`lib/api-client.ts`)

Centralized API client with built-in security:

- ✅ Automatic rate limiting integration
- ✅ Request signing with timestamps
- ✅ Timeout protection (30s default)
- ✅ Automatic error handling
- ✅ Standardized response format

#### Usage:
```typescript
import { apiClient } from '@/lib/api-client'

// Automatically applies rate limiting for 'ai-search' endpoint
const response = await apiClient.post('/api/ai-search', 
  { prompt: "..." },
  { endpoint: 'ai-search' }
)

if (response.error) {
  // Handle error (including rate limit errors)
}
```

### 3. **Debouncing & Throttling** (`lib/debounce.ts`)

Prevents rapid successive calls:

```typescript
import { useDebounce } from '@/lib/debounce'

// Debounce search input (waits 500ms after user stops typing)
const debouncedSearch = useDebounce(searchTerm, 500)

useEffect(() => {
  // This only runs 500ms after user stops typing
  performSearch(debouncedSearch)
}, [debouncedSearch])
```

### 4. **CORS Protection** (`next.config.mjs`)

Restricts API access to authorized domains:

**Production**: Set via `ALLOWED_ORIGINS` environment variable
**Development**: Defaults to localhost

### 5. **Security Headers**

All routes include protection against common attacks.

### 6. **Input Validation** (`ai-search-form.tsx`)

Protects against injection attacks - SQL and prompt injection patterns blocked.

## 🚨 Attack Defense: 100k Requests

**With Protection:**
- ✅ Rate limiter blocks after limit exceeded
- ✅ User blocked for configured duration
- ✅ Request signing detects automation
- ✅ CORS blocks unauthorized origins
- ✅ Server resources protected

## 📊 Rate Limit Configuration

Rate limits are fully configurable via environment variables:

### Environment Variables

All rate limit settings use the `NEXT_PUBLIC_` prefix and are configured per endpoint:

```bash
# Format: NEXT_PUBLIC_RATE_LIMIT_{ENDPOINT}_{SETTING}
# ENDPOINT: AI_SEARCH, SEARCH, CONTACT, UPLOAD, PROPERTY_VIEW, API_DEFAULT
# SETTING: MAX (requests), WINDOW_MS (time window), BLOCK_MS (block duration)

# Example: AI Search
NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_MAX=5           # 5 requests
NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_WINDOW_MS=60000 # per 1 minute (60000ms)
NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_BLOCK_MS=300000 # block 5 minutes (300000ms)
```

### Default Values

**Production (.env.production):**
- AI Search: 5/min → block 5 min
- Search: 30/min → block 2 min
- Contact: 3/5min → block 10 min
- Upload: 5/5min → block 15 min
- Property View: 100/min
- API Default: 60/min → block 3 min

**Development (.env.local):**
- More relaxed limits for testing
- AI Search: 10/min → block 3 min
- Search: 60/min → block 1 min
- Contact: 5/5min → block 5 min

### Customization Guide

See `.env.example` for detailed configuration guide including:
- Time conversion (ms to minutes)
- Example configurations (strict/moderate/relaxed)
- Per-endpoint customization
- Best practices

### How to Adjust

1. Copy values from `.env.example`
2. Modify in `.env.local` (development) or `.env.production`
3. For Railway: Set in Railway dashboard environment variables
4. Restart application to apply changes

## 🔧 Production Environment Variables

```bash
ALLOWED_ORIGINS=https://www.merijameen.in,https://merijameen.in,https://merijameen.up.railway.app
NEXT_PUBLIC_FASTAPI_BASE_URL=https://merijameenbackend.up.railway.app
```

## 🚀 Deployment Checklist

- [ ] Set `ALLOWED_ORIGINS` in Railway environment
- [ ] Verify rate limit configs
- [ ] Test rate limiting in production
- [ ] Configure backend rate limiting (critical!)
- [ ] Consider CloudFlare/CDN for additional protection
