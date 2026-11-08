'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu } from 'lucide-react';
import type { BaseSlots } from 'fumadocs-ui/layouts/shared';
import type { ComponentProps } from 'react';
import { Container as DocsContainer } from 'fumadocs-ui/layouts/docs/slots/container';
import { useDocsLayout } from 'fumadocs-ui/layouts/docs';
import { useHomeLayout } from 'fumadocs-ui/layouts/home';
import { FullSearchTrigger, SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';

type SiteHeaderProps = Pick<
  BaseSlots,
  'searchTrigger' | 'themeSwitch'
> & {
  sidebarTrigger?: React.ComponentType<React.ComponentProps<'button'>>;
};

function SiteHeader({
  searchTrigger,
  themeSwitch: ThemeSwitch,
  sidebarTrigger: SidebarTrigger,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const SearchField = searchTrigger && searchTrigger.full;
  const SearchButton = searchTrigger && searchTrigger.sm;
  const githubUrl = process.env.NEXT_PUBLIC_REPO_URL ?? 'https://github.com/Geekbits-Org/ghost-ui';

  return (
    <header
      id="nd-nav"
      className="sticky top-0 z-50 isolate w-full bg-fd-background shadow-sm"
    >
      <div className="flex h-16 items-center gap-4 border-b px-6 md:px-8">
        <Link
          href="/"
          aria-label="Ghostcn documentation home"
          className="inline-flex shrink-0 items-center gap-2.5 font-semibold"
        >
          <svg aria-hidden="true" viewBox="0 0 64 64" className="size-8">
            <rect width="64" height="64" rx="15" fill="var(--logo-mark)" />
            <path
              fill="var(--logo-mark-foreground)"
              d="M16 13h18c12 0 20 7.6 20 19s-8 19-20 19H16V13Zm13 29h5c7.1 0 11-3.4 11-10s-3.9-10-11-10h-5v20Z"
            />
          </svg>
          <span>Ghostcn</span>
        </Link>

        <div className="ml-auto flex min-w-0 items-center gap-3">
          {SearchField && (
            <SearchField
              hideIfDisabled
              className="hidden w-[22rem] lg:flex"
            />
          )}
          {SearchButton && (
            <SearchButton
              hideIfDisabled
              className="p-2 lg:hidden"
              aria-label="Search documentation"
            />
          )}
          <Link
            href="/llms.txt"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            llms.txt
          </Link>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            GitHub
          </a>
          <a
            href="https://geekbits.dev/contact"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Hire us
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      <div className="flex h-14 items-center justify-between border-b px-6 md:px-8">
        <nav aria-label="Main navigation" className="flex h-full items-center gap-8">
          <Link
            href="/docs"
            aria-current={pathname.startsWith('/docs') ? 'page' : undefined}
            className={`flex h-full items-center border-b-2 px-1 text-sm transition-colors ${
              pathname.startsWith('/docs')
                ? 'border-fd-primary text-fd-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Documentation
          </Link>
          <Link
            href="/changelog"
            aria-current={pathname === '/changelog' ? 'page' : undefined}
            className={`flex h-full items-center border-b-2 px-1 text-sm transition-colors ${
              pathname === '/changelog'
                ? 'border-fd-primary text-fd-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Changelog
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {SidebarTrigger && (
            <SidebarTrigger className="p-2 md:hidden" aria-label="Toggle sidebar">
              <Menu aria-hidden="true" className="size-5" />
            </SidebarTrigger>
          )}
          {ThemeSwitch && <ThemeSwitch />}
        </div>
      </div>
    </header>
  );
}

export function HomeSiteHeader() {
  const { slots } = useHomeLayout();
  return <SiteHeader {...slots} />;
}

export function DocsSiteHeader() {
  const { slots } = useDocsLayout();

  return (
    <SiteHeader
      searchTrigger={{ full: FullSearchTrigger, sm: SearchTrigger }}
      themeSwitch={ThemeSwitch}
      sidebarTrigger={slots.sidebar.trigger}
    />
  );
}

export function DocsShellContainer(props: ComponentProps<typeof DocsContainer>) {
  return (
    <>
      <DocsSiteHeader />
      <DocsContainer {...props} />
    </>
  );
}
