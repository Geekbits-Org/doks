import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { changelogSource, source } from '@/lib/source';

export default function sitemap(): MetadataRoute.Sitemap {
  const latestReleaseDate = changelogSource
    .getPages()
    .map((page) => page.data.date)
    .sort((a, b) => b.getTime() - a.getTime())[0];

  return [
    { url: siteUrl, lastModified: latestReleaseDate },
    ...source.getPages().map((page) => ({ url: `${siteUrl}${page.url}` })),
    { url: `${siteUrl}/changelog`, lastModified: latestReleaseDate },
  ];
}
