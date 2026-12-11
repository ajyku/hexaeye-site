import { breadcrumbJsonLd, jsonLdString } from "@/lib/jsonld"

// Structured data in a <script type="application/ld+json">, for search engines.

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />
}

/** Breadcrumb data for an inner page (Home is added first). */
export function Breadcrumbs({ items }: { items: readonly { name: string; path: string }[] }) {
  return <JsonLd data={breadcrumbJsonLd(items)} />
}
