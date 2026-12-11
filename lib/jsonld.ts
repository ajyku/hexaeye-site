import { SITE } from "@/content/site"

// Structured data, one @graph per page so items reference each other. No `offers` or
// ratings: there is no public price and no reviews. FAQ rich results are limited to
// government and health sites, so FAQPage is for understanding, not a snippet.
const ORG_ID = `${SITE.companyUrl}/#organization`
const SITE_ID = `${SITE.url}/#website`

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.company,
  url: SITE.companyUrl,
}

const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
}

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [organization, website],
}

export const platformJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    website,
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE.url}/platform#software`,
      name: SITE.name,
      description:
        "Physical AI platform: vision analytics on video from drones and fixed cameras, with live alerts, review, zones and reports.",
      url: `${SITE.url}/platform`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Video analytics",
      operatingSystem: "Web browser",
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
}

export function faqJsonLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }
}

/** Breadcrumb trail for an inner page; Home is added first. Paths are site paths ("/solutions"). */
export function breadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  const trail = [{ name: "Home", path: "/" }, ...items]
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "/" : item.path}`,
    })),
  }
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so no text can close the tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
