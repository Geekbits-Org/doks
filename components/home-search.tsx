'use client';

import { Search } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';

export function HomeSearch() {
  const { enabled, hotKey, setOpenSearch } = useSearchContext();

  return (
    <button
      type="button"
      disabled={!enabled}
      onClick={() => setOpenSearch(true)}
      aria-label="Search guides and API reference"
      className="inline-flex h-16 w-full items-center gap-3 rounded-2xl border bg-card px-5 text-left text-sm text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Search aria-hidden="true" className="size-5 shrink-0" />
      <span>Search guides, API Reference...</span>
      <span className="ml-auto inline-flex items-center gap-1">
        {hotKey.map((key, index) => (
          <kbd
            key={`${key.key.toString()}-${index}`}
            className="rounded-md border bg-background px-2 py-1 text-xs"
          >
            {key.display}
          </kbd>
        ))}
      </span>
    </button>
  );
}
