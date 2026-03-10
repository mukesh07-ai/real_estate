# Core App Files

This directory contains the essential Next.js 13+ App Router files that define the root structure and global behavior of the application.

## Directory Structure

```
core/
├── layout.tsx          # Root layout (required)
├── page.tsx            # Home page (required)
├── error.tsx           # Global error boundary
├── loading.tsx         # Global loading UI
├── not-found.tsx       # Global 404 page
├── globals.css         # Global styles
└── README.md           # This documentation
```

## Files Overview

### `layout.tsx`
- **Purpose**: Root layout component (required by Next.js)
- **Function**: Defines the overall page structure, metadata, and global components
- **Features**:
  - Global metadata and SEO configuration
  - Theme provider setup
  - Analytics integration
  - Ad components
  - Navigation and footer
  - Structured data (JSON-LD)

### `page.tsx`
- **Purpose**: Home page component (required by Next.js)
- **Function**: Renders the main landing page
- **Features**:
  - Hero section
  - Featured properties
  - Search functionality
  - Property categories

### `error.tsx`
- **Purpose**: Global error boundary
- **Function**: Catches and displays errors throughout the app
- **Features**:
  - Error logging
  - User-friendly error messages
  - Recovery options

### `loading.tsx`
- **Purpose**: Global loading UI
- **Function**: Shows loading states during page transitions
- **Features**:
  - Skeleton loading
  - Progress indicators
  - Consistent loading experience

### `not-found.tsx`
- **Purpose**: Global 404 page
- **Function**: Displays when pages are not found
- **Features**:
  - User-friendly 404 message
  - Navigation suggestions
  - Search functionality

### `globals.css`
- **Purpose**: Global CSS styles
- **Function**: Defines base styles, CSS variables, and utilities
- **Features**:
  - Tailwind CSS imports
  - CSS custom properties (variables)
  - Dark mode support
  - Utility classes

## Next.js 13+ App Router Conventions

### Required Files
- **`layout.tsx`**: Must be present in `app/` directory
- **`page.tsx`**: Must be present in `app/` directory

### Optional Global Files
- **`error.tsx`**: Global error handling
- **`loading.tsx`**: Global loading states
- **`not-found.tsx`**: Global 404 page
- **`globals.css`**: Global styles (imported in layout)

## Benefits of Organization

1. **Clear Separation**: Core app files are separated from feature directories
2. **Easy Maintenance**: All root-level files in one location
3. **Better Discoverability**: Developers know where to find core functionality
4. **Consistent Structure**: Follows Next.js best practices

## Usage

These files are automatically used by Next.js:
- `layout.tsx` wraps all pages
- `page.tsx` renders at the root route (`/`)
- `error.tsx` catches errors globally
- `loading.tsx` shows during page transitions
- `not-found.tsx` shows for 404 errors
- `globals.css` is imported in the layout

## Notes

- All files maintain their original functionality
- URLs and routing remain unchanged
- No breaking changes to existing behavior
- Improved organization for better maintainability 