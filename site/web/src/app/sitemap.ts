import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/url';

const routes = ['', '/programa', '/comunidad', '/aliados', '/unete', '/privacidad'];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return routes.map((r) => ({ url: new URL(r || '/', base).toString(), changeFrequency: 'monthly', priority: r === '' ? 1 : 0.7 }));
}
