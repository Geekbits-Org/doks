import type { ReactNode } from 'react';

export interface ChangelogTimelineEntry {
  id: string;
  title: string;
  description?: string;
  date: Date;
  categories: { id: string; title: ReactNode }[];
  body: ReactNode;
}

export function ChangelogTimeline({
  entries,
}: {
  entries: ChangelogTimelineEntry[];
}) {
  return (
    <div className="divide-y divide-border">
      {entries.map((entry, index) => (
        <article
          key={entry.id}
          id={entry.id}
          className="grid gap-8 py-10 first:pt-0 md:grid-cols-[minmax(13rem,0.72fr)_minmax(0,1.5fr)] md:gap-12 md:py-14"
        >
          <aside className="flex flex-col items-start gap-4 md:sticky md:top-36 md:self-start">
            <div className="flex flex-wrap items-center gap-2">
              <time
                dateTime={entry.date.toISOString().slice(0, 10)}
                className="inline-flex rounded-xl bg-secondary px-4 py-2 text-base font-semibold text-secondary-foreground"
              >
                {entry.date.toLocaleDateString('en', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  timeZone: 'UTC',
                })}
              </time>
              {index === 0 && (
                <span className="inline-flex rounded-full border bg-card px-2.5 py-0.5 text-xs font-medium text-foreground">
                  Latest
                </span>
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                <a href={`#${entry.id}`} className="hover:underline underline-offset-4">
                  {entry.title}
                </a>
              </h2>
              {entry.description && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {entry.description}
                </p>
              )}
            </div>
            {entry.categories.length > 0 && (
              <ul className="flex flex-col gap-2">
                {entry.categories.map((category) => (
                  <li key={category.id} className="text-sm">
                    <a
                      href={category.id}
                      className="text-muted-foreground transition-colors hover:text-foreground hover:underline underline-offset-4"
                    >
                      {category.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </aside>
          <div className="min-w-0 space-y-5 [&_h2]:mb-0 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2:first-child]:mt-0 [&_li]:pl-2 [&_li]:leading-7 [&_li::marker]:text-muted-foreground [&_p]:leading-7 [&_ul]:my-0 [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-5">
            {entry.body}
          </div>
        </article>
      ))}
    </div>
  );
}
