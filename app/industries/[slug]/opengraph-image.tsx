import { INDUSTRIES, industryBySlug } from "@/content/industries"
import { OG_SIZE, ogCard } from "@/lib/og-card"

export const alt = "Hexaeye for industry"
export const size = OG_SIZE
export const contentType = "image/png"

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }))
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const i = industryBySlug((await params).slug)
  return ogCard({ lead: "Physical AI for", mark: `${(i?.name ?? "industry").toLowerCase()}.`, strip: "INDUSTRIES" })
}
