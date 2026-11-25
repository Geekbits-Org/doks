import {
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
} from "fumadocs-ui/components/codeblock"
import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc"
import {
  ComponentPreviewFrame,
  type PreviewVariant,
} from "@/components/component-preview-frame"
import componentSource from "@/lib/generated/ghostcn-component-source.json"

type SourceFile = {
  name: string
  target: string
  type: string
  content: string
}

type ComponentSourceEntry = {
  files: SourceFile[]
  usage?: string
  variants?: PreviewVariant[]
}

const sources = componentSource as Record<string, ComponentSourceEntry>

function language(file: SourceFile) {
  if (file.type === "partial") return "handlebars"
  if (file.type === "style") return "css"
  if (file.type === "js") return "javascript"
  return "text"
}

export function ComponentPreview({
  name,
  title,
}: {
  name: string
  title: string
}) {
  const entry = Object.hasOwn(sources, name) ? sources[name] : undefined
  if (!entry?.files?.length) {
    throw new Error(`Missing Ghostcn source files for ${name}.`)
  }
  const files = entry.files

  const excerpt = files[0].content.trimStart().split("\n", 4)

  return (
    <section
      aria-label={`${title} preview and source`}
      className="not-prose my-6 min-w-0 overflow-hidden rounded-xl border bg-fd-card shadow-xs"
    >
      <ComponentPreviewFrame
        name={name}
        title={title}
        usage={entry.usage}
        variants={entry.variants}
      />
      <p className="m-0 border-t px-4 py-2 text-xs text-fd-muted-foreground">
        Sample content. Links and forms don’t connect to a live site.
      </p>
      <details className="group/source border-t bg-fd-secondary">
        <summary className="relative isolate grid min-h-28 cursor-pointer list-none place-items-center overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fd-ring group-open/source:min-h-12 group-open/source:justify-items-end group-open/source:px-4 [&::-webkit-details-marker]:hidden">
          <pre
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-0 select-none overflow-hidden px-4 py-3 font-mono text-xs leading-6 text-fd-muted-foreground mask-b-from-25% mask-b-to-100% group-open/source:hidden"
          >
            {excerpt.map((line, index) => (
              <span className="block whitespace-pre" key={index}>
                <span className="mr-4 inline-block w-4 text-right tabular-nums">
                  {index + 1}
                </span>
                {line}
              </span>
            ))}
          </pre>
          <span className="relative rounded-lg border bg-fd-background px-3 py-1.5 text-sm font-medium text-fd-foreground shadow-sm">
            <span className="group-open/source:hidden">View Code</span>
            <span className="hidden group-open/source:inline">Hide Code</span>
          </span>
        </summary>
        <CodeBlockTabs
          defaultValue={files[0].name}
          className="m-0 min-w-0 rounded-none border-x-0 border-b-0"
        >
          <CodeBlockTabsList aria-label="Component source files">
            {files.map((file) => (
              <CodeBlockTabsTrigger key={file.name} value={file.name}>
                {file.name}
              </CodeBlockTabsTrigger>
            ))}
          </CodeBlockTabsList>
          {files.map((file) => (
            <CodeBlockTab key={file.name} value={file.name}>
              <ServerCodeBlock
                code={file.content}
                lang={language(file)}
                themes={{ light: "github-light", dark: "github-dark" }}
                codeblock={{
                  title: file.target,
                  "data-line-numbers": true,
                  viewportProps: {
                    className: "max-h-[min(28rem,65vh)]",
                    "aria-label": `${file.name} source code`,
                  },
                }}
              />
            </CodeBlockTab>
          ))}
        </CodeBlockTabs>
      </details>
    </section>
  )
}
