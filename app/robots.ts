import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { feederForHost } from '@/lib/feeders';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  const feeder = feederForHost(h.get('host'));
  const host = feeder?.host || 'gar-feeders.local';
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/_next/', '/api/'] },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'SemrushBot', disallow: '/' },
      { userAgent: 'AhrefsBot', disallow: '/' },
    ],
    sitemap: `https://${host}/sitemap.xml`,
  };
}
