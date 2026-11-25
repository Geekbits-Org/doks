import type { Metadata } from 'next';
import type { ComponentPropsWithoutRef } from 'react';
import {
  ChangelogTimeline,
  type ChangelogTimelineEntry,
} from '@/components/changelog';
import { getMDXComponents } from '@/components/mdx';
import { changelogSource } from '@/lib/source';

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'Published Ghostcn CLI, component registry, and theme starter releases.',
  openGraph: {
    title: 'Changelog',
    description: 'Published Ghostcn CLI, component registry, and theme starter releases.',
    images: ['/og/changelog'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/changelog'],
  },
};

export default function Page() {
  const entries: ChangelogTimelineEntry[] = changelogSource
    .getPages()
    .map((page) => {
      const MDX = page.data.body;
      const slugPrefix = page.slugs.join('-') || 'release';
      const scopedId = (rawId?: string) => (rawId ? `${slugPrefix}-${rawId}` : undefined);

      return {
        id: slugPrefix,
        title: page.data.title,
        description: page.data.description,
        date: page.data.date,
        categories: page.data.toc
          .filter((item) => item.depth === 2)
          .map(({ url, title }) => ({
            id: `#${slugPrefix}-${url.replace(/^#/, '')}`,
            title,
          })),
        body: (
          <MDX
            components={getMDXComponents({
              h2: ({ id, ...props }: ComponentPropsWithoutRef<'h2'>) => (
                <h2 id={scopedId(id)} {...props} />
              ),
              h3: ({ id, ...props }: ComponentPropsWithoutRef<'h3'>) => (
                <h3 id={scopedId(id)} {...props} />
              ),
            })}
          />
        ),
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 md:px-8 md:py-24">
      <header className="mb-8 border-b pb-8 md:mb-12 md:pb-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Ghostcn releases
        </p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Changelog
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          Published updates to the Ghostcn CLI, Handlebars component registry, design presets, and starter themes.
        </p>
      </header>
      <ChangelogTimeline entries={entries} />
    </main>
  );
}
