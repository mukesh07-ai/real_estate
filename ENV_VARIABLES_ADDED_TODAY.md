# Environment Variables Updated Today

## Frontend Environment Variables (NEXT_PUBLIC_*)

### AdSense Configuration (NEW - Added for Ad Management)
```
# Enable/Disable ads globally (true or false)
NEXT_PUBLIC_ADSENSE_ENABLE=false

# Google AdSense Client ID (from Google AdSense account)
NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID=ca-pub-2345145651218546

# Ad Slot IDs (from Google AdSense account)
NEXT_PUBLIC_GOOGLE_ADSENSE_IN_CONTENT_SLOT=1
NEXT_PUBLIC_GOOGLE_ADSENSE_SIDEBAR_SLOT=5170662083
NEXT_PUBLIC_GOOGLE_ADSENSE_BANNER_TOP_SLOT=3
NEXT_PUBLIC_GOOGLE_ADSENSE_BANNER_BOTTOM_SLOT=7983693533
```

### Pricing Configuration
```
# Price for document/contact information access (in INR)
NEXT_PUBLIC_CONTACT_ACCESS_PRICE=250
NEXT_PUBLIC_DOCUMENT_ACCESS_PRICE=500

# Tax settings
NEXT_PUBLIC_ENABLE_TAX=true
NEXT_PUBLIC_TAX_RATE=18
```

### API & Site Configuration
```
# Backend API URL (FastAPI server)
NEXT_PUBLIC_FASTAPI_BASE_URL=https://merijameenbackend.up.railway.app

# Frontend Site URL
NEXT_PUBLIC_SITE_URL=https://www.merijameen.in
```

### Authentication
```
NEXTAUTH_URL=https://www.merijameen.in
NEXTAUTH_SECRET=[your-secret-key]
NEXTAUTH_ALGORITHM=HS256
```

### OAuth Configuration
```
GOOGLE_CLIENT_ID=[your-google-client-id]
GOOGLE_CLIENT_SECRET=[your-google-client-secret]
```

### Payment Gateway
```
# Razorpay Payment Gateway (Frontend Key)
NEXT_PUBLIC_RAZORPAY_KEY_ID=OoC7w09KrhAwoH
MERCHANT_ID=OoC7w09KrhAwoH
```

### Rate Limiting Configuration
```
NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_MAX=5
NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_WINDOW_MS=60000
NEXT_PUBLIC_RATE_LIMIT_AI_SEARCH_BLOCK_MS=300000

NEXT_PUBLIC_RATE_LIMIT_SEARCH_MAX=30
NEXT_PUBLIC_RATE_LIMIT_SEARCH_WINDOW_MS=60000
NEXT_PUBLIC_RATE_LIMIT_SEARCH_BLOCK_MS=120000

NEXT_PUBLIC_RATE_LIMIT_CONTACT_MAX=3
NEXT_PUBLIC_RATE_LIMIT_CONTACT_WINDOW_MS=300000
NEXT_PUBLIC_RATE_LIMIT_CONTACT_BLOCK_MS=600000

NEXT_PUBLIC_RATE_LIMIT_UPLOAD_MAX=5
NEXT_PUBLIC_RATE_LIMIT_UPLOAD_WINDOW_MS=300000
NEXT_PUBLIC_RATE_LIMIT_UPLOAD_BLOCK_MS=900000

NEXT_PUBLIC_RATE_LIMIT_PROPERTY_VIEW_MAX=100
NEXT_PUBLIC_RATE_LIMIT_PROPERTY_VIEW_WINDOW_MS=60000

NEXT_PUBLIC_RATE_LIMIT_API_DEFAULT_MAX=60
NEXT_PUBLIC_RATE_LIMIT_API_DEFAULT_WINDOW_MS=60000
NEXT_PUBLIC_RATE_LIMIT_API_DEFAULT_BLOCK_MS=180000
```

### General Configuration
```
NODE_ENV=production
ENABLE_DEBUG=false
USE_FASTAPI=true
API_TIMEOUT=10000
API_RETRIES=3
NEXT_PUBLIC_PROPERTY_SEARCH_RATE_LIMIT_MINUTES=10
```

---

## Backend Environment Variables (in .env.production)

### File Storage Configuration
```
# Storage Type: true = Volume/Filesystem, false = MongoDB GridFS
FILE_STORAGE=true

# Volume Storage Base Path
FILE_STORAGE_BASE_PATH=/real-estate-portal-volume/uploads

# URL Prefix for file downloads
FILE_STORAGE_URL_PREFIX=/api/files
```

### Database
```
MONGODB_URI=${{ MongoDB.MONGO_URL }}
DATABASE_NAME=real_estate_portal
```

### CORS Configuration
```
ALLOWED_ORIGINS=https://www.merijameen.in,https://merijameen.in,https://merijameen.up.railway.app,http://merijameen.up.railway.app
```

### Security
```
NEXTAUTH_SECRET=[your-secret]
NEXTAUTH_ALGORITHM=HS256
MAX_REQUEST_SIZE=20971520
MAX_FILE_SIZE=5242880
```

### Payment & Pricing
```
CONTACT_ACCESS_PRICE=250
DOCUMENT_ACCESS_PRICE=500
ENABLE_TAX=false
TAX_RATE=18
```

### User Configuration
```
USER_LISTING_LIMIT=5
```

### Rate Limiting (Backend)
```
RATE_LIMIT_ENABLED=true
RATE_LIMIT_REQUESTS=60
RATE_LIMIT_WINDOW=60
RATE_LIMIT_PER_MINUTE=60
REDIS_URL=${{ Redis.REDIS_URL }}
```

### Razorpay Configuration
```
RAZORPAY_KEY_ID=[your-key-id]
RAZORPAY_KEY_SECRET=[your-key-secret]
```

### Email Configuration
```
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SENDER_EMAIL=rajadiglobal@gmail.com
SENDER_PASSWORD=[your-email-password]
```

### AI Provider Configuration
```
PRIMARY_AI_PROVIDER=openai
AIML_API_KEY=9ab0d9b807f34686b52f4a91fbc31454
AIML_BASE_URL=https://api.aimlapi.com/v1
AIML_NLP_ENABLED=true
```

### Debug & Environment
```
DEBUG=false
ENVIRONMENT=production
```

---

## Key Changes Made Today

### 1. **AdSense Integration** ✅
- Added `NEXT_PUBLIC_ADSENSE_ENABLE` flag to control ad display globally
- Added Google AdSense slot IDs for different ad positions
- Created `AdsWrapper` component to gate ads based on environment variable
- Fixed hydration errors by conditionally rendering ads only after client hydration

### 2. **File Storage Unified** ✅
- Ensured all file types (images, videos, documents) use the same `FILE_STORAGE` backend setting
- When `FILE_STORAGE=true`: Files stored in volume/filesystem
- When `FILE_STORAGE=false`: Files stored in MongoDB GridFS

### 3. **Edit Mode Media Display** ✅
- Fixed media (images/videos) not displaying in edit mode
- Fixed documents not showing with links in edit mode
- Fixed state management issue where useEffect was clearing media

### 4. **Documents as Paid Feature** ✅
- Documents section is now gated by payment
- Only visible to property owner or users who purchased document access
- Shows lock icon for non-paying users with "Purchase document access" message

### 5. **Video Upload Support** ✅
- Added video upload capability alongside images
- Videos display in property gallery with thumbnails
- Videos upload to same storage backend as images

---

## How to Update in Railway Production

1. Go to your Railway Dashboard
2. Navigate to your Frontend Service (real-estate-portal)
3. Go to **Variables** section
4. Add/Update all `NEXT_PUBLIC_*` variables from the Frontend section above
5. For Backend service, add/update all non-prefixed variables from the Backend section
6. Redeploy both services for changes to take effect

**Important:** Make sure to fill in the empty values like:
- `NEXTAUTH_SECRET` - Generate a strong secret
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` - From Google OAuth
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` - From Razorpay Dashboard
- Email credentials and other sensitive information
