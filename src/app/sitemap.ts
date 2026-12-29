import { projects } from '@/data/projects'
import type { MetadataRoute } from 'next'
import { siteOrigin } from '@/data/profile'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return []
  return [
    '',
    'projects/',
    ...projects.map((p) => 'projects/' + p.slug + '/'),
    'certifications/',
    'stack/',
    'about/',
    'contact/',
  ].map((path) => ({ url: new URL(path, siteOrigin).href }))
}
