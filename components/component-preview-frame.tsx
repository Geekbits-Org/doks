"use client"

import { useTheme } from "next-themes"
import { useCallback, useEffect, useRef, useState } from "react"

export function ComponentPreviewFrame({
  name,
  title,
}: {
  name: string
  title: string
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const { resolvedTheme } = useTheme()
  const [height, setHeight] = useState(240)

  const sendTheme = useCallback(() => {
    frame.current?.contentWindow?.postMessage(
      { type: "ghostcn-preview-theme", scheme: resolvedTheme },
      "*"
    )
  }, [resolvedTheme])

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (
        event.origin !== "null" ||
        event.source !== frame.current?.contentWindow ||
        event.data?.type !== "ghostcn-preview-size"
      ) return

      const nextHeight = event.data.height
      if (Number.isFinite(nextHeight) && nextHeight > 0) {
        setHeight(Math.min(2500, Math.ceil(nextHeight)))
      }
    }

    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(sendTheme, [sendTheme])

  return (
    <iframe
      ref={frame}
      title={`${title} component preview`}
      src={`/ghostcn-previews/${name}.html`}
      sandbox="allow-scripts"
      onLoad={sendTheme}
      className="block w-full border-0"
      style={{ height }}
    />
  )
}
