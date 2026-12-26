import type { MetadataRoute } from 'next'
import { siteOrigin } from '@/data/profile'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return siteOrigin
    ? {rules: {userAgent: '*', allow: '/'}, sitemap: new URL('sitemap.xml', siteOrigin).href}
    : {rules: {userAgent: '*', disallow: '/'}}
}
