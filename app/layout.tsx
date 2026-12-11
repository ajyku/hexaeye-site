import type { Metadata, Viewport } from "next"
import { JetBrains_Mono, Newsreader, Schibsted_Grotesk } from "next/font/google"

import "./globals.css"
import { ContactDialog } from "@/components/ContactDialog"
import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { SITE } from "@/content/site"
import { formsEnabled } from "@/lib/forms"
import { openGraphBase, twitterBase } from "@/lib/seo"

// Type (docs/PLAN.md §2.2): a serif for headlines (they read like a report), a sturdy
// grotesk for text, a mono for labels and read-outs.
const display = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-hx-display",
  display: "swap",
})

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-hx-sans",
  display: "swap",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hx-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: openGraphBase,
  twitter: twitterBase,
}

export const viewport: Viewport = {
  themeColor: "#f1efe8",
  colorScheme: "light",
}

// Each page renders its own <main id="main">.
export default function HexaeyeRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-vis focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        {formsEnabled ? <ContactDialog /> : null}
      </body>
    </html>
  )
}
