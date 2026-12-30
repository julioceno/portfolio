import type { MetadataRoute } from 'next';

import { siteUrl } from '@/lib/seo/site-url';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/' },
    sitemap: new URL('sitemap.xml', siteUrl).href,
  };
}
