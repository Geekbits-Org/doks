"use client"

import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Smartphone,
  Sun,
  Tablet,
} from "lucide-react"
import { useTheme } from "next-themes"
import { useCallback, useEffect, useId, useRef, useState } from "react"

export type PreviewVariant = {
  id: string
  label: string
  code?: string
}

type ViewportSize = "desktop" | "tablet" | "mobile"
type PaletteId = "default" | "zinc" | "slate" | "stone"
type AccentId = "default" | "indigo" | "blue" | "emerald" | "rose" | "orange"
type RadiusId = "default" | "none" | "sm" | "md" | "lg"

const PALETTES: { id: PaletteId; label: string }[] = [
  { id: "default", label: "Doks" },
  { id: "zinc", label: "Zinc" },
  { id: "slate", label: "Slate" },
  { id: "stone", label: "Stone" },
]

const ACCENTS: { id: AccentId; label: string; swatch: string }[] = [
  { id: "default", label: "Default", swatch: "bg-foreground" },
  { id: "indigo", label: "Indigo", swatch: "bg-[#4f46e5]" },
  { id: "blue", label: "Blue", swatch: "bg-[#2563eb]" },
  { id: "emerald", label: "Emerald", swatch: "bg-[#047857]" },
  { id: "rose", label: "Rose", swatch: "bg-[#be123c]" },
  { id: "orange", label: "Orange", swatch: "bg-[#c2410c]" },
]

const RADII: { id: RadiusId; label: string }[] = [
  { id: "none", label: "0" },
  { id: "sm", label: "sm" },
  { id: "md", label: "md" },
  { id: "lg", label: "lg" },
]

const VIEWPORT_WIDTH: Record<ViewportSize, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
}

export function ComponentPreviewFrame({
  name,
  title,
  usage,
  variants,
}: {
  name: string
  title: string
  usage?: string
  variants?: PreviewVariant[]
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const panelId = useId()
  const { resolvedTheme } = useTheme()

  const [height, setHeight] = useState(240)
  const [loaded, setLoaded] = useState(false)
  const [activeVariant, setActiveVariant] = useState(
    () => variants?.[0]?.id ?? ""
  )
  const [viewport, setViewport] = useState<ViewportSize>("desktop")
  const [schemeOverride, setSchemeOverride] = useState<"light" | "dark" | null>(
    null
  )
  const [palette, setPalette] = useState<PaletteId>("default")
  const [accent, setAccent] = useState<AccentId>("default")
  const [radius, setRadius] = useState<RadiusId>("default")
  const [showThemeBar, setShowThemeBar] = useState(false)
  const [showSnippet, setShowSnippet] = useState(false)
  const [copied, setCopied] = useState(false)

  const effectiveScheme =
    schemeOverride ?? (resolvedTheme === "dark" ? "dark" : "light")

  const hasCustomTheme =
    schemeOverride !== null ||
    palette !== "default" ||
    accent !== "default" ||
    radius !== "default"

  const postState = useCallback(
    (overrides?: {
      scheme?: "light" | "dark"
      variant?: string
      palette?: PaletteId
      accent?: AccentId
      radius?: RadiusId
    }) => {
      frame.current?.contentWindow?.postMessage(
        {
          type: "ghostcn-preview-state",
          scheme: overrides?.scheme ?? effectiveScheme,
          variant: overrides?.variant ?? activeVariant,
          palette: overrides?.palette ?? palette,
          accent: overrides?.accent ?? accent,
          radius: overrides?.radius ?? radius,
        },
        "*"
      )
    },
    [effectiveScheme, activeVariant, palette, accent, radius]
  )

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (
        event.origin !== "null" ||
        event.source !== frame.current?.contentWindow
      )
        return

      if (event.data?.type === "ghostcn-preview-ready") {
        setLoaded(true)
        postState()
        return
      }

      if (event.data?.type === "ghostcn-preview-size") {
        const nextHeight = event.data.height
        if (Number.isFinite(nextHeight) && nextHeight > 0) {
          setHeight(Math.min(2500, Math.ceil(nextHeight)))
          setLoaded(true)
        }
      }
    }

    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [postState])

  useEffect(() => {
    postState()
  }, [postState])

  function selectVariant(id: string) {
    setActiveVariant(id)
    postState({ variant: id })
  }

  function onTabKeyDown(event: React.KeyboardEvent, index: number) {
    if (!variants?.length) return
    let next = index
    if (event.key === "ArrowRight") next = (index + 1) % variants.length
    else if (event.key === "ArrowLeft")
      next = (index - 1 + variants.length) % variants.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = variants.length - 1
    else return

    event.preventDefault()
    selectVariant(variants[next].id)
    tabRefs.current[next]?.focus()
  }

  function resetTheme() {
    setSchemeOverride(null)
    setPalette("default")
    setAccent("default")
    setRadius("default")
  }

  const activeSnippet =
    variants?.find((item) => item.id === activeVariant)?.code || usage || ""

  async function copySnippet() {
    if (!activeSnippet) return
    try {
      await navigator.clipboard.writeText(activeSnippet)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard unavailable in insecure context
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-fd-muted/40 px-3 py-2 sm:px-4">
        {variants && variants.length > 1 ? (
          <div
            role="tablist"
            aria-label={`${title} variants`}
            className="flex flex-wrap items-center gap-1"
          >
            {variants.map((variant, index) => {
              const active = variant.id === activeVariant
              return (
                <button
                  key={variant.id}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={panelId}
                  tabIndex={active ? 0 : -1}
                  onClick={() => selectVariant(variant.id)}
                  onKeyDown={(e) => onTabKeyDown(e, index)}
                  className={
                    active
                      ? "rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-foreground shadow-xs transition-colors"
                      : "rounded-md border border-transparent px-2.5 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground"
                  }
                >
                  {variant.label}
                </button>
              )
            })}
          </div>
        ) : (
          <span className="text-xs font-medium text-fd-muted-foreground">
            Interactive preview
          </span>
        )}

        <div className="ml-auto flex items-center gap-1">
          <div
            className="hidden items-center rounded-md border bg-fd-background/80 p-0.5 sm:inline-flex"
            role="group"
            aria-label="Preview viewport width"
          >
            {(
              [
                { id: "desktop", label: "Desktop", icon: Monitor },
                { id: "tablet", label: "Tablet (768px)", icon: Tablet },
                { id: "mobile", label: "Mobile (375px)", icon: Smartphone },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-label={label}
                aria-pressed={viewport === id}
                title={label}
                onClick={() => setViewport(id)}
                className={
                  viewport === id
                    ? "rounded-sm bg-fd-secondary p-1 text-fd-foreground"
                    : "rounded-sm p-1 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                }
              >
                <Icon aria-hidden="true" className="size-3.5" />
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label={`Switch preview to ${effectiveScheme === "dark" ? "light" : "dark"} mode`}
            title={`Preview ${effectiveScheme === "dark" ? "light" : "dark"} mode`}
            onClick={() =>
              setSchemeOverride(effectiveScheme === "dark" ? "light" : "dark")
            }
            className="rounded-md border bg-fd-background/80 p-1.5 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
          >
            {effectiveScheme === "dark" ? (
              <Sun aria-hidden="true" className="size-3.5" />
            ) : (
              <Moon aria-hidden="true" className="size-3.5" />
            )}
          </button>

          <button
            type="button"
            aria-label="Customize preview theme tokens"
            aria-expanded={showThemeBar}
            title="Theme palette, accent & radius"
            onClick={() => setShowThemeBar((prev) => !prev)}
            className={
              showThemeBar || hasCustomTheme
                ? "inline-flex items-center gap-1 rounded-md border border-fd-foreground/30 bg-fd-background px-2 py-1 text-xs font-medium text-fd-foreground"
                : "inline-flex items-center gap-1 rounded-md border bg-fd-background/80 px-2 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            }
          >
            <Palette aria-hidden="true" className="size-3.5" />
            <span className="hidden md:inline">Theme</span>
          </button>

          {activeSnippet && (
            <button
              type="button"
              aria-label="Toggle Handlebars usage snippet"
              aria-expanded={showSnippet}
              title="Show Handlebars usage"
              onClick={() => setShowSnippet((prev) => !prev)}
              className={
                showSnippet
                  ? "inline-flex items-center gap-1 rounded-md border border-fd-foreground/30 bg-fd-background px-2 py-1 text-xs font-medium text-fd-foreground"
                  : "inline-flex items-center gap-1 rounded-md border bg-fd-background/80 px-2 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground"
              }
            >
              <Code2 aria-hidden="true" className="size-3.5" />
              <span className="hidden md:inline">Usage</span>
            </button>
          )}

          <a
            href={`/ghostcn-previews/${name}.html`}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${title} preview in new tab`}
            title="Open preview in new tab"
            className="rounded-md border bg-fd-background/80 p-1.5 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
          >
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>

      {showThemeBar && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b bg-fd-muted/20 px-4 py-2.5 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-fd-muted-foreground">Palette</span>
            {PALETTES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={palette === item.id}
                onClick={() => setPalette(item.id)}
                className={
                  palette === item.id
                    ? "rounded border border-fd-border bg-fd-background px-2 py-0.5 font-medium text-fd-foreground"
                    : "rounded px-2 py-0.5 text-fd-muted-foreground hover:text-fd-foreground"
                }
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-fd-muted-foreground">Accent</span>
            {ACCENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={`${item.label} accent`}
                aria-pressed={accent === item.id}
                title={item.label}
                onClick={() => setAccent(item.id)}
                className={`flex size-5 items-center justify-center rounded-full border transition-transform ${
                  accent === item.id
                    ? "scale-110 border-fd-foreground ring-2 ring-fd-ring/40"
                    : "border-fd-border hover:scale-105"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-3 rounded-full ${item.swatch}`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-fd-muted-foreground">Radius</span>
            {RADII.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={
                  radius === item.id ||
                  (radius === "default" && item.id === "md")
                }
                onClick={() => setRadius(item.id)}
                className={
                  radius === item.id ||
                  (radius === "default" && item.id === "md")
                    ? "rounded border border-fd-border bg-fd-background px-2 py-0.5 font-mono font-medium text-fd-foreground"
                    : "rounded px-2 py-0.5 font-mono text-fd-muted-foreground hover:text-fd-foreground"
                }
              >
                {item.label}
              </button>
            ))}
          </div>

          {hasCustomTheme && (
            <button
              type="button"
              onClick={resetTheme}
              className="ml-auto inline-flex items-center gap-1 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            >
              <RotateCcw aria-hidden="true" className="size-3" />
              Reset
            </button>
          )}
        </div>
      )}

      <div
        id={panelId}
        role={variants && variants.length > 1 ? "tabpanel" : undefined}
        className={`relative flex justify-center transition-colors ${
          viewport === "desktop" ? "" : "bg-fd-muted/30 p-4"
        }`}
      >
        <iframe
          ref={frame}
          title={`${title} component preview`}
          src={`/ghostcn-previews/${name}.html`}
          sandbox="allow-scripts"
          onLoad={() => postState()}
          className={`block border-0 transition-[width,height,opacity] duration-200 ${
            viewport === "desktop"
              ? "w-full"
              : "max-w-full rounded-lg border shadow-sm"
          } ${loaded ? "opacity-100" : "opacity-0"}`}
          style={{ width: VIEWPORT_WIDTH[viewport], height }}
        />
        {!loaded && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 animate-pulse rounded-lg bg-fd-muted/40"
          />
        )}
      </div>

      {showSnippet && activeSnippet && (
        <div className="border-t bg-fd-secondary/60 px-4 py-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-fd-muted-foreground">
              Handlebars usage
            </span>
            <button
              type="button"
              onClick={copySnippet}
              className="inline-flex items-center gap-1.5 rounded-md border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-muted"
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="size-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="size-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="m-0 overflow-x-auto rounded-lg border bg-fd-background p-3 font-mono text-xs leading-6 text-fd-foreground">
            <code>{activeSnippet}</code>
          </pre>
        </div>
      )}
    </div>
  )
}
