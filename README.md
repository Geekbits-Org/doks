# Authoring guide

This checkout powers the [Ghostcn documentation](https://ghostcn.geekbits.dev) on the Doks template. Run
`pnpm install --frozen-lockfile`, then `pnpm dev` to preview it. Run `pnpm build`
before handing off changes.

- **Getting started:** new and existing Ghost themes.
- **Guides:** styling, composition, native Ghost behavior, the playground, and safe updates.
- **Components:** Handlebars usage, options, styles, and installed files for all 23 components.
- **Changelog:** published Ghostcn releases. See [npm](https://www.npmjs.com/package/ghostcn) for release versions.

Component pages describe the released Ghostcn registry. Use the local Ghostcn
playground for interactive previews; the docs site doesn't run the Ghost theme
components or ship with the npm package.

For production, set `NEXT_PUBLIC_SITE_URL=https://ghostcn.geekbits.dev` in the
hosting environment before building. The sitemap, social metadata, and
machine-readable docs use that URL. Local development defaults to `http://localhost:3000`.
Set `NEXT_PUBLIC_REPO_URL` to enable edit-page links to the repository’s `main` branch.

All documentation content lives in `content/`. Folders define sections, MDX files define pages, and Fumadocs builds the sidebar from that tree. Content is stored in Git, so edit the files and commit them with the rest of your changes.

## Add a page

1. Create `content/docs/<section>/<page-name>.mdx` using a kebab-case file name.
2. Add frontmatter at the top of the file:

   ```mdx
   ---
   title: Page Title
   description: One-line summary.
   icon: BookOpen
   badge: New
   ---
   ```

   `description`, `icon`, and `badge` are optional. Badges can be `New`, `Beta`, or `Deprecated`.
3. Add the page name to the section's `meta.json` `pages` list if you want a specific sidebar position. Keep `"..."` at the end so other pages and subfolders are included automatically.

## Add or remove a section

To add a section, create a kebab-case folder under `content/docs/`, for example `content/docs/fundamentals/`. Give it a `meta.json` to set its sidebar title and page order:

```json
{
  "title": "Fundamentals",
  "defaultOpen": true,
  "pages": ["overview", "..."]
}
```

Add MDX pages and nested folders inside it. The final `"..."` in `content/docs/meta.json` automatically includes new top-level section folders. New sections go after the explicitly ordered sections, alphabetically. To put one in a particular position, add its folder name to the `pages` list before `"..."`.

To remove a section, delete its folder and remove its name from `content/docs/meta.json`. No application code changes are needed when adding or removing sections.

## Nest a section

Create a subfolder inside any section and add a `meta.json` with a title and `pages` list. Include `"..."` so new pages or subfolders inside it are picked up. Add an `index.mdx` to give the nested group a landing page. Keep nesting to about three levels.

## Add a changelog entry

Create `content/changelog/YYYY-MM-DD-short-slug.mdx` with `title`, `description`, and `date` frontmatter:

```mdx
---
title: Release title
description: One-line summary.
date: 2026-11-01
---

Describe the changes in this release.
```

The date controls newest-first ordering and month grouping on `/changelog`.

## Components available in MDX

- `Callout`
- `Card` and `Cards`
- `Tabs` and `Tab`
- `Steps` and `Step`
- `Accordions` and `Accordion`
- Fenced code blocks, with an optional `title="file.ts"` label

## Rules and preview

- A page URL may appear only once in the sidebar tree.
- Page and section icons use Lucide component names, such as `BookOpen` ([icon list](https://lucide.dev/icons)).
- Link to another page with a relative file path, for example `[Webhooks](../integrations/webhooks-overview.mdx)`.
- Run `pnpm dev` and check the sidebar and page before opening a PR.
