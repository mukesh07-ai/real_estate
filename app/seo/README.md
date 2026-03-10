# SEO Directory

This directory contains all SEO-related files for the real estate portal application, organized for better maintainability and clarity.

## Directory Structure

```
seo/
├── robots.ts              # Robots.txt generation for search engines
├── sitemap.ts             # XML sitemap generation for search engines
├── sitemap/               # Human-readable sitemap page
│   └── page.tsx           # Sitemap page component
└── README.md              # This documentation file
```

## Files Overview

### `robots.ts`
- **Purpose**: Generates the robots.txt file for search engines
- **Function**: Controls which pages search engines can crawl and index
- **Access**: Available at `/robots.txt`
- **Features**:
  - Allows crawling of all public pages
  - Blocks API routes (`/api/`)
  - Blocks debug and test pages
  - References the XML sitemap location

### `sitemap.ts`
- **Purpose**: Generates the XML sitemap for search engines
- **Function**: Provides structured data about all website pages
- **Access**: Available at `/sitemap.xml`
- **Features**:
  - Includes all main pages with priorities
  - Sets appropriate change frequencies
  - Includes property type search pages
  - Includes authentication and legal pages

### `sitemap/page.tsx`
- **Purpose**: Human-readable sitemap page for users
- **Function**: Provides navigation overview for website visitors
- **Access**: Available at `/sitemap`
- **Features**:
  - Organized sections (Main Pages, Authentication, Property Types, etc.)
  - Descriptive links with explanations
  - Quick action buttons
  - SEO-friendly metadata

## SEO Benefits

### For Search Engines
1. **Robots.txt**: Guides crawlers on what to index
2. **XML Sitemap**: Helps search engines discover and understand site structure
3. **Structured Data**: Provides clear page priorities and update frequencies

### For Users
1. **Human Sitemap**: Easy navigation overview
2. **Clear Organization**: Logical grouping of related pages
3. **Quick Access**: Direct links to important sections

## Configuration

### Environment Variables
- `NEXT_PUBLIC_SITE_URL`: Base URL for the website (defaults to 'https://merijameen.com')

### Customization
- **Add New Pages**: Update `sitemap.ts` to include new pages
- **Modify Crawling Rules**: Update `robots.ts` to change what search engines can access
- **Update Sitemap Page**: Modify `sitemap/page.tsx` to reflect new site structure

## Best Practices

1. **Keep Updated**: Regularly update sitemap when adding new pages
2. **Monitor Performance**: Check search console for sitemap submission status
3. **Test URLs**: Ensure all sitemap URLs are accessible
4. **Optimize Priorities**: Set appropriate priorities for different page types

## Related Files

- **Layout**: `app/layout.tsx` - Contains global SEO metadata
- **Pages**: Individual page components with specific SEO metadata
- **Components**: SEO-related components in `components/` directory

## Notes

- All files use Next.js 13+ App Router conventions
- Files are automatically generated at build time
- No manual maintenance required for basic functionality
- Easy to extend and customize as needed 