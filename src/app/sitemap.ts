import type { MetadataRoute } from 'next'
import { siteOrigin } from '@/data/profile'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return []
  return ['', 'projects/', 'projects/pantrypal/', 'certifications/', 'stack/', 'about/', 'contact/'].map(path => ({url: new URL(path, siteOrigin).href}))
}
