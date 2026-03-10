import { MetadataRoute } from 'next'
import { getAllProperties } from '@/lib/api-service'

export const revalidate = 3600 // Revalidate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.merijameen.in'
  
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}/search`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ]

  // Get all properties for dynamic pages
  try {
    const response = await getAllProperties()
    
    if (response.success && response.data) {
      const propertyPages: MetadataRoute.Sitemap = response.data.map((property) => ({
        url: `${siteUrl}/property/${property.id}`,
        lastModified: property.updatedAt || property.createdAt,
        changeFrequency: 'weekly' as const,
        priority: property.featured ? 0.8 : 0.7,
      }))
      
      return [...staticPages, ...propertyPages]
    }
  } catch (error) {
    console.error('Error generating sitemap:', error)
  }

  return staticPages
}
