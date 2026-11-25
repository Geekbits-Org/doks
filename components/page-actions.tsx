"use client"

import { Check, Copy, FileText } from "lucide-react"
import { useState } from "react"

export function PageActions({ markdown }: { markdown: string }) {
  const [copied, setCopied] = useState(false)

  async function copyMarkdown() {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="not-prose mb-6 flex flex-wrap items-center gap-2 border-b pb-4">
      <button
        type="button"
        onClick={copyMarkdown}
        className="inline-flex items-center gap-1.5 rounded-md border bg-fd-card px-2.5 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:border-fd-foreground/25 hover:text-fd-foreground"
      >
        {copied ? (
          <>
            <Check aria-hidden="true" className="size-3.5" />
            Copied Markdown
          </>
        ) : (
          <>
            <Copy aria-hidden="true" className="size-3.5" />
            Copy Markdown
          </>
        )}
      </button>
      <a
        href="/llms.txt"
        className="inline-flex items-center gap-1.5 rounded-md border bg-fd-card px-2.5 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:border-fd-foreground/25 hover:text-fd-foreground"
      >
        <FileText aria-hidden="true" className="size-3.5" />
        llms.txt
      </a>
    </div>
  )
}
