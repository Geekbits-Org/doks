import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: null,
      url: '/',
    },
    links: [
      { text: 'Docs', url: '/docs/getting-started/overview' },
      { text: 'Components', url: '/docs/components' },
      { text: 'Changelog', url: '/changelog' },
    ],
  };
}
