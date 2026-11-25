import Link from 'next/link';
import { GHOSTCN_VERSION, githubRepoUrl } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-card/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <svg aria-hidden="true" viewBox="0 0 64 64" className="size-7 shrink-0">
            <rect width="64" height="64" rx="15" fill="var(--logo-mark)" />
            <path
              d="M32 14c-9.9 0-17 7.1-17 17v17.5a2 2 0 0 0 3.2 1.6l4.6-3.4a2 2 0 0 1 2.4 0l5.6 4.1a2 2 0 0 0 2.4 0l5.6-4.1a2 2 0 0 1 2.4 0l4.6 3.4a2 2 0 0 0 3.2-1.6V31c0-9.9-7.1-17-17-17Z"
              fill="var(--logo-mark-foreground)"
            />
            <circle cx="26" cy="30" r="3" fill="var(--logo-mark)" />
            <circle cx="38" cy="30" r="3" fill="var(--logo-mark)" />
          </svg>
          <div>
            <p className="text-sm font-semibold leading-none">
              Ghostcn{' '}
              <span className="ml-1 font-mono text-xs font-normal text-muted-foreground">
                v{GHOSTCN_VERSION}
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Open-source Handlebars components for Ghost CMS themes.
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
        >
          <Link
            href="/docs/getting-started/overview"
            className="transition-colors hover:text-foreground"
          >
            Docs
          </Link>
          <Link
            href="/docs/components"
            className="transition-colors hover:text-foreground"
          >
            Components
          </Link>
          <Link
            href="/changelog"
            className="transition-colors hover:text-foreground"
          >
            Changelog
          </Link>
          <a
            href="/llms.txt"
            className="transition-colors hover:text-foreground"
          >
            llms.txt
          </a>
          <a
            href="https://www.npmjs.com/package/ghostcn"
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-foreground"
          >
            npm
          </a>
          <a
            href={githubRepoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
