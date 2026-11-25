import localFont from "next/font/local"
import { Spline_Sans_Mono } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { RootProvider } from "fumadocs-ui/provider/next"
import { siteUrl } from "@/lib/site"
import { cn } from "@/lib/utils"

const satoshi = localFont({
  src: [
    {
      path: "../public/fonts/Satoshi/Fonts/TTF/Satoshi-Variable.ttf",
      weight: "300 900",
      style: "normal",
    },
    {
      path: "../public/fonts/Satoshi/Fonts/TTF/Satoshi-VariableItalic.ttf",
      weight: "300 900",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
})

const switzer = localFont({
  src: [
    {
      path: "../public/fonts/Switzer/Fonts/TTF/Switzer-Variable.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../public/fonts/Switzer/Fonts/TTF/Switzer-VariableItalic.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-switzer",
  display: "swap",
})

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline-sans-mono",
  weight: "variable",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ghostcn Documentation",
    template: "%s | Ghostcn",
  },
  description: "Guides and component reference for building Ghost themes with Ghostcn.",
  openGraph: {
    title: "Ghostcn Documentation",
    description: "Guides and component reference for building Ghost themes with Ghostcn.",
    images: ["/og/site"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/site"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        satoshi.variable,
        switzer.variable,
        splineSansMono.variable,
        "font-sans",
      )}
    >
      <body suppressHydrationWarning className="flex min-h-screen flex-col">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  )
}
