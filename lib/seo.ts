import type { Metadata } from "next"

import { SITE } from "@/content/site"

// Next replaces a segment's `openGraph` / `twitter` objects wholesale instead of merging them
// with the layout's, so every page that sets either must spread these bases.
//
// The default share card is the home page's (app/opengraph-image.tsx). Pages with their own
// opengraph-image file (solutions, industries) pass `ownCard`, so no image is set here and the
// file is used; an image set in metadata would replace it.
export const DEFAULT_CARD = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: SITE.shareTitle,
}

export const openGraphBase = {
  siteName: SITE.name,
  // British spelling throughout; a global site, so no country-specific locale (Ajay, Dec 12, 2026).
  locale: "en_GB",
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
  ownCard = false,
}: {
  title: string
  shareTitle: string
  description: string
  path: string
  /** The page has its own opengraph-image file. */
  ownCard?: boolean
}): Metadata {
  const images = ownCard ? {} : { images: [DEFAULT_CARD] }
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraphBase, title: shareTitle, description, url: path, ...images },
    twitter: { ...twitterBase, title: shareTitle, description, ...images },
  }
}
