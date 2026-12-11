import type { Metadata } from "next"

import { SITE } from "@/content/site"

// Next replaces a segment's `openGraph` / `twitter` objects wholesale instead of merging them
// with the layout's, so every page that sets either must spread these bases.
export const openGraphBase = {
  siteName: SITE.name,
  locale: "en_IN",
  type: "website",
} satisfies NonNullable<Metadata["openGraph"]>

export const twitterBase = {
  card: "summary_large_image",
} satisfies NonNullable<Metadata["twitter"]>

/** Title, description, canonical path and share cards for one page. */
export function pageMetadata({
  title,
  shareTitle,
  description,
  path,
}: {
  title: string
  shareTitle: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraphBase, title: shareTitle, description, url: path },
    twitter: { ...twitterBase, title: shareTitle, description },
  }
}
