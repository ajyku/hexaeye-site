import { OG_SIZE, ogCard } from "@/lib/og-card"

export const alt = "Hexaeye: Physical AI for operations that never stop"
export const size = OG_SIZE
export const contentType = "image/png"

export default function OpenGraphImage() {
  return ogCard({ lead: "Physical AI for", mark: "operations that never stop." })
}
