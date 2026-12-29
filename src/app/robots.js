import { siteUrl } from '@/lib/site';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/dashboard/', '/admin/', '/api/'] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
