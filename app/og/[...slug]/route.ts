import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { source } from '@/lib/source';

export const revalidate = false;

export async function GET(
  _request: Request,
  context: RouteContext<'/og/[...slug]'>,
) {
  const { slug } = await context.params;
  const [kind, ...pageSlug] = slug;

  if (kind === 'docs') {
    const page = source.getPage(pageSlug);
    if (!page) notFound();

    return generateOGImage({
      title: page.data.title,
      description: page.data.description,
      site: 'Ghostcn',
      primaryColor: '#f6f4f0',
      primaryTextColor: '#171614',
      width: 1200,
      height: 630,
    });
  }

  if (kind === 'changelog') {
    return generateOGImage({
      title: 'Changelog',
      description: 'Published Ghostcn CLI, component registry, and theme starter releases.',
      site: 'Ghostcn',
      primaryColor: '#f6f4f0',
      primaryTextColor: '#171614',
      width: 1200,
      height: 630,
    });
  }

  if (kind === 'site') {
    return generateOGImage({
      title: 'Ghostcn Documentation',
      description: 'Guides and component reference for building Ghost themes with Ghostcn.',
      site: 'Ghostcn',
      primaryColor: '#f6f4f0',
      primaryTextColor: '#171614',
      width: 1200,
      height: 630,
    });
  }

  notFound();
}

export function generateStaticParams() {
  return [
    { slug: ['site'] },
    { slug: ['changelog'] },
    ...source.getPages().map((page) => ({ slug: ['docs', ...page.slugs] })),
  ];
}
