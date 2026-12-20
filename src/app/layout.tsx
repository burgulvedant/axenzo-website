import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"

import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { site } from "@/content/meta"

import "./globals.css"

const instrumentSans = localFont({
  src: [
    { path: "../assets/fonts/InstrumentSans-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/InstrumentSans-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/InstrumentSans-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-instrument-sans",
  display: "swap",
})

const jetbrainsMono = localFont({
  src: [
    { path: "../assets/fonts/JetBrainsMono-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/JetBrainsMono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · AXENZO" },
  description: site.description,
  applicationName: "AXENZO",
  openGraph: {
    type: "website",
    siteName: "AXENZO",
    locale: "en_IN",
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  // Search engines stay out until launch: set SITE_LAUNCH=1 when the site goes live.
  robots: site.launch ? { index: true, follow: true } : { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: "#f4f5f3" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Marks the page as scripted so play-on-load motion can hide its still until it starts. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 bg-surface px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:outline-2 focus:outline-ink focus:outline-solid"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
