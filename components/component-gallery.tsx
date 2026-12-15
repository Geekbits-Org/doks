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
  // Primitives (24)
  { slug: "button", title: "Button", category: "primitives", description: "Native button or link with variants, sizes, and disabled states.", variants: "6 variants · 3 sizes" },
  { slug: "card", title: "Card", category: "primitives", description: "Composable content card accepting text or nested Handlebars blocks.", variants: "3 variants · 3 sizes" },
  { slug: "badge", title: "Badge", category: "primitives", description: "Non-interactive status or topic pill label.", variants: "4 variants · 3 sizes" },
  { slug: "input", title: "Input", category: "primitives", description: "Accessible labeled native input with hint, invalid, and disabled states.", variants: "2 variants · 3 sizes" },
  { slug: "textarea", title: "Textarea", category: "primitives", description: "Accessible multi-line form input with label, helper hint, and invalid state.", variants: "2 variants · 3 sizes" },
  { slug: "select", title: "Select", category: "primitives", description: "Accessible native dropdown select with custom chevron and helper hint.", variants: "2 variants · 3 sizes" },
  { slug: "checkbox", title: "Checkbox", category: "primitives", description: "Styled native checkbox with custom checkmark and selectable card mode.", variants: "2 variants · 3 sizes" },
  { slug: "switch", title: "Switch", category: "primitives", description: "Zero-JS native toggle switch (role=switch) with default and card styles.", variants: "2 variants · 3 sizes" },
  { slug: "radio-group", title: "Radio Group", category: "primitives", description: "Accessible native radio button group with default and card styles.", variants: "2 variants · 3 sizes" },
  { slug: "alert", title: "Alert", category: "primitives", description: "Accessible status callout with optional urgent announcement.", variants: "4 variants · 3 sizes" },
  { slug: "callout", title: "Callout", category: "primitives", description: "Editorial callout banner with note, tip, warning, and danger tones.", variants: "4 variants" },
  { slug: "avatar", title: "Avatar", category: "primitives", description: "Reusable author or user avatar with image and initials fallback.", variants: "3 variants · 3 sizes" },
  { slug: "accordion", title: "Accordion", category: "primitives", description: "Zero-JS collapsible disclosure built on native details and summary.", variants: "4 variants · 3 sizes" },
  { slug: "tabs", title: "Tabs", category: "primitives", description: "WAI-ARIA tabbed switcher with underline, pill, and boxed styles.", variants: "3 variants" },
  { slug: "dialog", title: "Dialog", category: "primitives", description: "Accessible modal dialog built on the native HTML dialog element.", variants: "3 variants" },
  { slug: "drawer", title: "Drawer", category: "primitives", description: "Slide-over side panel built on native HTML dialog with left/right placement.", variants: "2 sides · 3 triggers" },
  { slug: "dropdown", title: "Dropdown", category: "primitives", description: "Accessible action and navigation menu with keyboard dismissal.", variants: "3 variants · 2 alignments" },
  { slug: "copy-field", title: "Copy Field", category: "primitives", description: "Read-only copyable input with one-click clipboard button for RSS and share links.", variants: "2 variants · 3 sizes" },
  { slug: "toast", title: "Toast", category: "primitives", description: "Accessible aria-live toast notifications exposing window.ghcnToast().", variants: "4 tones" },
  { slug: "tooltip", title: "Tooltip", category: "primitives", description: "Pure CSS hover and keyboard-focus tooltip for metadata hints and icons.", variants: "4 placements · 2 styles" },
  { slug: "separator", title: "Separator", category: "primitives", description: "Editorial divider with solid, dashed, ornament, and centered label modes.", variants: "4 styles" },
  { slug: "timeline", title: "Timeline", category: "primitives", description: "Vertical editorial timeline for changelogs, milestones, and author bios.", variants: "3 variants" },
  { slug: "skeleton", title: "Skeleton", category: "primitives", description: "Accessible shimmer loading placeholders with reduced-motion support.", variants: "4 presets" },
  { slug: "empty-state", title: "Empty State", category: "primitives", description: "Reusable empty state panel with icon badge, copy, and optional CTA.", variants: "3 variants" },
  // Publishing (33)
  { slug: "hero", title: "Hero", category: "publishing", description: "Publication homepage hero with centered, split, editorial, and cover layouts.", variants: "4 layouts · inline subscribe" },
  { slug: "featured-posts", title: "Featured Posts", category: "publishing", description: "Responsive homepage hero grid backed by Ghost featured posts." },
  { slug: "magazine-grid", title: "Magazine Grid", category: "publishing", description: "Editorial newsroom grid pairing a large lead story with a stacked rail.", variants: "3 variants" },
  { slug: "category-section", title: "Category Section", category: "publishing", description: "One-line magazine topic block filtered by Ghost tag slug with View All link.", variants: "3 layouts" },
  { slug: "post-carousel", title: "Post Carousel", category: "publishing", description: "Smooth CSS scroll-snap horizontal post showcase with previous/next controls.", variants: "3 variants" },
  { slug: "tag-bar", title: "Tag Bar", category: "publishing", description: "Horizontal snap-scrolling topic bar populated from public Ghost tags.", variants: "3 variants" },
  { slug: "post-grid", title: "Post Grid", category: "publishing", description: "Responsive post collection composed from post cards." },
  { slug: "post-list", title: "Post List", category: "publishing", description: "Scannable editorial feed of Ghost posts with optional thumbnails.", variants: "4 variants" },
  { slug: "issue-archive", title: "Issue Archive", category: "publishing", description: "Scannable newsletter back-issue index with tabular dates and access badges.", variants: "3 layouts" },
  { slug: "load-more", title: "Load More", category: "publishing", description: "Progressive Load More button fetching the next Ghost archive page seamlessly.", variants: "3 variants · 3 sizes" },
  { slug: "post-card", title: "Post Card", category: "publishing", description: "Post preview card with feature image, tag, excerpt, and reading time." },
  { slug: "post-header", title: "Post Header", category: "publishing", description: "Editorial post heading with author metadata, reading time, and cover image." },
  { slug: "reading-meta", title: "Reading Meta", category: "publishing", description: "Compact byline strip combining author, date, reading time, tag, and comments.", variants: "3 variants" },
  { slug: "author-stack", title: "Author Stack", category: "publishing", description: "Multi-author overlapping avatar stack with linked bylines and reading time.", variants: "2 variants · 3 sizes" },
  { slug: "reader-controls", title: "Reader Controls", category: "publishing", description: "Reading comfort toolbar for font size and publication, sans, mono, or serif typeface.", variants: "3 variants" },
  { slug: "series-nav", title: "Series Nav", category: "publishing", description: "Numbered multi-part series box highlighting the active chronological post.", variants: "3 variants" },
  { slug: "pull-quote", title: "Pull Quote", category: "publishing", description: "Editorial pull quote and reader testimonial block with attribution.", variants: "3 variants · 3 sizes" },
  { slug: "comments-section", title: "Comments Section", category: "publishing", description: "Styled surface container wrapping Ghost native comments and count badge.", variants: "3 variants" },
  { slug: "koenig-cards", title: "Koenig Cards", category: "publishing", description: "Token-aligned theme stylesheet and prose wrapper for all native Ghost Koenig editor cards.", variants: "3 variants · 3 widths" },
  { slug: "recommendations", title: "Recommendations", category: "publishing", description: "Styled editorial wrapper around Ghost native recommendations for cross-promotion.", variants: "3 variants" },
  { slug: "related-posts", title: "Related Posts", category: "publishing", description: "Related stories by primary tag, with an untagged fallback." },
  { slug: "post-navigation", title: "Post Navigation", category: "publishing", description: "Chronological previous/next story links with no dead ends." },
  { slug: "table-of-contents", title: "Table of Contents", category: "publishing", description: "Progressively enhanced H2/H3 article outline with scroll spy." },
  { slug: "reading-progress", title: "Reading Progress", category: "publishing", description: "Thin scroll-linked reading progress bar tracking article scroll depth.", variants: "3 variants · 3 sizes" },
  { slug: "code-copy", title: "Code Copy", category: "publishing", description: "Progressively enhanced copy button and language label for Ghost code blocks.", variants: "2 variants" },
  { slug: "image-lightbox", title: "Image Lightbox", category: "publishing", description: "Native dialog zoom viewer for Ghost Koenig image and gallery cards." },
  { slug: "back-to-top", title: "Back to Top", category: "publishing", description: "Scroll-aware floating return-to-top button with smooth scroll support.", variants: "3 variants · 3 sizes" },
  { slug: "share-buttons", title: "Share Buttons", category: "publishing", description: "Copy link with feedback plus Bluesky, X, LinkedIn, Email, and Web Share.", variants: "3 variants · 3 sizes" },
  { slug: "breadcrumbs", title: "Breadcrumbs", category: "publishing", description: "Accessible breadcrumb trail with Schema.org BreadcrumbList microdata.", variants: "3 variants" },
  { slug: "tag-list", title: "Tag List", category: "publishing", description: "Linked public post tags with internal tags automatically hidden." },
  { slug: "author-card", title: "Author Card", category: "publishing", description: "Author bio box with avatar, biography, social links, and post count." },
  { slug: "author-list", title: "Author List", category: "publishing", description: "Publication author directory composed from author cards." },
  { slug: "tag-grid", title: "Tag Grid", category: "publishing", description: "Public tag archive links composed from card and button primitives.", variants: "3 card variants" },
  { slug: "archive-header", title: "Archive Header", category: "publishing", description: "Reusable tag or author archive heading with optional badge and cover.", variants: "3 layouts" },
  // Membership (15)
  { slug: "newsletter-form", title: "Newsletter Form", category: "membership", description: "Native Ghost members subscription form with built-in state handling.", variants: "2 examples" },
  { slug: "subscribe-bar", title: "Subscribe Bar", category: "membership", description: "Compact single-row native Ghost members subscribe bar for headers and heroes.", variants: "3 variants · 3 sizes" },
  { slug: "sticky-subscribe", title: "Sticky Subscribe", category: "membership", description: "Scroll-triggered, session-dismissible native Ghost subscribe prompt.", variants: "3 variants" },
  { slug: "pricing-table", title: "Pricing Table", category: "membership", description: "Live Ghost tiers, prices, benefits, and progressive monthly/yearly toggle.", variants: "3 member states" },
  { slug: "tier-comparison", title: "Tier Comparison", category: "membership", description: "Responsive Ghost membership comparison matrix with live prices and Portal CTAs.", variants: "3 variants" },
  { slug: "account-card", title: "Account Card", category: "membership", description: "Signed-in Ghost member profile panel with Portal links and sign-out action.", variants: "3 member states" },
  { slug: "feature-grid", title: "Feature Grid", category: "membership", description: "3-column editorial value-proposition grid highlighting membership perks.", variants: "3 variants" },
  { slug: "testimonial-grid", title: "Testimonial Grid", category: "membership", description: "3-column reader testimonial and social-proof grid for landing sections.", variants: "3 variants" },
  { slug: "banner-cta", title: "Banner CTA", category: "membership", description: "High-contrast full-width promotional banner with optional Ghost Portal trigger.", variants: "3 surfaces" },
  { slug: "contact-form", title: "Contact Form", category: "membership", description: "Accessible Ghost contact form wired for Formspree, Web3Forms, or webhooks.", variants: "3 layouts" },
  { slug: "logo-cloud", title: "Logo Cloud", category: "membership", description: "Minimal monochrome press and reader-organization wordmark strip.", variants: "3 variants" },
  { slug: "faq-section", title: "FAQ Section", category: "membership", description: "Membership FAQ block with shareable anchor links and Schema.org FAQPage microdata.", variants: "3 layouts" },
  { slug: "stat-strip", title: "Stat Strip", category: "membership", description: "Editorial social-proof and publication metrics strip for landing pages.", variants: "3 variants" },
  { slug: "member-cta", title: "Member CTA", category: "membership", description: "Context-aware call to action for visitors, members, and paywalls.", variants: "4 member states" },
  { slug: "visibility-badge", title: "Visibility Badge", category: "membership", description: "Ghost-native Members, Paid, Tier, and Public access indicator pill.", variants: "3 variants · 3 sizes" },
  // Layout (11)
  { slug: "site-header", title: "Site Header", category: "layout", description: "Responsive navigation with Ghost search, mobile menu, and member actions.", variants: "2 member states" },
  { slug: "site-footer", title: "Site Footer", category: "layout", description: "Secondary navigation, publication summary, social links, and RSS." },
  { slug: "pagination", title: "Pagination", category: "layout", description: "Accessible drop-in replacement for Ghost’s native pagination partial." },
  { slug: "search-trigger", title: "Search Trigger", category: "layout", description: "Keyboard-hinted search trigger wired directly to Ghost native Sodo Search.", variants: "3 variants · 3 sizes" },
  { slug: "social-links", title: "Social Links", category: "layout", description: "Social icon bar reading Ghost accounts plus Bluesky, GitHub, email, and RSS.", variants: "4 variants · 3 sizes" },
  { slug: "theme-toggle", title: "Theme Toggle", category: "layout", description: "Light, dark, and system theme switcher with localStorage persistence.", variants: "3 variants · 3 sizes" },
  { slug: "announcement-bar", title: "Announcement Bar", category: "layout", description: "Dismissible top publication announcement banner with session storage.", variants: "3 variants" },
  { slug: "cookie-banner", title: "Cookie Banner", category: "layout", description: "Quiet GDPR-friendly cookie consent banner with localStorage and consent event.", variants: "2 layouts" },
  { slug: "mobile-dock", title: "Mobile Dock", category: "layout", description: "Thumb-friendly mobile bottom navigation bar with Search and Portal actions.", variants: "3 variants" },
  { slug: "error-card", title: "Error Card", category: "layout", description: "Drop-in 404/500 page block for Ghost error.hbs with native search trigger.", variants: "3 variants" },
  { slug: "skip-link", title: "Skip Link", category: "layout", description: "WCAG keyboard-accessible Skip to content link hidden until Tab focus.", variants: "2 variants" },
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
