import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, LifeBuoy, MessagesSquare } from 'lucide-react';
import { CliCopyPill } from '@/components/cli-copy-pill';
import { HomeSearch } from '@/components/home-search';
import { GHOSTCN_VERSION, githubRepoUrl } from '@/lib/site';

const categories = [
  {
    title: 'Documentation',
    description: 'Create a Ghost theme or add Ghostcn to one you already own.',
    image: '/docs.avif',
    href: '/docs/getting-started/overview',
    action: 'Get started',
  },
  {
    title: 'Component Reference',
    description: 'Explore 84 Ghost-native partials with interactive previews, variants, and theme controls.',
    image: '/api.avif',
    href: '/docs/components',
    action: 'Browse components',
  },
  {
    title: 'Changelog',
    description: 'See what changed in each Ghostcn release.',
    image: '/changelog.avif',
    href: '/changelog',
    action: 'View changelog',
  },
];

const shortcuts = [
  { label: 'Create a theme', href: '/docs/getting-started/create-a-theme' },
  { label: 'Components', href: '/docs/components' },
  { label: 'Button', href: '/docs/components/primitives/button' },
  { label: 'Pricing Table', href: '/docs/components/membership/pricing-table' },
  { label: 'Styling', href: '/docs/guides/styling' },
  { label: 'Playground', href: '/docs/guides/playground' },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-20 md:px-8 md:pb-28">
      <section className="flex flex-col items-center pb-20 pt-16 text-center md:pb-24 md:pt-20">
        <a
          href="https://geekbits.dev"
          target="_blank"
          rel="noreferrer noopener"
          className="mb-7 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Built by Geekbits.dev
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
        <h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Ghostcn Documentation
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
          Build a Ghost theme with Handlebars components you own.
          <br className="hidden sm:block" />
          Get started, preview 84 interactive components, or customize them with Tailwind and CSS.
        </p>
        <div className="mt-7">
          <CliCopyPill command={`npx ghostcn@${GHOSTCN_VERSION} create my-theme`} />
        </div>
        <div className="mt-8 w-full max-w-xl">
          <HomeSearch />
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="mr-1">Popular:</span>
            {shortcuts.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full bg-secondary px-3 py-1.5 transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="categories-title">
        <h2
          id="categories-title"
          className="mb-7 text-xl font-semibold tracking-tight md:text-2xl"
        >
          Explore by category
        </h2>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group rounded-[1.75rem] border bg-card p-3 transition-colors hover:border-foreground/20"
            >
              <div className="relative aspect-[1.7] overflow-hidden rounded-[1.25rem] bg-muted">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-3 pb-3 pt-5">
                <h3 className="text-base font-semibold tracking-tight">
                  {category.title}
                </h3>
                <p className="mt-1.5 min-h-12 text-sm leading-6 text-muted-foreground">
                  {category.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  {category.action}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="support-title" className="mt-20 md:mt-24">
        <h2
          id="support-title"
          className="mb-7 text-xl font-semibold tracking-tight md:text-2xl"
        >
          Community &amp; support
        </h2>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <a
            href={githubRepoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center gap-4 rounded-[1.75rem] border bg-card p-5 transition-colors hover:border-foreground/20 md:p-6"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <MessagesSquare aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">Ghostcn on GitHub</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Browse the source and contribute to Ghostcn.
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground sm:inline-flex">
              View repository <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </a>
          <a
            href={`${githubRepoUrl}/issues`}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center gap-4 rounded-[1.75rem] border bg-card p-5 transition-colors hover:border-foreground/20 md:p-6"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <LifeBuoy aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">Need help?</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Report a bug or suggest a documentation improvement.
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground sm:inline-flex">
              Open GitHub Issues <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
