"use client"

import Link from "next/link"
import { ArrowUpRight, Search } from "lucide-react"
import { useMemo, useState } from "react"

type Category = "all" | "primitives" | "publishing" | "membership" | "layout"

type CatalogItem = {
  slug: string
  title: string
  category: Exclude<Category, "all">
  description: string
  variants?: string
}

const CATALOG: CatalogItem[] = [
  // Primitives
  { slug: "button", title: "Button", category: "primitives", description: "Native button or link with variants, sizes, and disabled states.", variants: "6 variants · 3 sizes" },
  { slug: "card", title: "Card", category: "primitives", description: "Composable content card accepting text or nested Handlebars blocks.", variants: "3 variants · 3 sizes" },
  { slug: "badge", title: "Badge", category: "primitives", description: "Non-interactive status or topic pill label.", variants: "4 variants · 3 sizes" },
  { slug: "input", title: "Input", category: "primitives", description: "Accessible labeled native input with hint, invalid, and disabled states.", variants: "2 variants · 3 sizes" },
  { slug: "alert", title: "Alert", category: "primitives", description: "Accessible status callout with optional urgent announcement.", variants: "4 variants · 3 sizes" },
  { slug: "avatar", title: "Avatar", category: "primitives", description: "Reusable author or user avatar with image and initials fallback.", variants: "3 variants · 3 sizes" },
  { slug: "accordion", title: "Accordion", category: "primitives", description: "Zero-JS collapsible disclosure built on native details and summary.", variants: "4 variants · 3 sizes" },
  // Publishing
  { slug: "featured-posts", title: "Featured Posts", category: "publishing", description: "Responsive homepage hero grid backed by Ghost featured posts." },
  { slug: "post-grid", title: "Post Grid", category: "publishing", description: "Responsive post collection composed from post cards." },
  { slug: "post-card", title: "Post Card", category: "publishing", description: "Post preview card with feature image, tag, excerpt, and reading time." },
  { slug: "post-header", title: "Post Header", category: "publishing", description: "Editorial post heading with author metadata, reading time, and cover image." },
  { slug: "related-posts", title: "Related Posts", category: "publishing", description: "Related stories by primary tag, with an untagged fallback." },
  { slug: "post-navigation", title: "Post Navigation", category: "publishing", description: "Chronological previous/next story links with no dead ends." },
  { slug: "table-of-contents", title: "Table of Contents", category: "publishing", description: "Progressively enhanced H2/H3 article outline with scroll spy." },
  { slug: "reading-progress", title: "Reading Progress", category: "publishing", description: "Thin scroll-linked reading progress bar tracking article scroll depth.", variants: "3 variants · 3 sizes" },
  { slug: "share-buttons", title: "Share Buttons", category: "publishing", description: "Copy link with feedback plus Bluesky, X, LinkedIn, Email, and Web Share.", variants: "3 variants · 3 sizes" },
  { slug: "breadcrumbs", title: "Breadcrumbs", category: "publishing", description: "Accessible breadcrumb trail with Schema.org BreadcrumbList microdata.", variants: "3 variants" },
  { slug: "tag-list", title: "Tag List", category: "publishing", description: "Linked public post tags with internal tags automatically hidden." },
  { slug: "author-card", title: "Author Card", category: "publishing", description: "Author bio box with avatar, biography, social links, and post count." },
  { slug: "author-list", title: "Author List", category: "publishing", description: "Publication author directory composed from author cards." },
  { slug: "tag-grid", title: "Tag Grid", category: "publishing", description: "Public tag archive links composed from card and button primitives.", variants: "3 card variants" },
  { slug: "archive-header", title: "Archive Header", category: "publishing", description: "Reusable tag or author archive heading with optional badge and cover.", variants: "3 layouts" },
  // Membership
  { slug: "newsletter-form", title: "Newsletter Form", category: "membership", description: "Native Ghost members subscription form with built-in state handling.", variants: "2 examples" },
  { slug: "pricing-table", title: "Pricing Table", category: "membership", description: "Live Ghost tiers, prices, benefits, and progressive monthly/yearly toggle.", variants: "3 member states" },
  { slug: "member-cta", title: "Member CTA", category: "membership", description: "Context-aware call to action for visitors, members, and paywalls.", variants: "4 member states" },
  { slug: "visibility-badge", title: "Visibility Badge", category: "membership", description: "Ghost-native Members, Paid, Tier, and Public access indicator pill.", variants: "3 variants · 3 sizes" },
  // Layout
  { slug: "site-header", title: "Site Header", category: "layout", description: "Responsive navigation with Ghost search, mobile menu, and member actions.", variants: "2 member states" },
  { slug: "site-footer", title: "Site Footer", category: "layout", description: "Secondary navigation, publication summary, social links, and RSS." },
  { slug: "pagination", title: "Pagination", category: "layout", description: "Accessible drop-in replacement for Ghost’s native pagination partial." },
  { slug: "theme-toggle", title: "Theme Toggle", category: "layout", description: "Light, dark, and system theme switcher with localStorage persistence.", variants: "3 variants · 3 sizes" },
  { slug: "announcement-bar", title: "Announcement Bar", category: "layout", description: "Dismissible top publication announcement banner with session storage.", variants: "3 variants" },
]

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "primitives", label: "Primitives" },
  { id: "publishing", label: "Publishing" },
  { id: "membership", label: "Membership" },
  { id: "layout", label: "Layout" },
]

export function ComponentGallery() {
  const [category, setCategory] = useState<Category>("all")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CATALOG.filter((item) => {
      if (category !== "all" && item.category !== category) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.includes(q)
      )
    })
  }, [category, query])

  return (
    <div className="not-prose my-6 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter components by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((item) => {
            const count =
              item.id === "all"
                ? CATALOG.length
                : CATALOG.filter((entry) => entry.category === item.id).length
            const active = category === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item.id)}
                className={
                  active
                    ? "inline-flex items-center gap-1.5 rounded-full border border-fd-foreground bg-fd-foreground px-3 py-1 text-xs font-medium text-fd-background transition-colors"
                    : "inline-flex items-center gap-1.5 rounded-full border bg-fd-card px-3 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:border-fd-foreground/30 hover:text-fd-foreground"
                }
              >
                {item.label}
                <span className="opacity-70">{count}</span>
              </button>
            )
          })}
        </div>

        <label className="relative block sm:w-60">
          <span className="sr-only">Filter components</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-fd-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filter ${CATALOG.length} components...`}
            className="h-8 w-full rounded-lg border bg-fd-background pl-8 pr-3 text-xs text-fd-foreground placeholder:text-fd-muted-foreground focus:outline-none focus:ring-2 focus:ring-fd-ring"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed py-10 text-center text-sm text-fd-muted-foreground">
          No components match &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.slug}
              href={`/docs/components/${item.category}/${item.slug}`}
              className="group flex flex-col justify-between rounded-xl border bg-fd-card p-4 transition-all hover:border-fd-foreground/25 hover:shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold tracking-tight text-fd-foreground">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-fd-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fd-foreground"
                  />
                </div>
                <p className="mt-1.5 text-xs leading-5 text-fd-muted-foreground">
                  {item.description}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2">
                <span className="rounded-full bg-fd-secondary px-2 py-0.5 text-[11px] font-medium capitalize text-fd-secondary-foreground">
                  {item.category}
                </span>
                {item.variants && (
                  <span className="rounded-full border px-2 py-0.5 text-[11px] text-fd-muted-foreground">
                    {item.variants}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
