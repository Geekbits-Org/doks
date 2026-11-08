import type { Metadata } from 'next';
import {
  ChangelogTimeline,
  type ChangelogTimelineEntry,
} from '@/components/changelog';
import { getMDXComponents } from '@/components/mdx';
import { changelogSource } from '@/lib/source';

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'New features, improvements, and fixes.',
  openGraph: {
    title: 'Changelog',
    description: 'New features, improvements, and fixes.',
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

      return {
        id: page.url,
        title: page.data.title,
        description: page.data.description,
        date: page.data.date,
        categories: page.data.toc
          .filter((item) => item.depth === 2)
          .map(({ url, title }) => ({ id: url, title })),
        body: <MDX components={getMDXComponents()} />,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 md:px-8 md:py-24">
      <header className="mb-8 border-b pb-8 md:mb-12 md:pb-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Product updates
        </p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Changelog
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          The latest features, improvements, and fixes from the team.
        </p>
      </header>
      <ChangelogTimeline entries={entries} />
    </main>
  );
}
