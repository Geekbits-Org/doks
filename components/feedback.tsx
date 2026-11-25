'use client';

import { useState, useTransition } from 'react';
import { ArrowUpRight, ThumbsDown, ThumbsUp } from 'lucide-react';
import { githubRepoUrl } from '@/lib/site';

export function Feedback({
  pagePath,
  onSendAction,
}: {
  pagePath: string;
  onSendAction: (pagePath: string, helpful: boolean) => Promise<void>;
}) {
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const [error, setError] = useState(false);
  const [isPending, startTransition] = useTransition();

  function send(helpful: boolean) {
    setError(false);
    startTransition(async () => {
      try {
        await onSendAction(pagePath, helpful);
        setChoice(helpful ? 'yes' : 'no');
      } catch {
        setError(true);
      }
    });
  }

  const issueUrl = `${githubRepoUrl}/issues/new?title=${encodeURIComponent(`Docs feedback: ${pagePath}`)}`;

  return (
    <section className="mt-10 border-t pt-6" aria-label="Page feedback">
      {choice ? (
        <div role="status" className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>Thanks for your feedback.</span>
          {choice === 'no' && (
            <a
              href={issueUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4"
            >
              Suggest an improvement on GitHub
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <p className="mr-1 text-sm font-medium">Was this helpful?</p>
          <button
            type="button"
            disabled={isPending}
            onClick={() => send(true)}
            className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
            aria-label="Yes, this page was helpful"
          >
            <ThumbsUp aria-hidden="true" className="size-4" />
            Yes
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() => send(false)}
            className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
            aria-label="No, this page was not helpful"
          >
            <ThumbsDown aria-hidden="true" className="size-4" />
            No
          </button>
          {isPending && (
            <span className="text-sm text-muted-foreground" role="status">
              Sending…
            </span>
          )}
          {error && (
            <span className="text-sm text-destructive" role="alert">
              Could not send feedback. Please try again.
            </span>
          )}
        </div>
      )}
    </section>
  );
}
