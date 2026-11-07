import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, LifeBuoy, MessagesSquare } from 'lucide-react';
import { HomeSearch } from '@/components/home-search';

const categories = [
  {
    title: 'Documentation',
    description: 'Clear, structured documentation to help you get started.',
    image: '/docs.avif',
    href: '/docs',
    action: 'Get started',
  },
  {
    title: 'API Reference',
    description: 'Complete information for developers building with our API.',
    image: '/api.avif',
    href: '/docs',
    action: 'Go to API Reference',
  },
  {
    title: 'Changelog',
    description: 'Stay up to date with the latest product updates.',
    image: '/changelog.avif',
    href: '/changelog',
    action: 'View changelog',
  },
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
          Guides &amp; Documentation
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
          Clear, structured documentation to help you get started faster.
          <br className="hidden sm:block" />
          Explore guides, API references, and best practices.
        </p>
        <div className="mt-10 w-full max-w-xl">
          <HomeSearch />
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="mr-1">Search shortcuts:</span>
            <Link
              href="/docs/getting-started/overview"
              className="rounded-full bg-secondary px-3 py-1.5 transition-colors hover:text-foreground"
            >
              Overview
            </Link>
            <Link
              href="/docs/getting-started/set-up-your-workspace"
              className="rounded-full bg-secondary px-3 py-1.5 transition-colors hover:text-foreground"
            >
              Set Up Your Workspace
            </Link>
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
            href="https://discord.com"
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center gap-4 rounded-[1.75rem] border bg-card p-5 transition-colors hover:border-foreground/20 md:p-6"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <MessagesSquare aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">Join the community</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                Meet other builders and share what you&apos;re making.
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground sm:inline-flex">
              Join Discord <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </a>
          <a
            href="https://geekbits.dev/contact"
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
                Get in touch with our support team.
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground sm:inline-flex">
              Contact support <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
