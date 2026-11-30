import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { feederForHost } from '@/lib/feeders';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * Per-host sitemap. A feeder's sitemap advertises only its own URL —
 * cross-host URLs would confuse Google on new domains.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers();
  const feeder = feederForHost(h.get('host'));
  if (!feeder) return [];
  return [{
    url: `https://${feeder.host}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1.0,
  }];
}
