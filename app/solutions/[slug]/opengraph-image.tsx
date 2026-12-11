import { SOLUTIONS, solutionBySlug } from "@/content/solutions"
import { OG_SIZE, ogCard } from "@/lib/og-card"

export const alt = "Hexaeye solution"
export const size = OG_SIZE
export const contentType = "image/png"

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }))
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const s = solutionBySlug((await params).slug)
  return ogCard({ lead: s?.name ?? "Solutions", mark: "for your site.", strip: "SOLUTIONS" })
}
