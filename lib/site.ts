export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
).replace(/\/$/, '');

export const githubRepoUrl = (
  process.env.NEXT_PUBLIC_GITHUB_URL ??
  'https://github.com/Geekbits-Org/ghost-ui'
).replace(/\/$/, '');

export const docsRepoUrl = (
  process.env.NEXT_PUBLIC_DOCS_REPO_URL ??
  process.env.NEXT_PUBLIC_REPO_URL ??
  ''
).replace(/\/$/, '');

export const GHOSTCN_VERSION = '1.7.0';
