"use client"

import { Check, Copy, Terminal } from "lucide-react"
import { useState } from "react"

export function CliCopyPill({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy command: ${command}`}
      className="group inline-flex max-w-full items-center gap-2.5 rounded-full border bg-card px-4 py-2 font-mono text-xs text-foreground shadow-xs transition-colors hover:border-foreground/30 sm:text-sm"
    >
      <Terminal
        aria-hidden="true"
        className="size-3.5 shrink-0 text-muted-foreground"
      />
      <span className="truncate">{command}</span>
      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors group-hover:text-foreground">
        {copied ? (
          <Check aria-hidden="true" className="size-3.5" />
        ) : (
          <Copy aria-hidden="true" className="size-3.5" />
        )}
      </span>
    </button>
  )
}
