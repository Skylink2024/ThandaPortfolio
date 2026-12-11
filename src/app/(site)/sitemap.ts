import type { MetadataRoute } from 'next';
import { site } from '@data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/work', '/pricing', '/build', '/about', '/contact', '/faq'];
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
  }));
}
