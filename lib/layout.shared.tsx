import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: null,
      url: '/',
    },
    links: [
      { text: 'Docs', url: '/docs' },
      { text: 'Changelog', url: '/changelog' },
    ],
  };
}
