import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { createRelativeLink } from "fumadocs-ui/mdx"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/docs/page"
import { getMDXComponents } from "@/components/mdx"
import { Feedback } from "@/components/feedback"
import { PageActions } from "@/components/page-actions"
import { docsRepoUrl } from "@/lib/site"
import { source } from "@/lib/source"
import { submitPageFeedback } from "../actions"

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const MDX = page.data.body
  const markdown = await page.data.getText("processed")

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      breadcrumb={{ enabled: true }}
      tableOfContent={{ style: "clerk" }}
      className="mx-auto w-full max-w-5xl"
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <PageActions markdown={`# ${page.data.title}\n\n${markdown}`} />
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
      {docsRepoUrl && (
        <a
          href={`${docsRepoUrl}/blob/main/content/docs/${page.path}`}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-8 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Edit this page on GitHub
        </a>
      )}
      <Feedback
        key={page.path}
        pagePath={page.path}
        onSendAction={submitPageFeedback}
      />
    </DocsPage>
  )
}

export function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(
  props: PageProps<"/docs/[[...slug]]">
): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      title: page.data.title,
      description: page.data.description,
      images: [`/og/docs/${page.slugs.map(encodeURIComponent).join("/")}`],
    },
    twitter: {
      card: "summary_large_image",
      images: [`/og/docs/${page.slugs.map(encodeURIComponent).join("/")}`],
    },
  }
}
