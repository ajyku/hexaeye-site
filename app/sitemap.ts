import type { MetadataRoute } from "next"

import { INDUSTRIES } from "@/content/industries"
import { SITE } from "@/content/site"
import { SOLUTIONS } from "@/content/solutions"

// Bump UPDATED when content changes.
const UPDATED = new Date("2026-12-12")

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path}`,
    lastModified: UPDATED,
    changeFrequency: "monthly",
    priority,
  })
  return [
    page("/", 1),
    page("/solutions", 0.9),
    ...SOLUTIONS.map((s) => page(`/solutions/${s.slug}`, 0.8)),
    page("/industries", 0.8),
    ...INDUSTRIES.map((i) => page(`/industries/${i.slug}`, 0.7)),
    page("/platform", 0.8),
    page("/partners", 0.7),
    page("/company", 0.5),
    page("/contact", 0.5),
    { ...page("/privacy", 0.2), changeFrequency: "yearly" },
  ]
}
