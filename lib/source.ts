import { createElement } from 'react';
import { defineDocs } from 'fumadocs-mdx/macro';
import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';
import { NavLabel } from '@/components/nav-label';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    postprocess: {
      includeProcessedMarkdown: true,
    },
    schema: pageSchema.extend({
      badge: z.enum(['New', 'Beta', 'Deprecated']).optional(),
    }),
  },
  meta: {
    schema: metaSchema,
  },
});

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  plugins: ({ typedPlugin }) => [
    lucideIconsPlugin(),
    typedPlugin({
      transformPageTree: {
        file(node, file) {
          if (!file) return node;

          const page = this.storage.read(file);
          const badge =
            page?.format === 'page' && 'badge' in page.data
              ? page.data.badge
              : undefined;

          if (badge) {
            node.name = createElement(NavLabel, {
              name: node.name,
              badge,
            });
          }

          return node;
        },
      },
    }),
  ],
});

export const changelog = defineDocs({
  dir: 'content/changelog',
  docs: {
    schema: pageSchema.extend({
      date: z.coerce.date(),
    }),
  },
});

export const changelogSource = loader({
  baseUrl: '/changelog',
  source: changelog.toFumadocsSource(),
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
  /\/$/,
  '',
);

export const docsLlms = llms(source, {
  renderUrl: (item) => `${siteUrl}${item.url}`,
  renderPage: async (page) =>
    `# ${page.data.title} (${siteUrl}${page.url})\n\n${await page.data.getText('processed')}`,
});
